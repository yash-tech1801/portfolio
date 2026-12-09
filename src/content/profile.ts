import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";

export const profile = { name: "Yash Vardhan Trivedi", positioning: "AI-powered full-stack developer" };
export const githubUsername = "yash-tech1801";
export const linkedInProfile = "https://www.linkedin.com/in/yash-trivedi-b549472b2/";

export function getResumeHref() {
  const relative = "resume/yash-vardhan-trivedi.pdf";
  return existsSync(join(process.cwd(), "public", relative)) ? `/${relative}` : undefined;
}
