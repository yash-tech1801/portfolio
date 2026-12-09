"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { runTerminalCommand, type TerminalContent, type TerminalLink } from "@/lib/terminal";

type Entry = { id: number; command: string; text: string; links?: TerminalLink[] };

export function Terminal({ content }: { content: TerminalContent }) {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [status, setStatus] = useState("");
  const nextId = useRef(0);
  const id = useId();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const command = input.trim().slice(0, 80);
    if (!command) return;
    const reply = runTerminalCommand(command, content);
    if (reply.clear) {
      setEntries([]);
      setStatus("Terminal cleared.");
    } else {
      const entry = { id: nextId.current++, command, text: reply.text, links: reply.links };
      setEntries((previous) => [...previous, entry].slice(-30));
      setStatus(reply.text);
    }
    setInput("");
  }

  return (
    <div className="terminal">
      <p className="terminal-hint">Type <code>help</code> for available commands.</p>
      {entries.length > 0 && (
        <ol className="terminal-history" aria-label="Terminal history">
          {entries.map((entry) => (
            <li key={entry.id}>
              <p className="terminal-command"><span aria-hidden="true">› </span>{entry.command}</p>
              <p>{entry.text}</p>
              {entry.links?.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
            </li>
          ))}
        </ol>
      )}
      <form className="terminal-form" onSubmit={submit}>
        <label htmlFor={id}>Command</label>
        <div className="playground-form-row">
          <input id={id} value={input} onChange={(event) => setInput(event.target.value)}
            spellCheck={false} autoComplete="off" maxLength={80} />
          <button type="submit">Run</button>
        </div>
      </form>
      <span className="sr-only" role="status">{status}</span>
    </div>
  );
}
