import { Resend } from "resend";

let _client: Resend | null = null;

function getClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === "re_xxx_replace_me") return null;
  if (!_client) _client = new Resend(apiKey);
  return _client;
}

export type ContactPayload = {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message: string;
};

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderContactEmail(p: ContactPayload): string {
  const rows: [string, string][] = [
    ["Name", p.name],
    ["Email", p.email],
  ];
  if (p.company) rows.push(["Company", p.company]);
  if (p.projectType) rows.push(["Project type", p.projectType]);
  if (p.budget) rows.push(["Budget", p.budget]);
  if (p.timeline) rows.push(["Timeline", p.timeline]);

  const rowHtml = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 12px;color:#6b6b6b;font-size:13px;">${escapeHtml(
          k,
        )}</td><td style="padding:6px 12px;font-size:14px;color:#111;">${escapeHtml(
          v,
        )}</td></tr>`,
    )
    .join("");

  return `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;max-width:560px;margin:0 auto;padding:24px;">
      <h2 style="font-size:18px;margin:0 0 16px;color:#111;">New project inquiry</h2>
      <table style="width:100%;border-collapse:collapse;background:#fafaf9;border:1px solid #e7e5e4;border-radius:12px;overflow:hidden;">
        ${rowHtml}
      </table>
      <div style="margin-top:20px;padding:16px;background:#fafaf9;border:1px solid #e7e5e4;border-radius:12px;white-space:pre-wrap;font-size:14px;line-height:1.55;color:#111;">${escapeHtml(
        p.message,
      )}</div>
      <p style="margin-top:20px;font-size:12px;color:#78716c;">Reply directly to this email to respond to ${escapeHtml(
        p.name,
      )}.</p>
    </div>
  `;
}

export async function sendContactEmail(p: ContactPayload) {
  const client = getClient();
  if (!client) {
    return {
      ok: false as const,
      reason:
        "Email is not configured yet. Set RESEND_API_KEY in your environment.",
    };
  }

  const to = process.env.CONTACT_INBOX;
  const from = process.env.CONTACT_FROM;
  if (!to || !from) {
    return {
      ok: false as const,
      reason:
        "Missing CONTACT_INBOX or CONTACT_FROM env var. See .env.example.",
    };
  }

  try {
    const { error } = await client.emails.send({
      from,
      to,
      replyTo: p.email,
      subject: `New project inquiry from ${p.name}`,
      html: renderContactEmail(p),
    });
    if (error) return { ok: false as const, reason: error.message };
    return { ok: true as const };
  } catch (err) {
    return {
      ok: false as const,
      reason: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
