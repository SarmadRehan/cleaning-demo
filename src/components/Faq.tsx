import { faqs } from "@/data/site";

import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="faq-title" eyebrow="FAQ" title="Questions we hear a lot" />
        <div className="mt-12 divide-y divide-line rounded-3xl border border-line bg-page">
          {faqs.map((faq) => (
            <details key={faq.q} className="group px-6 [&_summary]:py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-display text-lg font-bold">
                {faq.q}
                <span
                  aria-hidden="true"
                  className="relative size-6 shrink-0 rounded-full bg-brand-soft before:absolute before:left-1/2 before:top-1/2 before:h-0.5 before:w-3 before:-translate-x-1/2 before:-translate-y-1/2 before:bg-brand-strong after:absolute after:left-1/2 after:top-1/2 after:h-3 after:w-0.5 after:-translate-x-1/2 after:-translate-y-1/2 after:bg-brand-strong group-open:after:hidden"
                />
              </summary>
              <p className="pb-5 leading-relaxed text-muted">{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
