"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { TerminalLink } from "@/lib/terminal";

export function CommandPalette({ links }: { links: TerminalLink[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const id = useId();
  const searchId = `${id}-search`;
  const results = links.filter(({ label }) => label.toLowerCase().includes(query.trim().toLowerCase()));

  function showPalette() {
    const element = dialog.current;
    if (!element || element.open) return;
    setQuery("");
    element.showModal();
    setOpen(true);
    search.current?.focus();
  }

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      const editable = event.target instanceof HTMLElement &&
        (event.target.matches("input, textarea, select") || event.target.isContentEditable);
      if (editable || event.defaultPrevented || event.repeat || event.isComposing || event.shiftKey || event.altKey ||
        !(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      if (document.querySelector("dialog[open]")) return;
      event.preventDefault();
      showPalette();
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  return (
    <>
      <button type="button" className="playground-button" aria-haspopup="dialog" aria-expanded={open}
        aria-controls={id} aria-keyshortcuts="Control+k Meta+k" onClick={showPalette}>
        Command palette <kbd>Ctrl / ⌘ K</kbd>
      </button>
      <dialog ref={dialog} id={id} className="palette-dialog" aria-label="Command palette" onClose={() => setOpen(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="palette-inner">
          <div className="palette-heading">
            <label htmlFor={searchId}>Find a page or section</label>
            <form method="dialog"><button type="submit" className="playground-button">Close</button></form>
          </div>
          <input id={searchId} ref={search} type="search" value={query} maxLength={80}
            onChange={(event) => setQuery(event.target.value)} />
          {results.length ? (
            <nav aria-label="Palette results">
              {results.map(({ label, href }) => <a key={href} href={href} onClick={() => dialog.current?.close()}>{label}</a>)}
            </nav>
          ) : <p role="status">No matching destinations.</p>}
        </div>
      </dialog>
    </>
  );
}
