"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RevealScope({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = scope.current;
    if (!element) return;

    let disposed = false;
    let revert: (() => void) | undefined;
    void import("@/lib/motion").then(
      ({ mountReveals }) => {
        if (!disposed) revert = mountReveals(element);
      },
      () => {
        // The static decoration is already rendered if the motion chunk fails.
      },
    );

    return () => {
      disposed = true;
      revert?.();
    };
  }, []);

  return <div ref={scope}>{children}</div>;
}
