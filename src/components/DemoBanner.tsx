"use client";

import { demoBy } from "@/data/site";

import { useProspect } from "./ProspectProvider";

/** Shown at the top and bottom of the page, so nobody mistakes the sample for a live business site. */
export function DemoBanner() {
  const { name, named } = useProspect();
  return (
    <p className="bg-brand-deep px-4 py-2 text-center text-sm font-semibold text-white">
      {named
        ? `Demo by ${demoBy} · a sample website made for ${name}, not a live site`
        : `Demo by ${demoBy} · a sample website for a cleaning business, not a real company`}
    </p>
  );
}
