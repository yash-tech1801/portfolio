import { apiError, apiJson } from "@/lib/api-response";
import { contactInput, getContactConfig, reserveContactRequest, sendContactMessage } from "@/lib/contact";
import { allowsOrigin, readBody } from "@/lib/http-request";

export const dynamic = "force-dynamic";
const bodyLimit = 20_000;

export function GET() {
  return apiJson({ configured: Boolean(getContactConfig()) });
}

export async function POST(request: Request) {
  if (!allowsOrigin(request)) return apiError(403, "origin", "This request must come from the portfolio.");
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return apiError(415, "content_type", "Send the message as JSON.");
  }
  if (Number(request.headers.get("content-length")) > bodyLimit) return apiError(413, "too_large", "The message is too long.");
  const body = await readBody(request, bodyLimit);
  if ("tooLarge" in body) return apiError(413, "too_large", "The message is too long.");
  const parsed = contactInput.safeParse(body.value);
  if (!parsed.success || parsed.data.website?.trim()) return apiError(400, "invalid_input", "Check your name, email address, and message.");
  const id = request.headers.get("idempotency-key");
  if (id && !/^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i.test(id)) return apiError(400, "invalid_input", "The message could not be submitted.");
  const config = getContactConfig();
  if (!config) return apiError(503, "unconfigured", "Contact delivery is not configured.");
  const retryAfter = reserveContactRequest();
  if (retryAfter) return apiError(429, "rate_limited", "Too many messages. Try again later.", retryAfter);
  try {
    if (await sendContactMessage(parsed.data, config, id, request.signal)) return apiJson({ ok: true });
  } catch {
    // Provider details and visitor text stay out of response bodies and logs.
  }
  return apiError(503, "unavailable", "Your message could not be sent. Try again later.");
}
