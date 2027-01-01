"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FocusEvent as FormFocusEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { contactFetch as fetch, prepareToken } from "@/lib/contactFetch"; // adds the form token
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { SectionTag, PillLink } from "@/components/marks";
import { Reveal } from "@/components/motion";

const fieldClass =
  "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3.5 text-base text-white placeholder:text-white/40 outline-none transition-colors hover:border-white/30 focus:border-lime/70 aria-invalid:border-amber/70 md:text-sm";

const REQUEST_TIMEOUT_MS = 20_000;
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

type Values = Record<string, string>;

function problemWith(name: string, value: string): string | undefined {
  const answer = value.trim();
  if (name === "name" && !answer) return "Please add your name.";
  if (name === "email" && !answer) return "Please add your email.";
  if (name === "email" && !EMAIL.test(answer)) return "That email address looks incomplete.";
  if (name === "service" && !answer) return "Please choose one.";
  if (name === "message" && !answer) return "Please tell us a little about it.";
}

function readForm(form: HTMLFormElement): Values {
  return Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, String(value)]));
}

function draftEmail({ name, company, phone, message }: Values) {
  const subject = `New inquiry from ${name}${company ? ` (${company})` : ""}`;
  const body = [message, "", name, company, phone].filter((line) => line !== undefined).join("\n").trim();
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type Status = { step: "writing" | "sending" } | { step: "sent"; email: string } | { step: "failed"; minutes?: number };

function subscribeToConnection(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

const never = () => () => {};

export function Contact() {
  return (
    <section id="contact" className="px-2.5 pt-24 sm:px-3 md:pt-32">
      <div className="grain rounded-panel bg-ink px-5 py-16 md:px-12 md:py-24">
        <Reveal>
          <SectionTag dark>Contact</SectionTag>
        </Reveal>
        <div className="mt-10 grid gap-14 md:mt-16 lg:grid-cols-2">
          <div>
            <Reveal delay={0.05}>
              <h2 className="text-[clamp(4rem,10vw,9rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-white">
                Let&apos;s talk.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-md">
                <p className="text-lg font-medium leading-snug tracking-tight text-white">
                  Have a production in mind?
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/60">
                  Tell us about the event you&apos;re planning and we&apos;ll come back with a scope, a timeline,
                  and a team that runs it end to end.
                </p>
                <div className="mt-8 space-y-2 text-[15px]">
                  <a href={`mailto:${site.contact.email}`} className="group inline-flex items-center gap-2 font-medium text-white">
                    {site.contact.email}
                    <ArrowUpRight className="size-4 text-white/50 transition-colors group-hover:text-lime" />
                  </a>
                  <p className="text-white/60">Manila, Philippines, and wherever the next production is.</p>
                </div>
                <div className="mt-10">
                  <PillLink href={`mailto:${site.contact.email}`} dark>
                    Talk to us
                  </PillLink>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="rounded-card bg-ink-soft p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<Status>({ step: "writing" });
  const [problems, setProblems] = useState<Values>({});
  const [heldBack, setHeldBack] = useState(false);
  const online = useSyncExternalStore(subscribeToConnection, () => navigator.onLine, () => true);
  const ready = useSyncExternalStore(never, () => true, () => false);
  const formRef = useRef<HTMLFormElement>(null);
  const sending = status.step === "sending";
  const sent = status.step === "sent";
  const away = sending || sent;

  useEffect(() => {
    const onFocus = ({ target }: FocusEvent) => {
      if (target instanceof Element && target.closest("form")) prepareToken();
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  function check(name: string, value: string) {
    setProblems((all) => {
      const next = { ...all };
      const problem = problemWith(name, value);
      if (problem) next[name] = problem;
      else delete next[name];
      return next;
    });
  }

  function handleBlur({ target }: FormFocusEvent<HTMLFormElement>) {
    const field = target as unknown as HTMLInputElement;
    if (field.name && field.value.trim()) check(field.name, field.value);
  }

  function handleInput({ target }: FormEvent<HTMLFormElement>) {
    const { name, value } = target as HTMLInputElement;
    if (problems[name]) check(name, value);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const values = readForm(form);
    const found: Values = {};
    for (const name of ["name", "email", "service", "message"]) {
      const problem = problemWith(name, values[name] ?? "");
      if (problem) found[name] = problem;
    }
    setProblems(found);
    const [first] = Object.keys(found);
    if (first) {
      form.querySelector<HTMLElement>(`#${first}`)?.focus();
      return;
    }
    if (!navigator.onLine) {
      setHeldBack(true);
      setStatus({ step: "writing" });
      return;
    }

    (event.nativeEvent as SubmitEvent).submitter?.focus({ preventScroll: true });
    setHeldBack(false);
    setStatus({ step: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      if (response.ok) {
        setStatus({ step: "sent", email: values.email.trim() });
        return;
      }
      const seconds = response.status === 429 ? Number(response.headers.get("Retry-After")) : 0;
      setStatus({ step: "failed", minutes: seconds ? Math.ceil(seconds / 60) : undefined });
    } catch {
      setHeldBack(!navigator.onLine);
      setStatus({ step: navigator.onLine ? "failed" : "writing" });
    }
  }

  function writeAnother() {
    formRef.current?.reset();
    flushSync(() => setStatus({ step: "writing" }));
    formRef.current?.querySelector<HTMLElement>("#name")?.focus();
  }

  return (
    <>
      <form ref={formRef} onSubmit={handleSubmit} onBlur={handleBlur} onInput={handleInput} noValidate inert={sent} className={sent ? "hidden" : "space-y-4"}>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />
        <div inert={sending} className={`space-y-4 transition-opacity duration-200 ${away ? "opacity-50" : ""}`}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="name" label="Full name" problem={problems.name}>
              <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Full name" aria-invalid={Boolean(problems.name)} aria-describedby={problems.name && "name-problem"} className={fieldClass} />
            </Field>
            <Field name="email" label="Email" problem={problems.email}>
              <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Email" aria-invalid={Boolean(problems.email)} aria-describedby={problems.email && "email-problem"} className={fieldClass} />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="phone" label="Phone (optional)">
              <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="Phone (optional)" className={fieldClass} />
            </Field>
            <Field name="company" label="Company / brand (optional)">
              <input id="company" name="company" maxLength={150} autoComplete="organization" placeholder="Company / brand (optional)" className={fieldClass} />
            </Field>
          </div>
          <Field name="service" label="What do you need help with?" problem={problems.service}>
            <select id="service" name="service" required defaultValue="" aria-invalid={Boolean(problems.service)} aria-describedby={problems.service && "service-problem"} className={`${fieldClass} appearance-none invalid:text-white/40`}>
              <option value="" disabled>
                What do you need help with?
              </option>
              {services.map((s) => (
                <option key={s.slug} value={s.title} className="text-ink">
                  {s.title}
                </option>
              ))}
              <option value="Something else" className="text-ink">
                Something else
              </option>
            </select>
          </Field>
          <Field name="message" label="Tell us about the event you're planning" problem={problems.message}>
            <textarea
              id="message"
              name="message"
              required
              maxLength={5000}
              placeholder="Tell us about the event you're planning: scale, goals, location"
              aria-invalid={Boolean(problems.message)}
              aria-describedby={problems.message && "message-problem"}
              className={`max-h-80 min-h-32 resize-none ${fieldClass}`}
            />
          </Field>
        </div>

        <button
          type="submit"
          disabled={!ready}
          aria-disabled={sending}
          className={`inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-lime px-6 text-sm font-medium text-ink transition-colors hover:bg-[#d7ff66] sm:w-auto ${sending ? "cursor-progress" : ""}`}
        >
          {status.step === "writing" && "Send message"}
          {away && (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Sending…
            </>
          )}
          {status.step === "failed" && "Try again"}
        </button>

        <noscript>
          <p className="text-xs text-amber">
            This form needs JavaScript. Without it, please email {site.contact.email}.
          </p>
        </noscript>

        <div role="status" className="text-xs leading-relaxed text-white/50">
          {status.step === "failed" ? (
            <p className="text-white/80">
              {status.minutes
                ? `That is a few messages in a short time. Please try again ${status.minutes > 60 ? "tomorrow" : status.minutes === 1 ? "in about a minute" : `in about ${status.minutes} minutes`}, or `
                : "Something went wrong sending that. Try again, or "}
              <a
                href={`mailto:${site.contact.email}`}
                onClick={(event) => {
                  if (formRef.current) event.currentTarget.href = draftEmail(readForm(formRef.current));
                }}
                className="text-lime underline underline-offset-4 hover:text-white"
              >
                email us directly
              </a>
              . What you wrote is still here.
            </p>
          ) : !online ? (
            <p className="text-white/80">
              {heldBack ? "You're offline, so this has not been sent yet." : "You're offline."} What you write stays
              here, ready to send once you&apos;re back.
            </p>
          ) : heldBack ? (
            <p className="text-white/80">You&apos;re back online. Your message is still here, ready to send.</p>
          ) : (
            "We read every inquiry personally. Expect a reply within one business day."
          )}
          {sending && <span className="sr-only"> Sending your message.</span>}
        </div>
      </form>

      {status.step === "sent" && <Confirmation email={status.email} onAnother={writeAnother} />}
    </>
  );
}

function Field({ name, label, problem, children }: { name: string; label: string; problem?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="sr-only">
        {label}
      </label>
      {children}
      {problem && (
        <p id={`${name}-problem`} className="mt-1.5 text-xs text-amber">
          {problem}
        </p>
      )}
    </div>
  );
}

function Confirmation({ email, onAnother }: { email: string; onAnother: () => void }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  return (
    <div className="rounded-card border border-white/10 bg-ink p-8">
      <div ref={panel} tabIndex={-1} role="status" className="outline-none">
        <h3 className="text-3xl font-medium tracking-tight text-white">Message sent.</h3>
        <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/60">
          We read every inquiry personally. Expect a reply within one business day, at{" "}
          <span className="break-words text-white">{email}</span>.
        </p>
        <button
          type="button"
          onClick={onAnother}
          className="mt-5 inline-flex min-h-11 items-center px-1 text-sm font-medium text-lime underline-offset-4 hover:underline active:text-white"
        >
          Send another message
        </button>
      </div>
    </div>
  );
}
