import { PhoneLink } from "./ProspectProvider";
import { QuoteLink } from "./QuoteLink";

/** Thumb-reachable call, quote and text buttons, shown on small screens only. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-[1fr_1.4fr_1fr] gap-2 border-t border-line bg-white/95 p-3 text-sm backdrop-blur min-[360px]:text-base md:hidden">
      <PhoneLink className="rounded-full border-2 border-brand-strong py-2.5 text-center font-bold text-brand-strong">Call</PhoneLink>
      <QuoteLink className="rounded-full bg-brand-strong py-3 text-center font-bold text-white">Free quote</QuoteLink>
      <PhoneLink kind="text" className="rounded-full border-2 border-line py-2.5 text-center font-bold">
        Text
      </PhoneLink>
    </div>
  );
}
