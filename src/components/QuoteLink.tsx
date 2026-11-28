"use client";

export type QuoteType = "home" | "office";
export const QUOTE_TYPE_EVENT = "quote:type";

type QuoteLinkProps = {
  className?: string;
  /** Preselects Home or Office on the form before scrolling to it. */
  type?: QuoteType;
  /** Preselects a home service by its option label. */
  service?: string;
  children: React.ReactNode;
  onClick?: () => void;
};

/** A plain #quote link (works without JS) that also preselects the form's type and service. */
export function QuoteLink({ className, type, service, children, onClick }: QuoteLinkProps) {
  return (
    <a
      href="#quote"
      className={className}
      onClick={() => {
        if (type || service) window.dispatchEvent(new CustomEvent(QUOTE_TYPE_EVENT, { detail: { type, service } }));
        onClick?.();
      }}
    >
      {children}
    </a>
  );
}
