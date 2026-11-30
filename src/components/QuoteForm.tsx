"use client";

import { useEffect, useId, useRef, useState } from "react";

import { quoteOptions } from "@/data/site";
import { PHONE_INPUT_PATTERN } from "@/lib/prospect";

import { PhoneLink, useProspect } from "./ProspectProvider";
import { QUOTE_TYPE_EVENT, type QuoteType } from "./QuoteLink";
import { SectionHeading } from "./SectionHeading";
import { ChatIcon, CheckIcon, MailIcon, PhoneIcon } from "./icons";

const fieldClass =
  "mt-2 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-strong focus:outline-none focus:ring-2 focus:ring-brand/30";
const labelClass = "text-sm font-bold";
const chipClass =
  "cursor-pointer rounded-full border border-line bg-white px-4 py-2 text-sm font-semibold transition-colors has-[:checked]:border-brand-strong has-[:checked]:bg-brand-strong has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40";

type Fields = {
  service: string;
  bedrooms: string;
  bathrooms: string;
  frequency: string;
  addOns: string[];
  businessType: string;
  officeSize: string;
  officeFrequency: string;
  zip: string;
  date: string;
};

const initialFields: Fields = {
  service: "",
  bedrooms: "",
  bathrooms: "",
  frequency: quoteOptions.frequency[0],
  addOns: [],
  businessType: "",
  officeSize: "",
  officeFrequency: quoteOptions.officeFrequency[0],
  zip: "",
  date: "",
};

