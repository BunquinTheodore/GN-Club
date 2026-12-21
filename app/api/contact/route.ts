import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";

const TEAM_INBOX = site.contact.email;

// Character caps per field. The contact form mirrors these with maxLength.
const LIMITS = { name: 100, email: 254, phone: 40, company: 150, service: 100, message: 5000 } as const;
type Field = keyof typeof LIMITS;

const MAX_BODY_BYTES = 32 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const RATE_MAX_KEYS = 10_000;

// Best effort: this memory is per server instance and resets on a cold start. Pair it with a
// platform firewall rule for a hard limit.
const hits = new Map<string, number[]>();

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_MAX;
  if (!limited) recent.push(now);
  // Re-insert so the Map stays ordered by last use, then drop the oldest key when full.
  hits.delete(key);
  hits.set(key, recent);
  if (hits.size > RATE_MAX_KEYS) hits.delete(hits.keys().next().value!);
  return limited;
}

/** Reads the body as text, giving up as soon as it passes the size cap. */
async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

/** Returns the trimmed fields, or null if the payload is not a valid inquiry. */
function parseInquiry(payload: unknown): Record<Field, string> | null {
  if (!payload || typeof payload !== "object") return null;
  const input = payload as Record<string, unknown>;
  const data = {} as Record<Field, string>;
  for (const field of Object.keys(LIMITS) as Field[]) {
    const raw = input[field] ?? "";
    if (typeof raw !== "string") return null;
    // Only the message may span lines: the rest end up in the subject or on one labelled line.
    const value = (field === "message" ? raw.replace(/\r\n/g, "\n") : raw.replace(/[\p{Cc}\u2028\u2029]+/gu, " ")).trim();
    if (value.length > LIMITS[field]) return null;
    data[field] = value;
  }
  if (!data.name || !data.message || !/^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/.test(data.email)) {
    return null;
  }
  return data;
}

function reject(error: string, status: number) {
  return NextResponse.json({ error }, { status });
}

export async function POST(request: Request) {
  // Requiring JSON means another site cannot post here with a plain HTML form.
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return reject("Unsupported content type", 415);
  }

  // Vercel sets these headers itself, so a visitor cannot choose their own key there.
  const client =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    "unknown";
  if (rateLimited(client)) {
    return NextResponse.json(
      { error: "Too many messages. Please try again later." },
      { status: 429, headers: { "Retry-After": String(RATE_WINDOW_MS / 1000) } }
    );
  }

  const body = await readBody(request);
  if (body === null) return reject("Request too large", 413);

  let payload: unknown;
  try {
    payload = JSON.parse(body);
  } catch {
    return reject("Invalid request", 400);
  }
  const data = parseInquiry(payload);
  if (!data) return reject("Missing or invalid fields", 400);

  // Server logs never include what the visitor typed.
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set: a GN Club inquiry was not delivered.");
    return reject("Email delivery is not configured yet", 500);
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "GN Club Website <onboarding@resend.dev>",
    to: TEAM_INBOX,
    replyTo: data.email,
    subject: `New inquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`,
    text: [
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
      data.company ? `Company / brand: ${data.company}` : null,
      data.service ? `Service: ${data.service}` : null,
      "",
      "Message:",
      data.message,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });

  if (error) {
    console.error("Resend failed to send a GN Club inquiry:", error.name);
    return reject("Failed to send message", 502);
  }

  return NextResponse.json({ ok: true });
}
