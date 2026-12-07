import type { NextRequest } from "next/server";
import { MIN_FILL_MS, validateContact, type ContactPayload } from "@/lib/contact";

/**
 * POST /api/contact → forwards the contact form to Telegram.
 *
 * Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID (see .env.example).
 * The token only ever lives here on the server; the browser never sees it.
 *
 * Responses: 200 { ok: true } · 400 { error: "invalid", field } · 403 · 429 · 502 · 503
 */

// Best-effort rate limit: 5 messages per 10 minutes per IP. It lives in this
// function instance's memory, so it resets on cold starts; enough to stop casual floods.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear(); // keep memory bounded
  return false;
}

/**
 * The host the request actually arrived on. Proxies like Vercel's set x-forwarded-host;
 * nextUrl.host can be normalised (e.g. to "localhost"), so it isn't used here.
 */
function requestHost(request: NextRequest) {
  return request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
}

/** Plain text (no parse_mode), so nothing in the message can inject formatting or links. */
function formatMessage(p: ContactPayload, host: string) {
  const from = p.name ? `${p.name} <${p.email}>` : p.email;
  return [
    `New message via ${host}`,
    `From: ${from}`,
    `Subject: ${p.subject || "(no subject)"}`,
    "",
    p.message,
  ].join("\n");
}

export async function POST(request: NextRequest) {
  // Only accept posts from this site's own pages.
  const origin = request.headers.get("origin");
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      // e.g. the literal "null" origin sent by sandboxed pages
    }
    if (originHost !== requestHost(request)) {
      return Response.json({ error: "forbidden" }, { status: 403 });
    }
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return Response.json({ error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "invalid", field: "body" }, { status: 400 });
  }

  const result = validateContact(body);
  if (!result.ok) {
    return Response.json({ error: "invalid", field: result.field }, { status: 400 });
  }
  const payload = result.value;

  // Bots: filled the hidden field, or submitted faster than a person can type.
  // Pretend it worked so they don't learn to adapt.
  if (payload.website || payload.elapsedMs < MIN_FILL_MS) {
    return Response.json({ ok: true });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    console.error("[contact] TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID are not set");
    return Response.json({ error: "not_configured" }, { status: 503 });
  }

  // Overridable only for local testing against a mock server.
  const apiBase = process.env.TELEGRAM_API_BASE || "https://api.telegram.org";

  try {
    const res = await fetch(`${apiBase}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: formatMessage(payload, requestHost(request)),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      // Log Telegram's reason (e.g. "chat not found"), never the message itself.
      const detail = await res.json().catch(() => ({}));
      console.error("[contact] Telegram error", res.status, detail?.description);
      return Response.json({ error: "upstream" }, { status: 502 });
    }
  } catch (err) {
    console.error("[contact] Telegram request failed", (err as Error).name);
    return Response.json({ error: "upstream" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
