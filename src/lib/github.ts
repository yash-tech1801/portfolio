import "server-only";
import { z } from "zod";
import { getVisibleProjects } from "@/content/projects";
import { githubUsername } from "@/content/profile";

const repository = z.object({
  name: z.string().min(1).max(100),
  description: z.string().nullable(),
  html_url: z.url(),
  language: z.string().nullable(),
  stargazers_count: z.number().int().nonnegative(),
  updated_at: z.iso.datetime(),
  private: z.boolean(),
  visibility: z.string().optional(),
});

export type Repository = {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  updatedAt: string;
};

type Snapshot = { repos: Repository[]; fetchedAt: string; stale: boolean };
type LoadResult = Snapshot | { code: "rate_limited" | "unavailable"; retryAfter: number };

const freshFor = 15 * 60 * 1000;
let cached: { username: string; snapshot: Snapshot; expiresAt: number } | undefined;
let failure: { username: string; code: "rate_limited" | "unavailable"; retryAt: number } | undefined;
let pending: { username: string; promise: Promise<LoadResult> } | undefined;

export function getGitHubUsername() {
  const username = process.env.GITHUB_USERNAME?.trim().toLowerCase() || githubUsername;
  return /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/.test(username) ? username : undefined;
}

function findPublicRepos(payload: unknown, username: string): Repository[] {
  const approvedNames = new Set(getVisibleProjects().flatMap((project) => {
    if (project.status !== "approved" || !project.featured || !project.repoUrl) return [];
    const url = new URL(project.repoUrl);
    const [, owner, name, extra] = url.pathname.toLowerCase().split("/");
    return url.hostname === "github.com" && owner === username && name && !extra ? [name.replace(/\.git$/, "")] : [];
  }));

  const entries = z.array(repository).max(100).parse(payload);
  return entries.flatMap((item): Repository[] => {
    const url = new URL(item.html_url);
    const expectedPath = `/${username}/${item.name.toLowerCase()}`;
    if (item.private || (item.visibility && item.visibility !== "public") ||
      url.origin !== "https://github.com" || url.username || url.password || url.pathname.toLowerCase() !== expectedPath ||
      (approvedNames.size > 0 && !approvedNames.has(item.name.toLowerCase()))) return [];
    return [{ name: item.name, description: item.description, url: url.href, language: item.language,
      stars: item.stargazers_count, updatedAt: item.updated_at }];
  }).slice(0, 8);
}

function onFailure(username: string, code: "rate_limited" | "unavailable", seconds: number): LoadResult {
  const retryAfter = Math.min(3600, Math.max(1, Math.ceil(seconds)));
  failure = { username, code, retryAt: Date.now() + retryAfter * 1000 };
  return cached?.username === username ? { ...cached.snapshot, stale: true } : { code, retryAfter };
}

async function refresh(username: string): Promise<LoadResult> {
  try {
    const token = process.env.GITHUB_TOKEN?.trim();
    const url = new URL(`/users/${encodeURIComponent(username)}/repos`, "https://api.github.com");
    url.search = new URLSearchParams({ type: "owner", sort: "updated", direction: "desc", per_page: "100" }).toString();
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2026-03-10",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(6500),
    });
    const retryHeader = response.headers.get("retry-after");
    if (response.status === 429 || (response.status === 403 &&
      (retryHeader || response.headers.get("x-ratelimit-remaining") === "0"))) {
      const retry = Number(retryHeader) ||
        (Number(response.headers.get("x-ratelimit-reset")) - Date.now() / 1000);
      return onFailure(username, "rate_limited", retry > 0 ? retry : 60);
    }
    if (!response.ok) return onFailure(username, "unavailable", 30);

    const repos = findPublicRepos(await response.json(), username);
    const now = Date.now();
    const snapshot = { repos, fetchedAt: new Date(now).toISOString(), stale: false };
    cached = { username, snapshot, expiresAt: now + freshFor };
    if (failure?.username === username) failure = undefined;
    return snapshot;
  } catch {
    return onFailure(username, "unavailable", 30);
  }
}

export function loadGitHub(username: string): Promise<LoadResult> {
  const now = Date.now();
  if (cached?.username === username && cached.expiresAt > now) return Promise.resolve(cached.snapshot);
  if (failure?.username === username && failure.retryAt > now) {
    return Promise.resolve(cached?.username === username ? { ...cached.snapshot, stale: true }
      : { code: failure.code, retryAfter: Math.ceil((failure.retryAt - now) / 1000) });
  }
  if (pending?.username === username) return pending.promise;

  const promise = refresh(username).finally(() => {
    if (pending?.promise === promise) pending = undefined;
  });
  pending = { username, promise };
  return promise;
}
