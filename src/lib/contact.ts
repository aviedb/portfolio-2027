/**
 * Shared by the contact form (client) and /api/contact (server),
 * so the limits the form enforces are the same ones the server checks.
 */
export const CONTACT_LIMITS = {
  name: 100,
  email: 200,
  subject: 150,
  message: 3000, // Telegram allows 4096 characters per message, header included
} as const;

/** Submissions faster than this after the form appeared are treated as bots. */
export const MIN_FILL_MS = 2500;

export type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: a field people never see. Bots fill it in. */
  website: string;
  /** How long the form was on screen before sending. */
  elapsedMs: number;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Returns the cleaned payload, or the name of the first invalid field. */
export function validateContact(
  input: unknown,
): { ok: true; value: ContactPayload } | { ok: false; field: string } {
  if (typeof input !== "object" || input === null) return { ok: false, field: "body" };
  const raw = input as Record<string, unknown>;
  const str = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");

  const value: ContactPayload = {
    name: str("name"),
    email: str("email"),
    subject: str("subject"),
    message: str("message"),
    website: str("website"),
    elapsedMs: typeof raw.elapsedMs === "number" ? raw.elapsedMs : 0,
  };

  if (value.name.length > CONTACT_LIMITS.name) return { ok: false, field: "name" };
  if (!value.email || value.email.length > CONTACT_LIMITS.email || !EMAIL_RE.test(value.email))
    return { ok: false, field: "email" };
  if (value.subject.length > CONTACT_LIMITS.subject) return { ok: false, field: "subject" };
  if (!value.message || value.message.length > CONTACT_LIMITS.message)
    return { ok: false, field: "message" };

  return { ok: true, value };
}
