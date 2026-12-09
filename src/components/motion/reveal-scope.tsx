"use client";

import { useEffect, useRef, type ReactNode } from "react";

const desktopMotion = "(min-width: 64rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

export function RevealScope({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scope.current;
    if (!element) return;

    let disposed = false;
    let revert: (() => void) | undefined;
    const preference = matchMedia(desktopMotion);
    const loadMotion = () => {
      if (!preference.matches) return;
      preference.removeEventListener("change", loadMotion);
      void import("@/lib/motion").then(
        ({ mountReveals }) => {
          if (!disposed) revert = mountReveals(element, desktopMotion);
        },
        () => {
          // The static decoration is already rendered if the motion chunk fails.
        },
      );
    };
    preference.addEventListener("change", loadMotion);
    loadMotion();

    return () => {
      disposed = true;
      preference.removeEventListener("change", loadMotion);
      revert?.();
    };
  }, []);

  return <div ref={scope}>{children}</div>;
}
