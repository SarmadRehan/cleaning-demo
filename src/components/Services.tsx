import Image from "next/image";

import { homeServices, quoteOptions } from "@/data/site";

import { QuoteLink } from "./QuoteLink";
import { SectionHeading } from "./SectionHeading";
import { ArrowIcon, CheckIcon } from "./icons";

// Cards whose service matches a quote-form option preselect it; the others open the form as-is.
const formService: Record<string, string | undefined> = {
  standard: quoteOptions.homeServices[0],
  deep: quoteOptions.homeServices[1],
  move: quoteOptions.homeServices[2],
  rental: quoteOptions.homeServices[3],
};

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="services-title"
          eyebrow="Home cleaning"
          title="A clean for every kind of week"
          intro="From a quick weekly refresh to a top-to-bottom move-out clean, every visit follows a checklist, so you always know what you're getting."
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service) => (
            <li key={service.id} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-page">
              <div className="overflow-hidden">
                <Image
                  src={service.photo}
                  alt={service.alt}
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-xl font-bold tracking-tight">{service.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{service.summary}</p>
                <ul className="mt-4 space-y-2 text-[0.95rem]">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand-strong" />
                      {point}
                    </li>
                  ))}
                </ul>
                <QuoteLink
                  type="home"
                  service={formService[service.id]}
                  className="mt-6 inline-flex items-center gap-1.5 self-start font-bold text-brand-strong underline-offset-4 hover:underline"
                >
                  Get a quote <span className="sr-only">for {service.name}</span>
                  <ArrowIcon className="size-4" />
                </QuoteLink>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
