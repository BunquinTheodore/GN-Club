import { faq } from "@/lib/faq";
import { Plus } from "lucide-react";

export function Faq() {
  return (
    <section id="faq" className="section bg-white text-black">
      <div className="wrap grid gap-x-6 gap-y-10 lg:grid-cols-12">
        <h2 className="t-section lg:col-span-5">ask away</h2>
        <div className="lg:col-span-7">
          {faq.map((item) => (
            <details key={item.question} name="faq" className="group">
              <summary className="t-lead flex cursor-pointer list-none items-start justify-between gap-6 py-4 !font-extrabold hover:text-violet [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus aria-hidden className="mt-0.5 size-7 shrink-0 transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-2xl pb-6 pr-12 text-lg leading-relaxed">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
