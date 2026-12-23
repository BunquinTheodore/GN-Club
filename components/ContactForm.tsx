"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { Loader2 } from "lucide-react";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { Label } from "@/components/ui/label";
import { contactFetch as fetch } from "@/lib/contactFetch"; // adds the form token
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MetalRing } from "@/components/ui/MetalRing";
import { Button } from "@/components/ui/button";

// Single-accent focus treatment (lime), used consistently across every field; amber is the site's
// "needs attention" colour. 16px text on phones: anything smaller makes iOS zoom into the field.
const fieldClassName =
  "h-auto rounded-xl border-glass-border bg-ink-raised/70 px-4 text-base text-fog placeholder:text-fog-dim/80 hover:border-fog/30 focus-visible:border-lime/70 focus-visible:ring-2 focus-visible:ring-lime/25 aria-invalid:border-amber/80 aria-invalid:ring-0 aria-invalid:focus-visible:ring-2 aria-invalid:focus-visible:ring-amber/25 md:text-sm";

// Two fields share a row once the card is wide enough for the longest question to fit in its own.
const pairClassName = "grid gap-x-4 gap-y-5 @[26.25rem]:grid-cols-[5fr_7fr]";

const REQUEST_TIMEOUT_MS = 20_000;
// The same address check as app/api/contact/route.ts, so the form never sends what the server refuses.
const EMAIL = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

type Values = Record<string, string>;

/** What is wrong with an answer, or nothing. */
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

