"use client";

import { DemoBanner } from "./DemoBanner";
import { PhoneLink, Place, useProspect } from "./ProspectProvider";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  const prospect = useProspect();
  return (
    <footer className="bg-brand-deep pb-20 text-white md:pb-0">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Wordmark inverted />
          <p className="mt-4 max-w-xs leading-relaxed text-white/75">
            House and office cleaning in <Place fallback="your area" />.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2.5 font-semibold text-white/85">
            <li><a href="#services" className="hover:text-white hover:underline">Home cleaning</a></li>
            <li><a href="#commercial" className="hover:text-white hover:underline">Office &amp; commercial</a></li>
            <li><a href="#included" className="hover:text-white hover:underline">What&apos;s included</a></li>
            <li><a href="#faq" className="hover:text-white hover:underline">FAQ</a></li>
          </ul>
        </nav>
        <div className="space-y-2.5 font-semibold text-white/85">
          <PhoneLink className="block hover:text-white hover:underline" />
          {prospect.email && (
            <a href={`mailto:${prospect.email}`} className="block break-all hover:text-white hover:underline">
              {prospect.email}
            </a>
          )}
          <a href="#quote" className="block hover:text-white hover:underline">Request a quote</a>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-5 text-center text-sm text-white/60">
        Photos from Unsplash (Unsplash License).
      </p>
      <div className="border-t border-white/10">
        <DemoBanner />
      </div>
    </footer>
  );
}
