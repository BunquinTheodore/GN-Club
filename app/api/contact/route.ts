import { createHash, randomUUID } from "node:crypto";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { checkToken, fromThisSite, issueToken, networkOf, sign, take, TOKEN_MAX_AGE_MS } from "./guard";
import { inquiryEmail, parseInquiry, readBody } from "./inquiry";

const TEAM_INBOX = site.contact.email;

const TEN_MINUTES = 10 * 60 * 1000;
const DAY = 24 * 60 * 60 * 1000;
const EMAILS_PER_DAY = 20;
const MAX_TRIES = 8;
const SEND_TIMEOUT_MS = 8_000;

// Every visitor gets a token of their own.
export const dynamic = "force-dynamic";
export const maxDuration = 30;

function answer(content: object, status = 200, headers?: Record<string, string>) {
  return Response.json(content, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

const reject = (error: string, status: number) => answer({ error }, status);

const tooMany = (retryAfterMs: number) =>
  answer({ error: "Too many messages. Please try again later." }, 429, { "Retry-After": String(Math.ceil(retryAfterMs / 1000)) });

// Server logs never include what the visitor typed.
function getApiKey() {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) console.error("RESEND_API_KEY is not set: the GN Club contact form cannot send.");
  return key;
}

type Email = ReturnType<typeof inquiryEmail>;

/**
 * Sends the email, at most EMAILS_PER_DAY for one network on all servers together, and the same email only once.
 *
 * Resend does the counting, because our own memory does not reach across servers: it accepts one email for each
 * idempotency key and remembers the key for a day. A network has EMAILS_PER_DAY keys a day, so once those are used no
 * server can send more for it. Every email tries the keys in an order of its own: a repeat ends up at the same key, and
 * people who share a connection rarely get in each other's way while there are keys left.
 *
 * `failures` is how often the form was told that sending failed. Resend does not say whether a failed request uses up its
 * key, so the next try gets another order.
 */
async function deliver(apiKey: string, network: string | null, email: Email, failures: number): Promise<"sent" | "full" | "failed"> {
  const resend = new Resend(apiKey);
  const from = process.env.RESEND_FROM?.trim() || "GN Club Website <onboarding@resend.dev>";
  const signal = AbortSignal.timeout(SEND_TIMEOUT_MS);
  const today = Math.floor(Date.now() / DAY);
  // The order comes from a fingerprint, one of its 32 bytes for each slot.
  const fingerprint = createHash("sha256").update(JSON.stringify([email, failures])).digest();
  const slots = [...Array(EMAILS_PER_DAY).keys()].sort((a, b) => fingerprint[a] - fingerprint[b]);

  for (const slot of slots.slice(0, MAX_TRIES)) {
    const idempotencyKey = network ? sign(apiKey, "daily slot", `${network} ${today} ${slot}`) : randomUUID();
    const options = { idempotencyKey, signal };
    const { error } = await resend.emails.send({ from, to: TEAM_INBOX, ...email }, options);
    if (!error) return "sent";
    if (error.name !== "invalid_idempotent_request" && error.name !== "concurrent_idempotent_requests") {
      console.error("Resend failed to send a GN Club inquiry:", error.name);
      return "failed";
    }
  }
  return "full";
}

/** Hands the contact form the token it has to send along (see lib/contactFetch.ts). */
export function GET(request: Request) {
  if (!fromThisSite(request)) return reject("Not allowed", 403);
  const apiKey = getApiKey();
  return apiKey ? answer({ token: issueToken(apiKey) }) : reject("The form is not available right now", 503);
}

export async function POST(request: Request) {
  // Requiring JSON means another site cannot post here with a plain HTML form.
  if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return reject("Unsupported content type", 415);
  }
  if (!fromThisSite(request)) return reject("Not allowed", 403);

  const network = networkOf(request);
  if (!take([`attempts ${network}`, 20, TEN_MINUTES])) return tooMany(TEN_MINUTES);

  const body = await readBody(request);
  if (typeof body === "number") return reject("The request could not be read", body);
  let payload: Record<string, unknown> | null;
  try {
    payload = JSON.parse(body);
  } catch {
    return reject("Invalid request", 400);
  }
  if (!payload || typeof payload !== "object") return reject("Invalid request", 400);

  const apiKey = getApiKey();
  if (!apiKey) return reject("The form is not available right now", 503);

  const tokenId = checkToken(apiKey, payload.token);
  if (!tokenId) return reject("Please try again", 403);

  // "website" is the hidden field of components/ContactGuard.tsx: a visitor never sees it, so a visitor never fills it in.
  const inquiry = payload.website ? null : parseInquiry(payload);
  if (!inquiry) return reject("Missing or invalid fields", 400);

  if (!take([`token ${tokenId}`, 1, TOKEN_MAX_AGE_MS])) return reject("Please try again", 403);
  if (!take([`messages ${network}`, 5, TEN_MINUTES], ["messages from everyone", 30, TEN_MINUTES])) return tooMany(TEN_MINUTES);

  const failures = typeof payload.failures === "number" ? payload.failures : 0;
  const result = await deliver(apiKey, network, inquiryEmail(inquiry), failures);
  if (result === "full") return tooMany(DAY - (Date.now() % DAY));
  return result === "sent" ? answer({ ok: true }) : reject("Failed to send message", 502);
}
