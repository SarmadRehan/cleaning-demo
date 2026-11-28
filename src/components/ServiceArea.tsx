"use client";

import { placeLabel } from "@/lib/prospect";

import { useProspect } from "./ProspectProvider";
import { SectionHeading } from "./SectionHeading";
import { PinIcon } from "./icons";

/** City map when the link names a city (a city search, so no business card appears); otherwise a drawn panel. */
export function ServiceArea() {
  const prospect = useProspect();
  const place = placeLabel(prospect);

  return (
    <section id="area" aria-labelledby="area-title" className="py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <SectionHeading
            id="area-title"
            eyebrow="Service area"
            title={place ? `Proudly cleaning across ${prospect.city}` : "Local cleaners who know your neighborhood"}
            intro={
              place
                ? `Homes and businesses in ${place} and the surrounding area. Not sure if we reach you? Send your ZIP code with the quote form.`
                : "We serve homes and businesses across the metro area. Not sure if we reach you? Send your ZIP code with the quote form."
            }
            align="left"
          />
          {prospect.areas.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Areas we serve">
              {prospect.areas.map((area) => (
                <li key={area} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold">
                  <PinIcon className="size-4 text-brand-strong" />
                  {area}
                </li>
              ))}
            </ul>
          )}
        </div>

        {place ? (
          <iframe
            title={`Map of ${place}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`${place}${prospect.state ? "" : ", USA"}`)}&z=11&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="aspect-[4/3] w-full rounded-3xl border border-line"
          />
        ) : (
          <div aria-hidden="true" className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-brand-soft">
            <svg viewBox="0 0 400 300" className="absolute inset-0 size-full text-brand-tint" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round">
              <path d="M-20 80 C 80 60, 140 140, 230 110 S 360 40, 430 70" />
              <path d="M-20 230 C 90 200, 160 250, 250 215 S 370 170, 430 190" />
              <path d="M120 -20 C 110 80, 170 160, 150 320" strokeWidth="7" />
              <path d="M300 -20 C 280 90, 320 190, 290 320" strokeWidth="7" />
            </svg>
            <span className="absolute left-1/2 top-1/2 grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white shadow-xl">
              <PinIcon className="size-10 text-brand-strong" />
            </span>
            <span className="absolute left-[22%] top-[30%] size-4 rounded-full bg-brand-strong/70" />
            <span className="absolute left-[70%] top-[24%] size-4 rounded-full bg-brand-strong/70" />
            <span className="absolute left-[64%] top-[72%] size-4 rounded-full bg-brand-strong/70" />
            <span className="absolute left-[30%] top-[76%] size-4 rounded-full bg-brand-strong/70" />
          </div>
        )}
      </div>
    </section>
  );
}
