import type { ReactNode } from "react";
import { ContactGuard } from "@/components/ContactGuard";

export default function ContactLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ContactGuard />
    </>
  );
}
