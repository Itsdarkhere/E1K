import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

const recipient = "eemil.kortelainen@e1k.fi";
export const runtime = "nodejs";

export async function POST(req: Request) {
  const { name, email, message, topic } = (await req.json().catch(() => null)) ?? {};
  if (
    ![name, email, message].every((v) => typeof v === "string" && v.trim()) ||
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
