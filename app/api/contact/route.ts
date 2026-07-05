import { NextRequest, NextResponse } from "next/server";
import { rateLimit } from "@/app/lib/rateLimit";
import { sendContactEmail, type ContactPayload } from "@/app/lib/mailer";

export const runtime = "nodejs";

// Rate limit: 3 submissions per hour per IP
const LIMIT = 3;
const WINDOW_MS = 60 * 60 * 1000;

function clientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

function bad(message: string, status = 400) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid request body.");
  }

  // Honeypot: hidden field "company_website". Any value = bot. Reply OK to avoid
  // giving bots feedback, but skip sending.
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 120) return bad("Please enter your name.");
  if (!email || email.length > 200) return bad("Please enter your email.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return bad("That email doesn't look right.");
  if (!message || message.length < 10)
    return bad("Tell us a little more about the project (at least 10 chars).");
  if (message.length > 5000) return bad("Message is too long (max 5000).");

  const payload: ContactPayload = {
    name,
    email,
    message,
    company: body.company ? String(body.company).trim().slice(0, 160) : undefined,
    projectType: body.projectType
      ? String(body.projectType).trim().slice(0, 80)
      : undefined,
    budget: body.budget ? String(body.budget).trim().slice(0, 80) : undefined,
    timeline: body.timeline
      ? String(body.timeline).trim().slice(0, 80)
      : undefined,
  };

  // Rate limit
  const ip = clientIp(req);
  const rl = rateLimit(`contact:${ip}`, LIMIT, WINDOW_MS);
  if (!rl.ok) {
    const minutes = Math.max(1, Math.ceil((rl.resetAt - Date.now()) / 60000));
    return NextResponse.json(
      {
        ok: false,
        message: `Too many submissions. Please try again in about ${minutes} minute${minutes === 1 ? "" : "s"}.`,
      },
      { status: 429 },
    );
  }

  const result = await sendContactEmail(payload);
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, message: result.reason },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true });
}
