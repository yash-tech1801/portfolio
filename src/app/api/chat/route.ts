import { z } from "zod";
import { answerPortfolioQuestion, getAssistantConfig } from "@/lib/ai";
import { apiError, apiJson } from "@/lib/api-response";
import { allowsOrigin, readBody } from "@/lib/http-request";
import { reserveChatRequest } from "@/lib/chat-limits";

export const dynamic = "force-dynamic";

const chatInput = z.strictObject({ message: z.string().trim().min(1).max(1000) });
const bodyLimit = 8192;

export function GET() {
  return apiJson({ configured: Boolean(getAssistantConfig()) });
}

export async function POST(request: Request) {
  if (!allowsOrigin(request)) return apiError(403, "origin", "This request must come from the portfolio.");
  if (request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return apiError(415, "content_type", "Send the question as JSON.");
  }
  if (Number(request.headers.get("content-length")) > bodyLimit) return apiError(413, "too_large", "The question is too long.");
  const body = await readBody(request, bodyLimit);
  if ("tooLarge" in body) return apiError(413, "too_large", "The question is too long.");
  if ("invalid" in body) return apiError(400, "invalid_input", "Enter a question between 1 and 1,000 characters.");
  const parsed = chatInput.safeParse(body.value);
  if (!parsed.success) return apiError(400, "invalid_input", "Enter a question between 1 and 1,000 characters.");

  const config = getAssistantConfig();
  if (!config) return apiError(503, "unconfigured", "The portfolio assistant is not configured.");
  const requestSlot = reserveChatRequest();
  if (!requestSlot.release) return apiError(429, "rate_limited", "The assistant has reached its request limit. Try again later.", requestSlot.retryAfter);

  try {
    return apiJson(await answerPortfolioQuestion(parsed.data.message, config, request.signal));
  } catch {
    return apiError(503, "unavailable", "The assistant is temporarily unavailable.");
  } finally {
    requestSlot.release();
  }
}