/** Local date as yyyy-mm-dd, for the date picker's minimum (the visitor's own today is right here). */
function todayIso(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

function formatDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function summaryLines(type: QuoteType, fields: Fields): string[] {
  const lines =
    type === "home"
      ? [
          fields.service,
          [fields.bedrooms, fields.bathrooms].filter(Boolean).join(", "),
          fields.frequency,
          fields.addOns.length ? `Add-ons: ${fields.addOns.join(", ")}` : "",
        ]
      : [fields.businessType, fields.officeSize, fields.officeFrequency];
  return [...lines, fields.zip && `ZIP ${fields.zip}`, fields.date && `Preferred: ${formatDate(fields.date)}`].filter(Boolean);
}

/**
 * Demo quote form. It has no action and makes no network request: submitting only opens a panel
 * saying nothing was sent, with the details the business would have received and how to call.
 */
export function QuoteForm() {
  const prospect = useProspect();
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState<QuoteType>("home");
  const [fields, setFields] = useState<Fields>(initialFields);
  const [minDate, setMinDate] = useState<string>();

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => setFields((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    // Set after mount: the prerendered HTML can't know the visitor's date.
    setMinDate(todayIso());
    const onSelect = (event: Event) => {
      const { type: nextType, service } = (event as CustomEvent<{ type?: QuoteType; service?: string }>).detail;
      if (nextType) setType(nextType);
      if (service) setFields((current) => ({ ...current, service }));
    };
    window.addEventListener(QUOTE_TYPE_EVENT, onSelect);
    return () => window.removeEventListener(QUOTE_TYPE_EVENT, onSelect);
  }, []);

  const lines = summaryLines(type, fields);
  const closeDialog = () => dialogRef.current?.close();

  return (
    <section id="quote" aria-labelledby="quote-title" className="bg-brand-soft py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="quote-title"
          eyebrow="Free quote"
          title="Tell us about your space"
          intro="A few details are all we need. You'll get a firm price before your first visit."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-start">
          <form
            className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-9"
            onSubmit={(event) => {
              // Native validation has already passed when this fires; nothing is sent anywhere.
              event.preventDefault();
              dialogRef.current?.showModal();
            }}
          >
            <fieldset>
              <legend className={labelClass}>What needs cleaning?</legend>
              <div className="mt-2 grid grid-cols-2 gap-2 rounded-2xl bg-page p-1.5">
                {(["home", "office"] as const).map((option) => (
                  <label
                    key={option}
                    className="cursor-pointer rounded-xl py-3 text-center font-bold text-muted transition-colors has-[:checked]:bg-white has-[:checked]:text-ink has-[:checked]:shadow-sm has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/40"
                  >
                    <input
                      type="radio"
                      name="type"
                      value={option}
                      checked={type === option}
                      onChange={() => setType(option)}
                      className="sr-only"
                    />
                    {option === "home" ? "My home" : "My business"}
                  </label>
                ))}
              </div>
            </fieldset>

            {type === "home" ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor={`${id}-service`} className={labelClass}>
                    Type of clean
                  </label>
                  <select
                    id={`${id}-service`}
                    required
                    value={fields.service}
                    onChange={(event) => set("service", event.target.value)}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Choose a service
                    </option>
                    {quoteOptions.homeServices.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${id}-bedrooms`} className={labelClass}>
                    Bedrooms
                  </label>
                  <select
                    id={`${id}-bedrooms`}
                    required
                    value={fields.bedrooms}
                    onChange={(event) => set("bedrooms", event.target.value)}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {quoteOptions.bedrooms.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${id}-bathrooms`} className={labelClass}>
                    Bathrooms
                  </label>
                  <select
                    id={`${id}-bathrooms`}
                    required
                    value={fields.bathrooms}
                    onChange={(event) => set("bathrooms", event.target.value)}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {quoteOptions.bathrooms.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <fieldset className="sm:col-span-2">
                  <legend className={labelClass}>How often?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quoteOptions.frequency.map((option) => (
                      <label key={option} className={chipClass}>
                        <input
                          type="radio"
                          name="frequency"
                          value={option}
                          checked={fields.frequency === option}
                          onChange={() => set("frequency", option)}
                          className="sr-only"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <fieldset className="sm:col-span-2">
                  <legend className={labelClass}>
                    Add-ons <span className="font-normal text-muted">(optional)</span>
                  </legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quoteOptions.addOns.map((option) => (
                      <label key={option} className={chipClass}>
                        <input
                          type="checkbox"
                          value={option}
                          checked={fields.addOns.includes(option)}
                          onChange={(event) =>
                            set(
                              "addOns",
                              event.target.checked ? [...fields.addOns, option] : fields.addOns.filter((item) => item !== option),
                            )
                          }
                          className="sr-only"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-business`} className={labelClass}>
                    Type of business
                  </label>
                  <select
                    id={`${id}-business`}
                    required
                    value={fields.businessType}
                    onChange={(event) => set("businessType", event.target.value)}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    {quoteOptions.businessTypes.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`${id}-size`} className={labelClass}>
                    Approximate size
                  </label>
                  <select
                    id={`${id}-size`}
                    required
                    value={fields.officeSize}
                    onChange={(event) => set("officeSize", event.target.value)}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select
                    </option>
                    {quoteOptions.officeSize.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <fieldset className="sm:col-span-2">
                  <legend className={labelClass}>How often?</legend>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {quoteOptions.officeFrequency.map((option) => (
                      <label key={option} className={chipClass}>
                        <input
                          type="radio"
                          name="officeFrequency"
                          value={option}
                          checked={fields.officeFrequency === option}
                          onChange={() => set("officeFrequency", option)}
                          className="sr-only"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
            )}

            <div className="mt-5 grid gap-5 border-t border-line pt-6 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-zip`} className={labelClass}>
                  ZIP code
                </label>
                <input
                  id={`${id}-zip`}
                  required
                  inputMode="numeric"
                  autoComplete="postal-code"
                  pattern="[0-9]{5}"
                  maxLength={5}
                  title="A 5-digit US ZIP code"
                  value={fields.zip}
                  onChange={(event) => set("zip", event.target.value.replace(/\D/g, "").slice(0, 5))}
                  className={fieldClass}
                  placeholder="5-digit ZIP"
                />
              </div>
              <div>
                <label htmlFor={`${id}-date`} className={labelClass}>
                  Preferred date
                </label>
                <input
                  id={`${id}-date`}
                  type="date"
                  required
                  min={minDate}
                  value={fields.date}
                  onChange={(event) => set("date", event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor={`${id}-name`} className={labelClass}>
                  Your name
                </label>
                <input id={`${id}-name`} required autoComplete="name" maxLength={80} className={fieldClass} placeholder="First and last name" />
              </div>
              <div>
                <label htmlFor={`${id}-phone`} className={labelClass}>
                  Phone
                </label>
                <input
                  id={`${id}-phone`}
                  type="tel"
                  required
                  autoComplete="tel"
                  pattern={PHONE_INPUT_PATTERN}
                  title="A phone number with area code"
                  className={fieldClass}
                  placeholder="(555) 555-0100"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${id}-notes`} className={labelClass}>
                  Anything we should know? <span className="font-normal text-muted">(optional)</span>
                </label>
                <textarea
                  id={`${id}-notes`}
                  rows={3}
                  maxLength={600}
                  className={fieldClass}
                  placeholder="Pets, parking, gate codes, problem areas…"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-7 w-full rounded-full bg-brand-strong px-8 py-4 text-lg font-bold text-white transition-colors hover:bg-brand-stronger"
            >
              Get my free quote
            </button>
            <p className="mt-4 text-center text-sm text-muted">Demo form: nothing is sent. You&apos;ll see how to reach us instead.</p>
          </form>

          <aside aria-labelledby={`${id}-summary`} className="rounded-3xl bg-brand-deep p-7 text-white lg:sticky lg:top-24">
            <h3 id={`${id}-summary`} className="font-display text-xl font-bold">
              Your request
            </h3>
            {lines.length ? (
              <ul className="mt-4 space-y-2.5" aria-live="polite">
                {lines.map((line) => (
                  <li key={line} className="flex gap-2.5">
                    <CheckIcon className="mt-0.5 size-5 shrink-0 text-brand-tint" />
                    {line}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-white/70">Your choices will show up here as you fill in the form.</p>
            )}
            <div className="mt-7 border-t border-white/15 pt-6">
              <p className="text-white/80">Rather talk it through?</p>
              <PhoneLink className="mt-2 inline-flex items-center gap-2 font-display text-2xl font-bold hover:underline">
                <PhoneIcon className="size-6 text-brand-tint" />
                {prospect.phone}
              </PhoneLink>
            </div>
          </aside>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={`${id}-dialog-title`}
        aria-describedby={`${id}-dialog-description`}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          // Clicks on the backdrop land on the <dialog> itself, not its content.
          if (event.target === event.currentTarget) closeDialog();
        }}
      >
        <div className="p-7 sm:p-8">
          <p className="inline-block rounded-full bg-brand-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-strong">
            Demo form
          </p>
          <h2 id={`${id}-dialog-title`} className="mt-3 font-display text-2xl font-bold tracking-tight">
            Nothing was sent
          </h2>
          <p id={`${id}-dialog-description`} className="mt-2 leading-relaxed text-muted">
            On the live site, {prospect.name} would get this request by text or email:
          </p>
          <ul className="mt-4 space-y-2 rounded-2xl bg-page p-4 text-[0.95rem]">
            {[type === "home" ? "Home cleaning" : "Business cleaning", ...lines].map((line) => (
              <li key={line} className="flex gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-strong" />
                {line}
              </li>
            ))}
          </ul>
          <p className="mt-5 font-semibold">For now, reach us directly:</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <PhoneLink className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-strong px-5 py-3 font-bold text-white hover:bg-brand-stronger">
              <PhoneIcon className="size-5" />
              Call
            </PhoneLink>
            <PhoneLink
              kind="text"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-line px-5 py-2.5 font-bold hover:border-brand-strong"
            >
              <ChatIcon className="size-5" />
              Text
            </PhoneLink>
            {prospect.email && (
              <a
                href={`mailto:${prospect.email}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-line px-5 py-2.5 font-bold hover:border-brand-strong sm:col-span-2"
              >
                <MailIcon className="size-5" />
                Email
              </a>
            )}
          </div>
          <button
            type="button"
            autoFocus
            onClick={closeDialog}
            className="mx-auto mt-5 block text-sm font-bold text-muted underline underline-offset-4 hover:text-ink"
          >
            Close
          </button>
        </div>
      </dialog>
    </section>
  );
}
