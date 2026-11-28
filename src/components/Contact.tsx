"use client";

import { PhoneLink, useProspect } from "./ProspectProvider";
import { QuoteLink } from "./QuoteLink";
import { ChatIcon, MailIcon, PhoneIcon } from "./icons";

export function Contact() {
  const prospect = useProspect();

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-brand-strong px-6 py-14 text-center text-white sm:px-12">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 size-56 rounded-full bg-white/10" />
          <h2 id="contact-title" className="relative text-balance font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Ready for a cleaner week?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Call, text or send the quote form, and {prospect.name} will get back to you with a price.
          </p>
          <div className="relative mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <QuoteLink className="inline-flex items-center justify-center rounded-full bg-white px-7 py-4 text-lg font-bold text-brand-strong transition-colors hover:bg-brand-soft">
              Get a free quote
            </QuoteLink>
            <PhoneLink className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-7 py-3.5 text-lg font-bold transition-colors hover:border-white">
              <PhoneIcon className="size-5" />
              {prospect.phone}
            </PhoneLink>
            <PhoneLink
              kind="text"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white/40 px-7 py-3.5 text-lg font-bold transition-colors hover:border-white"
            >
              <ChatIcon className="size-5" />
              Text us
            </PhoneLink>
          </div>
          {prospect.email && (
            <a href={`mailto:${prospect.email}`} className="relative mt-6 inline-flex items-center gap-2 break-all font-semibold underline underline-offset-4">
              <MailIcon className="size-5 shrink-0" />
              {prospect.email}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
