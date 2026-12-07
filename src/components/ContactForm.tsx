"use client";

import { useEffect, useRef, useState } from "react";
import { contact, profile } from "@/content/site";
import { CONTACT_LIMITS } from "@/lib/contact";
import { tellTias } from "./tias/bus";
import { Icon } from "./ui/Icon";

type Field = "name" | "email" | "subject" | "message";
type State =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "error"; reason: keyof typeof contact.form.errors; field?: Field; mailto: string };

/** Pre-filled mailto: link, offered if sending fails. */
function buildMailto(data: FormData) {
  const get = (key: string) => String(data.get(key) ?? "").trim();
  const signature = [get("name"), get("email") && `<${get("email")}>`].filter(Boolean).join(" ");
  const message = get("message");
  const params = new URLSearchParams({
    subject: get("subject") || contact.form.defaultSubject,
    body: signature ? `${message}\n\n— ${signature}` : message,
  });
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${profile.email}?${params.toString().replace(/\+/g, "%20")}`;
}

/*
 * A compose pane in the editor: header fields are single 24px lines (like an email
 * header), the focused line gets the editor's current-line highlight, and the
 * message is a 6-line text area. Sends to /api/contact (→ Telegram) without leaving the page.
 */
const rowClass =
  "flex h-6 items-center gap-3 px-4 focus-within:bg-raised focus-within:shadow-[inset_2px_0_0_var(--color-accent)]";
const labelClass = "w-[72px] shrink-0 font-mono text-xs text-muted";
const inputClass =
  "h-6 min-w-0 flex-1 bg-transparent p-0 text-[16px] leading-6 text-text placeholder:text-dim focus:outline-none aria-[invalid=true]:placeholder:text-accent";

export function ContactForm() {
  const { form } = contact;
  const [state, setState] = useState<State>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);
  const shownAt = useRef(0);

  useEffect(() => {
    if (state.kind === "idle") shownAt.current = Date.now();
  }, [state.kind]);

  // Tias supervises every message (and takes the credit when it goes through).
  useEffect(() => {
    if (state.kind !== "idle") tellTias({ kind: "contact", status: state.kind });
  }, [state.kind]);

  const invalid = (field: Field) =>
    state.kind === "error" && state.field === field ? true : undefined;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    if (state.kind === "sending" || !formEl.reportValidity()) return;

    const data = new FormData(formEl);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const mailto = buildMailto(data);
    setState({ kind: "sending" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          subject: get("subject"),
          message: get("message"),
          website: get("website"),
          elapsedMs: Date.now() - shownAt.current,
        }),
      });
      if (res.ok) {
        setState({ kind: "sent", email: get("email") });
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { field?: Field };
      if (res.status === 400)
        setState({ kind: "error", reason: "invalid", field: body.field, mailto });
      else if (res.status === 429) setState({ kind: "error", reason: "rate_limited", mailto });
      else setState({ kind: "error", reason: "failed", mailto });
    } catch {
      setState({ kind: "error", reason: "failed", mailto });
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLFormElement>) {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      formRef.current?.requestSubmit();
    }
  }

  const sending = state.kind === "sending";

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onKeyDown={handleKeyDown}
      aria-labelledby="compose-title"
      className="frame flex min-w-0 flex-[1.4_1_360px] flex-col overflow-hidden rounded-card bg-panel"
    >
      {/* Title bar */}
      <div className="rule-b flex h-6 items-center justify-between gap-4 px-4 font-mono text-2xs text-muted">
        <span id="compose-title" className="flex items-center gap-2">
          <Icon name="file" size={12} />
          {form.fileName}
        </span>
        <span className="hidden truncate sm:inline">→ {form.delivery}</span>
      </div>

      {state.kind === "sent" ? (
        <div className="px-4 py-6">
          <p className="font-mono text-xs text-muted">{"// sent"}</p>
          <p role="status" className="text-text">
            {form.sent.replace("{email}", state.email)}
          </p>
          <button
            type="button"
            onClick={() => setState({ kind: "idle" })}
            className="mt-6 h-6 font-mono text-xs text-soft underline underline-offset-2 hover:text-accent-hover"
          >
            {form.another}
          </button>
        </div>
      ) : (
        <>
          <div className="flex flex-col py-6">
            <div className={rowClass}>
              <label htmlFor="c-name" className={labelClass}>
                {form.name.label}
              </label>
              <input
                id="c-name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={CONTACT_LIMITS.name}
                placeholder={form.name.placeholder}
                aria-invalid={invalid("name")}
                className={inputClass}
              />
            </div>
            <div className={rowClass}>
              <label htmlFor="c-email" className={labelClass}>
                {form.email.label}
              </label>
              <input
                id="c-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                maxLength={CONTACT_LIMITS.email}
                placeholder={form.email.placeholder}
                aria-invalid={invalid("email")}
                className={inputClass}
              />
            </div>
            <div className={rowClass}>
              <label htmlFor="c-subject" className={labelClass}>
                {form.subject.label}
              </label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                maxLength={CONTACT_LIMITS.subject}
                placeholder={form.subject.placeholder}
                aria-invalid={invalid("subject")}
                className={inputClass}
              />
            </div>

            {/* Message: a comment-style label line, then 6 lines of text. */}
            <div className="mt-6 px-4 focus-within:bg-raised focus-within:shadow-[inset_2px_0_0_var(--color-accent)]">
              <label htmlFor="c-msg" className="block font-mono text-xs text-muted">
                {`// ${form.message.label}`}
              </label>
              <textarea
                id="c-msg"
                name="message"
                rows={6}
                required
                maxLength={CONTACT_LIMITS.message}
                placeholder={form.message.placeholder}
                aria-invalid={invalid("message")}
                className="block h-36 w-full resize-none bg-transparent p-0 text-[16px] leading-6 text-text placeholder:text-dim focus:outline-none"
              />
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label>
                Website
                <input name="website" type="text" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
          </div>

          {/* Status bar. The 40px button takes one 24px line (-8px margins) to stay on the grid. */}
          <div className="rule-t flex flex-wrap items-center justify-between gap-x-4 gap-y-6 px-4 py-6">
            <p role="status" aria-live="polite" className="min-w-0 font-mono text-xs">
              {state.kind === "error" ? (
                <span className="text-accent">
                  {form.errors[state.reason]}{" "}
                  <a href={state.mailto} className="text-soft">
                    {form.fallback}
                  </a>
                </span>
              ) : sending ? (
                <span className="text-muted">{form.sending}</span>
              ) : (
                <span className="text-dim">{form.shortcut}</span>
              )}
            </p>
            <button
              type="submit"
              disabled={sending}
              className="-my-2 inline-flex h-10 items-center gap-2.5 rounded-control bg-accent px-5 font-mono text-[13px] font-medium text-bg transition-colors hover:bg-accent-hover disabled:cursor-wait disabled:opacity-70"
            >
              {sending ? form.sending : form.submit}
              <Icon name="arrow-right" size={14} strokeWidth={2} />
            </button>
          </div>
        </>
      )}
    </form>
  );
}
