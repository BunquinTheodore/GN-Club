"use client";

import { faq } from "@/lib/faq";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

/**
 * Inline FAQ section — the real questions/answers render directly in the
 * page as a normal accordion people scroll to, not gated behind a button
 * and a dialog. Closed answers stay in the HTML (hiddenUntilFound), so the
 * browser's own page search finds them and opens the right one.
 */
export function FAQSection() {
  return (
    <div>
      <p className="text-sm font-medium text-fog-dim">FAQ</p>
      <h2 className="mt-2 max-w-xl text-balance font-display text-3xl leading-[1.05] tracking-tight text-fog sm:text-4xl">
        Questions we hear a lot.
      </h2>
      <Accordion hiddenUntilFound className="mt-8">
        {faq.map((item, i) => (
          <AccordionItem key={item.question} value={`item-${i}`} className="border-glass-border">
            <AccordionTrigger className="items-center gap-4 py-3.5 font-display text-base tracking-tight text-fog transition-colors duration-150 hover:no-underline hover:text-lime focus-visible:text-lime active:text-lime sm:text-lg">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-fog-dim leading-relaxed">{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
