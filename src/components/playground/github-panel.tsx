"use client";

import { useState } from "react";
import type { Repository } from "@/lib/github";
import { useProviderConfiguration } from "./use-provider-configuration";

type Snapshot = { repos: Repository[]; fetchedAt: string; stale: boolean };
type State = { kind: "idle" | "loading" } | { kind: "success"; snapshot: Snapshot } | { kind: "error"; message: string };

export function GitHubPanel({ initialConfig }: { initialConfig: boolean }) {
  const { section, configured } = useProviderConfiguration("/api/github?status=1", initialConfig);
  const [state, setState] = useState<State>({ kind: "idle" });

  async function load() {
    setState({ kind: "loading" });
    try {
      const response = await fetch("/api/github", { signal: AbortSignal.timeout(10_000) });
      if (!response.ok) {
        const { error } = await response.json() as { error?: { message?: string } };
        setState({ kind: "error", message: error?.message ?? "Repositories could not be loaded." });
        return;
      }
      setState({ kind: "success", snapshot: await response.json() as Snapshot });
    } catch {
      setState({ kind: "error", message: "Repositories could not be loaded. Try again later." });
    }
  }

  if (!configured) return <div ref={section}><p className="playground-muted">Repositories will appear after Yash’s public GitHub profile is connected.</p></div>;

  return (
    <div className="github-panel" ref={section} aria-busy={state.kind === "loading"}>
      {state.kind === "idle" && <p className="playground-muted">Fetch current public repositories from GitHub.</p>}
      {state.kind === "loading" && <p role="status">Loading public repositories…</p>}
      {state.kind === "error" && <p role="alert">{state.message}</p>}
      {state.kind === "success" && (
        <>
          <p className="playground-muted" role="status">
            {state.snapshot.stale ? "Showing cached data. Last fetched " : "Fetched "}
            <time dateTime={state.snapshot.fetchedAt}>{new Date(state.snapshot.fetchedAt).toLocaleString()}</time>.
          </p>
          {state.snapshot.repos.length === 0 ? <p>No matching public repositories were found.</p> : (
            <ul className="github-repositories">
              {state.snapshot.repos.map((repo) => (
                <li key={repo.url}>
                  <a href={repo.url}>{repo.name} <span aria-hidden="true">↗</span></a>
                  {repo.description && <p>{repo.description}</p>}
                  <p className="playground-muted">
                    {repo.language && `${repo.language} · `}
                    {repo.stars} {repo.stars === 1 ? "star" : "stars"}
                    {" · Updated "}<time dateTime={repo.updatedAt}>{repo.updatedAt.slice(0, 10)}</time>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      <button className="playground-button" type="button" onClick={load} disabled={state.kind === "loading"}>
        {state.kind === "idle" ? "Load repositories" : "Refresh repositories"}
      </button>
    </div>
  );
}
