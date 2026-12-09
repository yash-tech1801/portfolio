import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

export const profile = { name: "Yash Vardhan Trivedi", positioning: "AI-powered full-stack developer" };

export function getResumeHref() {
  const relative = "resume/yash-vardhan-trivedi.pdf";
  return existsSync(join(process.cwd(), "public", relative)) ? `/${relative}` : undefined;
}
