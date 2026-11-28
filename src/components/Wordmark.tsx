import { BusinessName } from "./ProspectProvider";
import { SparkleIcon } from "./icons";

/** Typeset name with the sparkle mark; works for any business name the link supplies. */
export function Wordmark({ className = "", inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={`flex min-w-0 items-center gap-2.5 ${className}`}>
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-xl ${inverted ? "bg-white text-brand-deep" : "bg-brand-strong text-white"}`}
      >
        <SparkleIcon className="size-5" />
      </span>
      <span className="truncate font-display text-lg font-bold leading-tight tracking-tight">
        <BusinessName />
      </span>
    </span>
  );
}
