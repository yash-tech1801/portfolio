import "server-only";

export function allowsOrigin(request: Request) {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;
  const origin = request.headers.get("origin");
  if (!origin || origin === new URL(request.url).origin) return true;
  try {
    // Next can normalize the internal request URL differently from the browser's host.
    if (fetchSite === "same-origin" && new URL(origin).host === request.headers.get("host")) return true;
    return origin === new URL(process.env.SITE_URL ?? "").origin;
  } catch {
    return false;
  }
}

export async function readBody(request: Request, bodyLimit: number) {
  const reader = request.body?.getReader();
  if (!reader) return { invalid: true } as const;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > bodyLimit) {
        void reader.cancel().catch(() => {});
        return { tooLarge: true } as const;
      }
      text += decoder.decode(value, { stream: true });
    }
    const value: unknown = JSON.parse(text + decoder.decode());
    return { value };
  } catch {
    return { invalid: true } as const;
  } finally {
    reader.releaseLock();
  }
}

