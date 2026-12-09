import "server-only";

const windowMs = 60_000;
const dayMs = 86_400_000;
const recent: number[] = [];
let day = -1;
let dailyCount = 0;
let inFlight = 0;

export function reserveChatRequest(now = Date.now()) {
  const currentDay = Math.floor(now / dayMs);
  if (day !== currentDay) {
    day = currentDay;
    dailyCount = 0;
  }
  while (recent.length && recent[0] <= now - windowMs) recent.shift();
  if (dailyCount >= 120) return { retryAfter: Math.ceil(((day + 1) * dayMs - now) / 1000) };
  if (recent.length >= 12) return { retryAfter: Math.ceil((recent[0] + windowMs - now) / 1000) };
  if (inFlight >= 3) return { retryAfter: 3 };
  recent.push(now);
  dailyCount++;
  inFlight++;
  return { release: () => { inFlight--; } };
}
