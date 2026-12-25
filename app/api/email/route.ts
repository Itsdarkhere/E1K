import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

const recipient = "eemil.kortelainen@e1k.fi";
export const runtime = "nodejs";

const MAX_BODY_BYTES = 48_000;

// Local fallback only; configure Vercel WAF for a distributed limit.
const windowMs = 60_000;
const attempts = new Map<string, { count: number; expires: number }>();
function limited(req: Request) {
  // Trust only the proxy-supplied header inside Vercel; no unbounded tracking.
  const ip = process.env.VERCEL === "1" ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() : undefined;
  if (!ip) return false;
  const now = Date.now();
  attempts.forEach((value, k) => { if (value.expires <= now) attempts.delete(k); });
  const recent = attempts.get(ip);
  if (recent) {
    if (recent.count >= 5) return true;
    recent.count++;
  } else {
    if (attempts.size >= 3000) return true;
    attempts.set(ip, { count: 1, expires: now + windowMs });
  }
  return false;
}

async function readJson(req: Request): Promise<unknown> {
  const reader = req.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new Error("Body too large");
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } finally {
    reader.releaseLock();
  }
}

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site") {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  if (!/^application\/json(?:\s*;|$)/i.test(req.headers.get("content-type") ?? "")) {
    return NextResponse.json({ ok: false }, { status: 415 });
  }
  if (limited(req)) {
    return NextResponse.json({ ok: false }, { status: 429, headers: { "Retry-After": "60" } });
  }
  const payload = await readJson(req).catch(() => null);
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const { name, email, message, topic, website } = payload as Record<string, unknown>;
  if (website !== undefined && website !== "") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (
    typeof name !== "string" || typeof email !== "string" || typeof message !== "string" ||
    !name.trim() || !email.trim() || !message.trim() ||
    !["hanke", "urakoitsija"].includes(typeof topic === "string" ? topic : "") ||
    /[\r\n]/.test(email) ||
    name.length > 120 ||
    email.length > 254 ||
    message.length > 5000 ||
    /[\r\n]/.test(name) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const key = process.env.SENDGRID_API_KEY?.trim();
  // Use the existing sender unless a different verified sender is configured.
  const sender = process.env.SENDGRID_FROM_EMAIL?.trim() || "support@vjxsoft.com";
  if (!key) {
    console.error("Contact form: SENDGRID_API_KEY is missing");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  try {
    sgMail.setApiKey(key);
    await sgMail.send({
      to: recipient,
      from: sender,
      replyTo: email.trim(),
      subject: (topic === "urakoitsija" ? "E1K – Urakoitsijayhteistyö: " : "E1K – Yhteydenotto: ") + name.trim(),
      text: [name.trim(), email.trim(), message.trim()].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (error: unknown) {
    // Log only a provider status, never the API key or customer message.
    const providerCode =
      typeof error === "object" && error !== null && "code" in error &&
      (typeof error.code === "number" || (typeof error.code === "string" && /^\d{3}$/.test(error.code)))
        ? error.code
        : "unknown";
    console.error("Contact form: SendGrid rejected the request", providerCode);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
