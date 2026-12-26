/* Spam protection shared by /api/contact and /api/careers. Everything is kept in memory for at most a day and is
   gone after a restart: visitor address, phone and email for ten minutes, and the times (nothing else) of recent sends. */
import { SITE_URL } from "@/lib/site";

const TEN_MINUTES = 10 * 60_000;
const DAY = 24 * 60 * 60_000;

/** The browser waits until a form has been open this long before sending, so only scripts can be "too fast". */
export const MIN_FILL_MS = 2_000;

/** The visitor's address. Hostinger sets X-Real-IP itself; the first X-Forwarded-For entry can be typed in by anyone. */
function visitor(req: Request): string {
  const ip = req.headers.get("x-real-ip")?.trim() || (req.headers.get("x-forwarded-for") || "").split(",").pop()!.trim();
  /* one IPv6 connection owns a whole /64 */
  return ip.includes(":") && !ip.includes(".") ? ip.split(":").slice(0, 4).join(":") : ip || "unknown";
}

/** Browsers always say where a POST comes from. No Origin, or another site's, is not one of our forms. */
export function sameOrigin(req: Request): boolean {
  try {
    const host = new URL(req.headers.get("origin") || "").host;
    return host === new URL(SITE_URL).host || host === req.headers.get("host");
  } catch {
    return false;
  }
}

/** Reads the body but stops as soon as it passes the limit, whatever Content-Length claimed. null = too big. */
export async function readBody(req: Request, limit: number): Promise<Buffer | null> {
  if (Number(req.headers.get("content-length") || 0) > limit) return null;
  const reader = req.body?.getReader();
  const parts: Uint8Array[] = [];
  let size = 0;
  while (reader) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    parts.push(value);
  }
  return Buffer.concat(parts);
}

/** "ok", "fast" (a script: drop it quietly) or "missing" (a page opened before this check existed: say it failed). */
export function fillTime(took: unknown): "ok" | "fast" | "missing" {
  const ms = typeof took === "string" && took ? Number(took) : took;
  if (typeof ms !== "number" || !Number.isFinite(ms)) return "missing";
  return ms < MIN_FILL_MS ? "fast" : "ok";
}

/** A leading = + - @ would run as a formula in the leads sheet. Phone numbers keep their plus. */
export const sheetSafe = (s: string) => (/^[=+\-@]/.test(s) && !/^\+?[\d\s().-]+$/.test(s) ? `'${s}` : s);

interface Limits {
  person: number; // same phone or email, per 10 minutes
  network: number; // same address, per 10 minutes: a college or office shares one, so keep it roomy
  total: number; // everyone together, per 10 minutes
  day: number; // everyone together, per 24 hours
}

/** One limiter per form. The answer is true when the message may go out; refused tries are not counted. */
export function limiter(max: Limits) {
  const seen = new Map<string, number[]>();
  let all: number[] = [];
  return (req: Request, phone: string, email: string): boolean => {
    const now = Date.now();
    const recent = (key: string) => (seen.get(key) || []).filter(t => now - t < TEN_MINUTES);
    all = all.filter(t => now - t < DAY);
    for (const [k, v] of seen) if (now - v[v.length - 1] >= TEN_MINUTES) seen.delete(k);

    const network = `ip:${visitor(req)}`;
    const person = [phone && `tel:${phone}`, email && `mail:${email.toLowerCase()}`].filter(Boolean);
    if (all.length >= max.day || all.filter(t => now - t < TEN_MINUTES).length >= max.total) return false;
    if (recent(network).length >= max.network || person.some(k => recent(k).length >= max.person)) return false;

    for (const k of [network, ...person]) seen.set(k, [...recent(k), now]);
    all.push(now);
    return true;
  };
}
