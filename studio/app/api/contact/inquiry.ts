// What a message from the contact form may contain, and the email it becomes.
import { domainToASCII } from "node:url";
import { services } from "@/lib/services";

// Character caps per field. The contact form mirrors these with maxLength.
const LIMITS = { name: 100, email: 254, phone: 40, company: 150, service: 100, message: 5000 } as const;
type Field = keyof typeof LIMITS;
export type Inquiry = Record<Field, string>;

const MAX_BODY_BYTES = 32 * 1024;
const READ_TIMEOUT_MS = 10_000;

/** The body as text, or the status to answer with: 413 too large, 408 too slow, 400 not readable. */
export async function readBody(request: Request): Promise<string | 400 | 408 | 413> {
  const reader = request.body?.getReader();
  if (!reader) return "";
  let late = false;
  const timer = setTimeout(() => {
    late = true;
    reader.cancel().catch(() => {});
  }, READ_TIMEOUT_MS);
  try {
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let text = "";
    for (;;) {
      const { done, value } = await reader.read();
      if (late) return 408;
      if (done) return text + decoder.decode();
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        reader.cancel().catch(() => {});
        return 413;
      }
      text += decoder.decode(value, { stream: true });
    }
  } catch {
    return 400;
  } finally {
    clearTimeout(timer);
  }
}

// Characters nobody can see: control codes, zero-width characters, switches of the reading direction. Joiners and emoji
// selectors stay, because some scripts and many emoji need them.
const HIDDEN = /(?![\t\n\v\f\r\u200c\u200d\ufe0e\ufe0f])[\p{Cc}\p{Cf}\p{Cs}\p{Default_Ignorable_Code_Point}]/gu;
const VISIBLE = /[^\s\u200c\u200d\ufe0e\ufe0f]/;

const EMAIL = /^(?!\.)(?!.*\.[.@])[\w.!#$%&'*+/=?^`{|}~-]{1,64}@(?:[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?\.)+[a-z][a-z\d-]{0,61}[a-z\d]$/i;

/** One address with its domain in plain letters, so a lookalike domain shows as what it is. Null when it is not one. */
function parseEmail(typed: string) {
  const at = typed.lastIndexOf("@");
  const domain = typed.slice(at + 1).replace(/\.$/, "");
  if (at < 1 || !/^[a-z\d.\-\P{ASCII}]+$/iu.test(domain)) return null;
  const address = `${typed.slice(0, at)}@${domainToASCII(domain)}`;
  return address.length <= LIMITS.email && EMAIL.test(address) ? address : null;
}

/** The cleaned fields, or null if the payload is not a valid inquiry. */
export function parseInquiry(payload: Record<string, unknown>): Inquiry | null {
  const data = {} as Inquiry;
  for (const field of Object.keys(LIMITS) as Field[]) {
    const raw = payload[field] ?? "";
    if (typeof raw !== "string") return null;
    const text = raw.replace(/\r\n?|[\v\f\u0085\u2028\u2029]/g, "\n").replace(HIDDEN, "");
    // Only the message may span lines: the rest end up in the subject or on one labelled line.
    const value = (field === "message" ? text : text.replace(/\s+/g, " ")).trim();
    if (value.length > LIMITS[field]) return null;
    data[field] = value;
  }
  const email = parseEmail(data.email);
  if (!email || !VISIBLE.test(data.name) || !VISIBLE.test(data.message)) return null;
  return { ...data, email };
}

/** Plain text on purpose: nothing a visitor types can become a link text, a picture or a layout. */
export function inquiryEmail({ name, email, phone, company, service, message }: Inquiry) {
  const listed = services.some(({ title }) => title === service);
  return {
    replyTo: email,
    subject: `New inquiry from ${name}${company ? ` (${company})` : ""}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      phone && `Phone: ${phone}`,
      company && `Company / brand: ${company}`,
      service && `Service: ${service}${listed ? "" : " (not on our list)"}`,
      "\nSent with the form on the GN Club website. Nobody has checked who wrote it, so be careful with links.",
      `\nMessage:\n${message}`,
    ]
      .filter(Boolean)
      .join("\n"),
  };
}
