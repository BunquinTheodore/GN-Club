"use client";

import { useEffect } from "react";
import { prepareToken } from "@/lib/contactFetch";

/**
 * Sits next to the contact form and shows nothing. It collects the form token as soon as a visitor starts on the form,
 * and holds a field that only a program filling in everything on the page would fill in.
 */
export function ContactGuard() {
  useEffect(() => {
    const onFocus = ({ target }: FocusEvent) => {
      if (target instanceof Element && target.closest("form")) prepareToken();
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  return <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />;
}
