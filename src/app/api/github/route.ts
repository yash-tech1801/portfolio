import { apiError, apiJson } from "@/lib/api-response";
import { getGitHubUsername, loadGitHub } from "@/lib/github";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const username = getGitHubUsername();
  if (new URL(request.url).searchParams.get("status") === "1") return apiJson({ configured: Boolean(username) });
  if (!username) {
    return apiError(503, "unconfigured", "A public GitHub profile has not been configured.");
  }

  const result = await loadGitHub(username);
  if ("code" in result) {
    return apiError(result.code === "rate_limited" ? 429 : 503, result.code,
      result.code === "rate_limited" ? "GitHub is limiting requests. Try again later." : "GitHub is temporarily unavailable.",
      result.retryAfter);
  }
  return apiJson(result);
}
