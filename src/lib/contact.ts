import "server-only";
import { z } from "zod";

export const contactInput = z.strictObject({
  name: z.string().trim().min(1).max(100).regex(/^[^\r\n]+$/),
  email: z.email().max(254),
  message: z.string().trim().min(10).max(3000),
  website: z.string().max(250).optional(),
});

const address = z.email().max(254);
const receipt = z.object({ id: z.string().min(1) });
export const getPublicEmail = () => address.safeParse(process.env.CONTACT_PUBLIC_EMAIL?.trim()).data
  ?? "trivediyash026@gmail.com";

export function getContactConfig() {
  const key = process.env.CONTACT_API_KEY?.trim();
  const from = address.safeParse(process.env.CONTACT_FROM_EMAIL?.trim()).data;
  const to = address.safeParse(process.env.CONTACT_TO_EMAIL?.trim() || getPublicEmail()).data;
  return key && from && to ? { key, from, to } : undefined;
}

const recent: number[] = [];
export function reserveContactRequest(now = Date.now()) {
  const windowMs = 600_000;
  while (recent.length && recent[0] <= now - windowMs) recent.shift();
  if (recent.length >= 6) return Math.ceil((recent[0] + windowMs - now) / 1000);
  recent.push(now);
  return 0;
}

export async function sendContactMessage(
  { name, email, message }: z.infer<typeof contactInput>,
  { key, from, to }: NonNullable<ReturnType<typeof getContactConfig>>,
  idempotencyKey: string | null,
  signal: AbortSignal,
) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}),
    },
    body: JSON.stringify({ from, to: [to], reply_to: email, subject: "Portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}` }),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(8000)]),
  });
  return response.ok && receipt.safeParse(await response.json()).success;
}
