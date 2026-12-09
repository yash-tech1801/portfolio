"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useProviderConfiguration } from "./use-provider-configuration";

type Answer = { answer: string; sources: { title: string; url?: string }[] };
type Exchange = Answer & { id: number; question: string };

export function AssistantPanel({ initialConfig }: { initialConfig: boolean }) {
  const { section, configured } = useProviderConfiguration("/api/chat", initialConfig);
  const [question, setQuestion] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const active = useRef<AbortController | null>(null);
  const nextId = useRef(0);
  const id = useId();

  useEffect(() => () => { active.current?.abort(); }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = question.trim();
    if (!message || !configured || active.current) return;
    const controller = new AbortController();
    active.current = controller;
    setPending(true);
    setError("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
        signal: AbortSignal.any([controller.signal, AbortSignal.timeout(14_000)]),
      });
      if (!response.ok) {
        const body = await response.json() as { error?: { message?: string } };
        setError(body.error?.message ?? "The assistant is temporarily unavailable.");
        return;
      }
      const answer = await response.json() as Answer;
      const exchange = { ...answer, question: message, id: nextId.current++ };
      setExchanges((previous) => [...previous, exchange].slice(-6));
      setQuestion("");
    } catch {
      if (!controller.signal.aborted) setError("The assistant is temporarily unavailable. Try again later.");
    } finally {
      active.current = null;
      if (!controller.signal.aborted) setPending(false);
    }
  }

  return (
    <div className="assistant-panel" ref={section}>
      <p id={`${id}-status`} className="playground-muted">
        {configured
          ? "Answers use approved portfolio facts. Questions are sent to OpenAI and are not stored by this portfolio."
          : "You can draft a question here. Sending is unavailable until the AI model is configured."}
      </p>
      {configured && exchanges.length === 0 && (
        <button type="button" className="playground-button assistant-example" disabled={pending}
          onClick={() => setQuestion("Who is Yash?")}>Try “Who is Yash?”</button>
      )}
      {exchanges.length > 0 && (
        <ol className="assistant-exchanges" aria-label="Questions and answers" aria-live="polite">
          {exchanges.map((exchange) => (
            <li key={exchange.id}>
              <p><strong>You</strong> {exchange.question}</p>
              <p className="assistant-answer"><strong>Assistant</strong> {exchange.answer}</p>
              {exchange.sources.length > 0 && (
                <ul className="playground-links" aria-label="Sources">
                  {exchange.sources.map(({ title, url }, index) => (
                    <li key={`${title}-${index}`}>{url ? <a href={url}>{title}</a> : title}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}
      {error && <p role="alert">{error}</p>}
      {pending && <p role="status">Checking the portfolio…</p>}
      <form className="assistant-form" onSubmit={submit}>
        <label htmlFor={id}>Question</label>
        <textarea id={id} rows={2} maxLength={1000} aria-describedby={`${id}-status`} disabled={pending}
          value={question} onChange={(event) => setQuestion(event.target.value)} />
        <button className="playground-button" type="submit" disabled={!configured || pending || !question.trim()}>
          Ask
        </button>
      </form>
    </div>
  );
}
