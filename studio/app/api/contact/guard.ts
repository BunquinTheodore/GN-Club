// Who may send a message with the contact form, and how often.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

/** A fingerprint only this site can make. `purpose` keeps one use from standing in for another. */
export function sign(secret: string, purpose: string, text: string) {
  return createHmac("sha256", secret).update(`${purpose}\n${text}`).digest("base64url");
}

/**
 * False when the browser says the request comes from another website. It compares with the address the request arrived
 * on, so www, the bare domain and preview links all work without a setting. A program that is not a browser can leave
 * these headers out; the form token and the limits are there for those.
 */
export function fromThisSite({ headers }: Request) {
  const origin = headers.get("origin");
  if (origin === null) return (headers.get("sec-fetch-site") ?? "same-origin") === "same-origin";
  try {
    const { protocol, host } = new URL(origin);
    return ["host", "x-forwarded-host"].some((name) => {
      const own = headers.get(name);
      return own !== null && new URL(`${protocol}//${own}`).host === host;
    });
  } catch {
    return false;
  }
}

const TOKEN_MIN_AGE_MS = 3 * 1000;
export const TOKEN_MAX_AGE_MS = 2 * 60 * 60 * 1000;

/** A signed note of when the visitor started on the form. Any server can check it, nothing has to be stored. */
export function issueToken(secret: string) {
  const note = `${Date.now().toString(36)}.${randomBytes(12).toString("base64url")}`;
  return `${note}.${sign(secret, "form token", note)}`;
}

/** The token's own id, or null when it is not from us, too fresh to have filled in a form with, or too old. */
export function checkToken(secret: string, token: unknown) {
  if (typeof token !== "string") return null;
  const [issued, id, signature, ...rest] = token.split(".");
  if (!signature || rest.length) return null;
  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(secret, "form token", `${issued}.${id}`));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const age = Date.now() - parseInt(issued, 36);
  return age >= TOKEN_MIN_AGE_MS && age <= TOKEN_MAX_AGE_MS ? id : null;
}

/**
 * The visitor's network: an IPv4 address, or the first half of an IPv6 address, because one home or office gets that
 * whole range. Vercel sets these headers itself, so a visitor cannot choose their own there.
 */
export function networkOf({ headers }: Request) {
  const given = headers.get("x-vercel-forwarded-for") ?? headers.get("x-real-ip") ?? headers.get("x-forwarded-for") ?? "";
  const ip = given.split(",")[0].trim().replace(/%.*$/, "").replace(/^::ffff:(?=\d+\.)/i, "");
  if (isIP(ip) !== 6) return isIP(ip) ? ip : null;
  const [start, end = ""] = new URL(`http://[${ip}]`).hostname.slice(1, -1).split("::");
  const [left, right] = [start, end].map((part) => part.split(":").filter(Boolean));
  const groups = [...left, ...Array<string>(8 - left.length - right.length).fill("0"), ...right];
  return `${groups.slice(0, 4).join(":")}::/64`;
}

type Limit = [key: string, max: number, windowMs: number];

const MAX_KEYS = 10_000;
const seen = new Map<string, number[]>();

/**
 * Counts one event for every limit, or returns false and counts nothing when one of them is used up.
 *
 * This memory belongs to one server, so it is there to stop a burst. deliver() in route.ts holds across servers, and a
 * firewall rule can stop a flood before it gets here (the repo root README.md, section 7).
 */
export function take(...limits: Limit[]) {
  const now = Date.now();
  const recent = limits.map(([key, , windowMs]) => (seen.get(key) ?? []).filter((time) => now - time < windowMs));
  if (limits.some(([, max], i) => recent[i].length >= max)) return false;
  limits.forEach(([key], i) => {
    // Re-insert, so the Map stays ordered by last use and drops the oldest key when it is full.
    seen.delete(key);
    seen.set(key, [...recent[i], now]);
    if (seen.size > MAX_KEYS) seen.delete(seen.keys().next().value!);
  });
  return true;
}
