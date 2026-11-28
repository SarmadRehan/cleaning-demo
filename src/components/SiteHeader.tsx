"use client";

import { useEffect, useState } from "react";

import { PhoneLink } from "./ProspectProvider";
import { QuoteLink } from "./QuoteLink";
import { Wordmark } from "./Wordmark";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#commercial", label: "Commercial" },
  { href: "#included", label: "What's included" },
  { href: "#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="min-w-0" aria-label="Back to top">
          <Wordmark />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 text-sm font-semibold">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-muted transition-colors hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden shrink-0 items-center gap-5 lg:flex">
          <PhoneLink className="font-bold text-brand-strong transition-colors hover:text-ink" />
          <QuoteLink className="rounded-full bg-brand-strong px-5 py-2.5 font-bold text-white transition-colors hover:bg-brand-stronger">
            Free quote
          </QuoteLink>
        </div>

        <button
          type="button"
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white md:hidden">
          <ul className="flex flex-col px-4 py-2 text-base font-semibold">
            {[...navLinks, { href: "#contact", label: "Contact" }].map((link) => (
              <li key={link.href}>
                <a href={link.href} className="block py-3" onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="py-3">
              <QuoteLink
                className="block rounded-full bg-brand-strong py-3 text-center font-bold text-white"
                onClick={() => setOpen(false)}
              >
                Get a free quote
              </QuoteLink>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
