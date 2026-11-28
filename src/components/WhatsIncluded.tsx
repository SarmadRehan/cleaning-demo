"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

import { rooms, type Coverage } from "@/data/site";

import { SectionHeading } from "./SectionHeading";
import { CheckIcon, MinusIcon } from "./icons";

const visitTypes: { key: keyof Coverage; label: string; short: string }[] = [
  { key: "standard", label: "Standard", short: "Std" },
  { key: "deep", label: "Deep", short: "Deep" },
  { key: "move", label: "Move-out", short: "Move" },
];

/** Room-by-room checklist in accessible tabs (arrow keys move between tabs). */
export function WhatsIncluded() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const room = rooms[active];

  const focusTab = (index: number) => {
    const next = (index + rooms.length) % rooms.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="included" aria-labelledby="included-title" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="included-title"
          eyebrow="What's included"
          title="Know exactly what gets cleaned"
          intro="Every visit type has its own checklist. Pick a room to see what's covered."
        />

        <div
          role="tablist"
          aria-label="Rooms"
          className="mx-auto mt-10 flex w-fit max-w-full gap-0.5 overflow-x-auto rounded-full border border-line bg-page p-1 sm:gap-1 sm:p-1.5"
        >
          {rooms.map((item, index) => (
            <button
              key={item.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${id}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-controls={`${id}-panel`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              onKeyDown={(event) => {
                if (event.key === "ArrowRight") focusTab(index + 1);
                else if (event.key === "ArrowLeft") focusTab(index - 1);
                else if (event.key === "Home") focusTab(0);
                else if (event.key === "End") focusTab(rooms.length - 1);
                else return;
                event.preventDefault();
              }}
              className={`whitespace-nowrap rounded-full px-3 py-2.5 text-sm font-bold transition-colors sm:px-6 sm:text-base ${
                index === active ? "bg-brand-strong text-white" : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${room.id}`}
          className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-start"
        >
          <Image
            src={room.photo}
            alt={room.alt}
            sizes="(min-width: 1024px) 26rem, 100vw"
            className="aspect-[4/3] h-auto w-full rounded-3xl object-cover lg:aspect-[4/5]"
          />

          <div className="overflow-hidden rounded-3xl border border-line">
            <table className="w-full text-left">
              <caption className="sr-only">{room.label}: tasks covered by each visit type</caption>
              <thead className="bg-brand-soft text-sm">
                <tr>
                  <th scope="col" className="px-3 py-3.5 font-bold sm:px-6">
                    Task
                  </th>
                  {visitTypes.map((visit) => (
                    <th key={visit.key} scope="col" className="w-12 px-1 py-3.5 text-center font-bold sm:w-24">
                      <span className="sm:hidden" aria-hidden="true">
                        {visit.short}
                      </span>
                      <span className="max-sm:sr-only">{visit.label}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line bg-white">
                {room.tasks.map(({ task, covered }) => (
                  <tr key={task}>
                    <th scope="row" className="px-3 py-3.5 text-[0.95rem] font-medium sm:px-6">
                      {task}
                    </th>
                    {visitTypes.map((visit) => (
                      <td key={visit.key} className="px-1 py-3.5 text-center">
                        {covered[visit.key] ? (
                          <CheckIcon className="mx-auto size-5 text-brand-strong" />
                        ) : (
                          <MinusIcon className="mx-auto size-4 text-ink/25" />
                        )}
                        <span className="sr-only">{covered[visit.key] ? "Included" : "Not included"}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
