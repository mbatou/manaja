import { NextResponse } from "next/server";

export const runtime = "nodejs";
// Never cache — every signup must hit the handler.
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Early-access signup endpoint.
 *
 * Validates the email, then forwards it to a Google Sheet via a Google Apps
 * Script Web App webhook (URL set in the GOOGLE_SHEET_WEBHOOK_URL env var).
 * See SETUP_EARLY_ACCESS.md for the one-time Sheet/Apps Script setup.
 */
export async function POST(req: Request) {
  let body: { email?: unknown; source?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const source = typeof body.source === "string" ? body.source.slice(0, 64) : "landing";

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const webhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;

  // No webhook configured (e.g. local dev): log loudly but don't break the UX.
  if (!webhook) {
    console.warn(
      `[early-access] GOOGLE_SHEET_WEBHOOK_URL is not set — signup not persisted: ${email} (source: ${source})`,
    );
    return NextResponse.json({ ok: true, stored: false });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        source,
        timestamp: new Date().toISOString(),
        userAgent: req.headers.get("user-agent") || "",
      }),
      // Apps Script web apps 302-redirect to a googleusercontent URL on POST;
      // fetch follows it by default, so we read the final 200 response.
    });

    if (!res.ok) {
      throw new Error(`Sheet webhook responded ${res.status}`);
    }

    return NextResponse.json({ ok: true, stored: true });
  } catch (err) {
    console.error("[early-access] failed to store signup:", err);
    return NextResponse.json(
      { error: "Could not save your email. Please try again." },
      { status: 502 },
    );
  }
}
