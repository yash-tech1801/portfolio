"use client";

import { useEffect, useId, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export function NavigationLinks({
  onHome = true,
  onSelect,
}: { onHome?: boolean; onSelect?: (event: MouseEvent<HTMLAnchorElement>) => void }) {
  return links.map(({ label, href }) => onHome
    ? <a key={href} href={href} onClick={onSelect}>{label}</a>
    : <Link key={href} href={`/${href}`} onClick={onSelect}>{label}</Link>);
}

export function MobileMenu({ onHome = true }: { onHome?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const id = useId();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => {
      if (desktop.matches && dialog.current?.open) {
        dialog.current.close();
        document.querySelector<HTMLElement>(".desktop-nav a")?.focus();
      }
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function showMenu() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return (
    <div className="mobile-menu">
      <button type="button" className="menu-toggle" aria-haspopup="dialog" aria-expanded={open}
        aria-controls={id} onClick={showMenu}>
        Menu
        <span className="menu-icon" aria-hidden="true" />
      </button>
      <dialog ref={dialog} id={id} className="menu-dialog" aria-label="Site menu" onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="menu-panel">
          <div className="menu-panel-header">
            <span>Navigation</span>
            <form method="dialog"><button className="menu-toggle" type="submit">Close <span aria-hidden="true">×</span></button></form>
          </div>
          <nav aria-label="Primary" className="menu-links">
            <NavigationLinks onHome={onHome} onSelect={() => dialog.current?.close()} />
          </nav>
        </div>
      </dialog>
    </div>
  );
}
