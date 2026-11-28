"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";

import { brandCssVariables, brandTokens, usableBrand } from "@/lib/color";
import { DEFAULT_PROSPECT, parseProspect, placeLabel, type Prospect } from "@/lib/prospect";

const ProspectContext = createContext<Prospect>(DEFAULT_PROSPECT);

// The query string never changes after load, so parse it once and hand React a stable object.
let cached: { search: string; prospect: Prospect } | null = null;
function readProspect(): Prospect {
  const search = window.location.search;
  if (cached?.search !== search) cached = { search, prospect: parseProspect(search) };
  return cached.prospect;
}
const subscribe = () => () => {};

/**
 * The static export is prerendered with the sample details; on the client this swaps in the
 * prospect's details from the link. React hydrates with the server snapshot first, so there is no
 * hydration mismatch, then re-renders once with the parsed values.
 */
export function ProspectProvider({ children }: { children: React.ReactNode }) {
  const prospect = useSyncExternalStore(subscribe, readProspect, () => DEFAULT_PROSPECT);

  useEffect(() => {
    const root = document.documentElement;
    const variables = brandCssVariables(brandTokens(usableBrand(prospect.color)));
    for (const [name, value] of Object.entries(variables)) root.style.setProperty(name, value);

    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", variables["--color-brand-deep"]);

    root.classList.remove("p-pending");
  }, [prospect]);

  const place = placeLabel(prospect);
  return (
    <ProspectContext.Provider value={prospect}>
      {/* React hoists this into <head>; layout metadata has no title so Next can't overwrite it after hydration. */}
      <title>{`${prospect.name} | House & Office Cleaning${place ? ` in ${place}` : ""}`}</title>
      {children}
    </ProspectContext.Provider>
  );
}

export function useProspect(): Prospect {
  return useContext(ProspectContext);
}

/** The business name as text, for use inside server components. */
export function BusinessName() {
  return <>{useProspect().name}</>;
}

/** "Austin, TX" when the link has a city, otherwise the fallback wording. */
export function Place({ fallback }: { fallback: string }) {
  return <>{placeLabel(useProspect()) ?? fallback}</>;
}

/** Just the city ("Austin"), otherwise the fallback wording. */
export function City({ fallback }: { fallback: string }) {
  return <>{useProspect().city ?? fallback}</>;
}

type PhoneLinkProps = {
  className?: string;
  /** "call" dials, "text" opens a new SMS. */
  kind?: "call" | "text";
  children?: React.ReactNode;
};

export function PhoneLink({ className, kind = "call", children }: PhoneLinkProps) {
  const { phone, phoneHref } = useProspect();
  return (
    <a href={`${kind === "call" ? "tel" : "sms"}:${phoneHref}`} className={className}>
      {children ?? phone}
    </a>
  );
}

export function PhoneNumber() {
  return <>{useProspect().phone}</>;
}
