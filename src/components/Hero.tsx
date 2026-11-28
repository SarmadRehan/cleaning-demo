import Image from "next/image";

import { hero, trustPoints } from "@/data/site";

import { City, PhoneLink, PhoneNumber, Place } from "./ProspectProvider";
import { QuoteLink } from "./QuoteLink";
import { CheckIcon, PhoneIcon, SparkleIcon } from "./icons";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="hero-wash overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-tint bg-white px-4 py-1.5 text-sm font-bold text-brand-strong">
            <SparkleIcon className="size-4 text-sun" />
            House &amp; office cleaning · <Place fallback="Locally owned" />
          </p>
          <h1 id="hero-title" className="mt-6 text-balance font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Come home to a <span className="text-brand-strong">spotless</span> place.
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl">
            Friendly, background-checked cleaners for homes, apartments and offices across <City fallback="your area" />. Book a
            one-time deep clean or set up a plan that runs itself.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <QuoteLink className="inline-flex items-center justify-center rounded-full bg-brand-strong px-7 py-4 text-lg font-bold text-white shadow-lg shadow-brand/20 transition-colors hover:bg-brand-stronger">
              Get a free quote
            </QuoteLink>
            <PhoneLink className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink/15 bg-white px-7 py-3.5 text-lg font-bold transition-colors hover:border-brand-strong">
              <PhoneIcon className="size-5 text-brand-strong" />
              <PhoneNumber />
            </PhoneLink>
          </div>

          <ul className="mt-9 grid gap-x-6 gap-y-3 text-[0.95rem] font-semibold sm:grid-cols-2">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-2.5">
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-strong">
                  <CheckIcon className="size-4" />
                </span>
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-ink/15">
            <Image
              src={hero.photo}
              alt={hero.alt}
              priority
              sizes="(min-width: 1024px) 34rem, 100vw"
              className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[5/6]"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 flex items-center gap-4 rounded-2xl border border-line bg-white p-4 shadow-xl sm:left-auto sm:right-6 sm:max-w-xs">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sun/20 text-ink">
              <SparkleIcon className="size-6" />
            </span>
            <p className="text-sm leading-snug">
              <span className="block font-bold">Missed a spot?</span>
              <span className="text-muted">Tell us within 24 hours and we&apos;ll re-clean it free.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
