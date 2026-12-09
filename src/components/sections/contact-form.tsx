"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { useProviderConfiguration } from "@/components/playground/use-provider-configuration";

export function ContactForm({ initialConfig }: { initialConfig: boolean }) {
  const { section, configured } = useProviderConfiguration("/api/contact", initialConfig);
  const id = useId();
  const attempt = useRef<{ body: string; id: string } | null>(null);
  const busy = useRef(false);
  const [state, setState] = useState<{ kind: "idle" | "sending" | "sent" | "error"; message?: string }>({ kind: "idle" });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current || !configured) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    const body = JSON.stringify({
      name: String(fields.get("name") ?? "").trim(),
      email: String(fields.get("email") ?? "").trim(),
      message: String(fields.get("message") ?? "").trim(),
      website: String(fields.get("website") ?? ""),
    });
    if (attempt.current?.body !== body) attempt.current = { body, id: crypto.randomUUID() };
    busy.current = true;
    setState({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.id },
        body,
        signal: AbortSignal.timeout(12_000),
      });
      const result = await response.json() as { ok?: boolean; error?: { message?: string } };
      if (!response.ok || result.ok !== true) {
        setState({ kind: "error", message: result.error?.message ?? "Your message could not be sent. Try again later." });
        return;
      }
      form.reset();
      attempt.current = null;
      setState({ kind: "sent", message: "Your message was submitted." });
    } catch {
      setState({ kind: "error", message: "Your message could not be sent. Try again later." });
    } finally {
      busy.current = false;
    }
  }

  return (
    <div ref={section}>
      {configured && (
        <form className="contact-form" method="post" onSubmit={submit}>
          <fieldset disabled={state.kind === "sending"}>
            <legend>Send a message</legend>
            <label htmlFor={`${id}-name`}>Name</label>
            <input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100} />
            <label htmlFor={`${id}-email`}>Email</label>
            <input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} />
            <label htmlFor={`${id}-message`}>Message</label>
            <textarea id={`${id}-message`} name="message" rows={4} required minLength={10} maxLength={3000} />
            <div hidden><label htmlFor={`${id}-website`}>Leave this field empty</label>
              <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit">{state.kind === "sending" ? "Submitting…" : "Submit message"}</button>
          </fieldset>
          {state.kind === "error" ? <p role="alert">{state.message}</p> :
            <p role="status">{state.kind === "sending" ? "Submitting your message…" : state.message}</p>}
        </form>
      )}
    </div>
  );
}