/** An email with everything already typed in it, for when sending from here does not work. */
function draftEmail({ name, company, phone, message }: Values) {
  const subject = `New inquiry from ${name}${company ? ` (${company})` : ""}`;
  const body = [message, "", name, company, phone].filter((line) => line !== undefined).join("\n").trim();
  return `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

type Status =
  | { step: "writing" | "sending" }
  | { step: "sent"; email: string }
  | { step: "failed"; minutes?: number };

function subscribeToConnection(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

const never = () => () => {};

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ step: "writing" });
  const [problems, setProblems] = useState<Values>({});
  const [service, setService] = useState<string | null>(null);
  /** Send was pressed without a connection, so the visitor is owed a word when it is back. */
  const [heldBack, setHeldBack] = useState(false);
  const online = useSyncExternalStore(subscribeToConnection, () => navigator.onLine, () => true);
  // Until this script runs, Send has nothing behind it and stays disabled.
  const ready = useSyncExternalStore(never, () => true, () => false);
  const formRef = useRef<HTMLFormElement>(null);
  const sending = status.step === "sending";
  const sent = status.step === "sent";
  // Once sent, the message stays as it is until the confirmation covers it: a form that empties itself
  // first looks as if the message got lost.
  const away = sending || sent;

  function check(name: string, value: string) {
    setProblems((all) => {
      const next = { ...all };
      const problem = problemWith(name, value);
      if (problem) next[name] = problem;
      else delete next[name];
      return next;
    });
  }

  // Leaving a field with something wrong in it says so; leaving it empty does not nag.
  function handleBlur({ target }: FocusEvent<HTMLFormElement>) {
    const field = target as unknown as HTMLInputElement;
    if (field.name && field.value.trim()) check(field.name, field.value);
  }

  // A message that is already showing goes away as soon as the answer is right.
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

    // The fields rest while this is on its way. The button keeps the focus, so it is not lost with them.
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
    setService(null);
    // The form is out of reach under the confirmation until this has been drawn, focus included.
    flushSync(() => setStatus({ step: "writing" }));
    formRef.current?.querySelector<HTMLElement>("#name")?.focus();
  }

  return (
    <>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        onBlur={handleBlur}
        onInput={handleInput}
        noValidate
        inert={sent}
        className="@container space-y-5"
      >
        <div inert={sending} className={`mb-7 space-y-5 transition-opacity duration-200 ${away ? "opacity-50" : ""}`}>
          <div className={pairClassName}>
            <TextField name="name" label="Full name" problem={problems.name} required maxLength={100} autoComplete="name" />
            <TextField name="email" label="Email" problem={problems.email} required type="email" maxLength={254} autoComplete="email" />
          </div>

          <div className={pairClassName}>
            <TextField name="phone" label="Phone" placeholder="Phone (optional)" type="tel" maxLength={40} autoComplete="tel" />
            <TextField name="company" label="Company / brand" placeholder="Company / brand (optional)" maxLength={150} autoComplete="organization" />
          </div>

          <Field name="service" label="What do you need help with?" problem={problems.service} filled={service !== null}>
            <Select
              name="service"
              required
              value={service}
              onValueChange={(value: string | null) => {
                setService(value);
                if (value) check("service", value);
              }}
            >
              <SelectTrigger
                id="service"
                aria-labelledby="service-label"
                aria-invalid={Boolean(problems.service)}
                aria-describedby={problems.service && "service-problem"}
                className={`w-full data-[size=default]:h-[3.375rem] ${fieldClassName}`}
              >
                <SelectValue placeholder={<span className="text-fog-dim/80">What do you need help with?</span>} />
              </SelectTrigger>
              <SelectContent>
                {services.map((s) => (
                  <SelectItem key={s.slug} value={s.title} className="min-h-11 pl-3 md:min-h-9">
                    {s.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field name="message" label="Tell us about the event you're planning: dates, scale, goals" problem={problems.message}>
            <Textarea
              id="message"
              name="message"
              required
              maxLength={5000}
              placeholder="Tell us about the event you're planning: dates, scale, goals"
              aria-invalid={Boolean(problems.message)}
              aria-describedby={problems.message && "message-problem"}
              className={`max-h-80 min-h-32 resize-none ${fieldClassName}`}
            />
          </Field>
        </div>

        <MetalRing paused={away} className="w-full sm:w-auto">
          <Button
            type="submit"
            disabled={!ready}
            aria-disabled={sending}
            className={`h-auto min-h-12 w-full rounded-full bg-lime px-6 text-sm font-medium text-ink hover:bg-[#d7ff66] sm:w-auto ${sending ? "cursor-progress" : ""}`}
          >
            <span className="gn-swap">
              <span data-on={status.step === "writing"}>Send message</span>
              <span data-on={away} className="flex items-center justify-center gap-2">
                <Loader2 className="size-4 animate-spin" aria-hidden />
                Sending…
              </span>
              <span data-on={status.step === "failed"}>Try again</span>
            </span>
          </Button>
        </MetalRing>

        <noscript className="block">
          <p className="text-xs text-amber">
            This form needs JavaScript. Without it, please email {site.contact.email}.
          </p>
        </noscript>

        <div role="status" className="text-center text-xs leading-relaxed text-fog-dim sm:text-left">
          {status.step === "failed" ? (
            <Notice>
              {status.minutes
                ? `That is a few messages in a short time. Please try again ${status.minutes > 60 ? "tomorrow" : status.minutes === 1 ? "in about a minute" : `in about ${status.minutes} minutes`}, or `
                : "Something went wrong sending that. Try again, or "}
              <a
                href={`mailto:${site.contact.email}`}
                onClick={(event) => {
                  if (formRef.current) event.currentTarget.href = draftEmail(readForm(formRef.current));
                }}
                className="text-lime underline underline-offset-4 hover:text-fog"
              >
                email us directly
              </a>
              . What you wrote is still here.
            </Notice>
          ) : !online ? (
            <Notice>
              {heldBack ? "You're offline, so this has not been sent yet." : "You're offline."} What you write stays
              here, ready to send once you&apos;re back.
            </Notice>
          ) : heldBack ? (
            <Notice>You&apos;re back online. Your message is still here, ready to send.</Notice>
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

type FieldProps = {
  name: string;
  label: string;
  problem?: string;
  /** For answers that are not typed (the select): whether there is one. */
  filled?: boolean;
  children: ReactNode;
};

/**
 * The question sits inside the field as its placeholder. Once there is an answer it moves up above it
 * and stays, so nobody has to remember what a filled field was for (.gn-field in globals.css).
 */
function Field({ name, label, problem, filled, children }: FieldProps) {
  return (
    <div className="gn-field" data-filled={filled}>
      {children}
      <Label id={`${name}-label`} htmlFor={name}>
        {label}
      </Label>
      {problem && (
        <p id={`${name}-problem`} className="gn-field-problem">
          {problem}
        </p>
      )}
    </div>
  );
}

function TextField({ name, label, problem, placeholder = label, ...input }: Omit<FieldProps, "children"> & ComponentProps<"input"> & { name: string }) {
  return (
    <Field name={name} label={label} problem={problem}>
      <Input
        id={name}
        name={name}
        placeholder={placeholder}
        aria-invalid={Boolean(problem)}
        aria-describedby={problem && `${name}-problem`}
        className={fieldClassName}
        {...input}
      />
    </Field>
  );
}

function Notice({ children }: { children: ReactNode }) {
  return <p className="gn-notice text-sm text-fog">{children}</p>;
}

/** Takes the place of the form in its own frame, uncovered by the same curtain as the photos. */
function Confirmation({ email, onAnother }: { email: string; onAnother: () => void }) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
    panel.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, []);

  return (
    <div className="gn-sent">
      <div ref={panel} tabIndex={-1} role="status" className="outline-none">
        <h2 className="text-3xl text-fog sm:text-4xl">Message sent.</h2>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-fog-dim">
          We read every inquiry personally. Expect a reply within one business day, at{" "}
          <span className="break-words text-fog">{email}</span>.
        </p>
        <button
          type="button"
          onClick={onAnother}
          className="-ml-1 mt-5 inline-flex min-h-11 items-center rounded-sm px-1 text-sm font-medium text-lime underline-offset-4 hover:underline active:text-fog"
        >
          Send another message
        </button>
      </div>
    </div>
  );
}
