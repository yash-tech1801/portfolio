import "server-only";

export function apiJson(body: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...extraHeaders } });
}

export function apiError(status: number, code: string, message: string, retryAfter?: number) {
  return apiJson({ error: { code, message } }, status, retryAfter ? { "Retry-After": String(retryAfter) } : {});
}
