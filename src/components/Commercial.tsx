import Image from "next/image";

import { commercial } from "@/data/site";

import { QuoteLink } from "./QuoteLink";
import { SectionHeading } from "./SectionHeading";
import { CheckIcon } from "./icons";

export function Commercial() {
  return (
    <section id="commercial" aria-labelledby="commercial-title" className="bg-brand-deep py-20 text-white sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="commercial-title"
            eyebrow="Office & commercial"
            title="A workplace that's clean before the first coffee"
            intro="Reliable after-hours cleaning for offices, shops and clinics, on a schedule that fits your business."
            align="left"
            inverted
          />

          <ul className="mt-8 flex flex-wrap gap-2.5">
            {commercial.spaces.map((space) => (
              <li key={space} className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold">
                {space}
              </li>
            ))}
          </ul>

          <dl className="mt-10 space-y-6">
            {commercial.promises.map((promise) => (
              <div key={promise.title} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-brand-tint">
                  <CheckIcon className="size-5" />
                </span>
                <div>
                  <dt className="font-display text-lg font-bold">{promise.title}</dt>
                  <dd className="mt-1 leading-relaxed text-white/75">{promise.body}</dd>
                </div>
              </div>
            ))}
          </dl>

          <QuoteLink
            type="office"
            className="mt-10 inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-lg font-bold text-brand-deep transition-colors hover:bg-brand-soft"
          >
            Book a free walkthrough
          </QuoteLink>
        </div>

        <div className="grid grid-cols-5 gap-4">
          <Image
            src={commercial.photo}
            alt={commercial.alt}
            sizes="(min-width: 1024px) 20rem, 60vw"
            className="col-span-3 h-full w-full rounded-3xl object-cover"
          />
          <Image
            src={commercial.secondPhoto}
            alt={commercial.secondAlt}
            sizes="(min-width: 1024px) 14rem, 40vw"
            className="col-span-2 mt-12 h-[calc(100%-3rem)] w-full rounded-3xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
