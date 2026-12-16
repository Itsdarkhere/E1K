import { NextResponse } from "next/server";
import sgMail from "@sendgrid/mail";

export async function POST(req: Request) {
  const { name, email, message } = (await req.json().catch(() => null)) ?? {};
  if (
    ![name, email, message].every((v) => typeof v === "string" && v.trim()) ||
    name.length > 120 ||
    email.length > 254 ||
    message.length > 5000 ||
    /[\r\n]/.test(name) ||
    !/^[^\s@]+@[^\s@]+$/.test(email)
  ) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const key = process.env.SENDGRID_API_KEY;
  if (!key) return NextResponse.json({ ok: false }, { status: 503 });
  try {
    sgMail.setApiKey(key);
    await sgMail.send({
      to: "eemil@e1k.fi",
      from: "support@vjxsoft.com",
      replyTo: email,
      subject: "Yhteydenotto: " + name,
      text: [name, email, message].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
