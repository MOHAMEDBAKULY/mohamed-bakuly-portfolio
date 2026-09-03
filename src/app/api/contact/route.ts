import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/contact";
import { siteConfig } from "@/data/site";

const windowMs = 60_000;
const maxRequests = 5;
const hits = new Map<string, number[]>();

function rateLimit(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
  if (recent.length >= maxRequests) return false;
  recent.push(now);
  hits.set(key, recent);
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: false,
        error: "Email delivery is not configured yet. Write directly to mohamed.bakuly@gmail.com.",
      },
      { status: 503 },
    );
  }

  const { name, email, organisation, message } = parsed.data;
  const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Mohamed Bakuly Studio <studio@resend.dev>",
      to,
      replyTo: email,
      subject: `Studio enquiry from ${name}`,
      text: [`Name: ${name}`, `Email: ${email}`, organisation ? `Organisation: ${organisation}` : null, "", message]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      return NextResponse.json(
        { ok: false, error: "The message could not be delivered. Please email me directly." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "The message could not be delivered. Please email me directly." },
      { status: 502 },
    );
  }
}
