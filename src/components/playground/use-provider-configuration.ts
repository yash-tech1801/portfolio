"use client";

import { useEffect, useRef, useState } from "react";

export function useProviderConfiguration(endpoint: string, initialConfig: boolean) {
  const section = useRef<HTMLDivElement>(null);
  const [configured, setConfigured] = useState(initialConfig);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void fetch(endpoint, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]) })
        .then(async (response) => {
          if (!response.ok) return;
          const result = await response.json() as { configured?: unknown };
          if (!controller.signal.aborted && typeof result.configured === "boolean") setConfigured(result.configured);
        })
        .catch(() => {});
    }, { rootMargin: "160px" });
    observer.observe(element);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, [endpoint]);

  return { section, configured };
}
