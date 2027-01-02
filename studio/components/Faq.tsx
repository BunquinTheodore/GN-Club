import { faq } from "@/lib/faq";
import { Plus } from "lucide-react";

export function Faq() {
  return (
    <section id="faq" className="bg-white px-4 py-16 text-black md:px-8 md:py-24">
      <h2 className="display text-[clamp(3rem,11vw,11rem)]">ask away</h2>
      <div className="mt-10 border-t-[3px] border-black">
        {faq.map((item) => (
          <details key={item.question} name="faq" className="group border-b-[3px] border-black">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl font-extrabold md:text-3xl [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus aria-hidden className="size-7 shrink-0 transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <p className="max-w-2xl pb-6 text-lg leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
