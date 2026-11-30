/**
 * Link settings: one deployed site, personalised per prospect through the query string, e.g.
 *   /cleaning-demo/?name=Sparkle+Co&city=Austin&state=TX&phone=5125550100&color=0e7c86
 *
 * Everything here is untrusted input from a URL. Values are trimmed, length-capped and validated,
 * and React renders them as text only; nothing is ever injected as HTML.
 */

export type Prospect = {
  /** Business name, or the sample name when none is given. */
  name: string;
  /** True when the link carried a real business name. */
  named: boolean;
  city: string | null;
  /** Two-letter US state code, upper case. */
  state: string | null;
  /** Display form, e.g. "(512) 555-0100". */
  phone: string;
  /** Dialable form, e.g. "+15125550100". */
  phoneHref: string;
  email: string | null;
  /** Six-digit hex without "#", lower case, or null for the default palette. */
  color: string | null;
  /** Neighborhoods or nearby towns for the service-area chips. */
  areas: string[];
};

export const SAMPLE_NAME = "Your Cleaning Co.";
// 555-0100 to 555-0199 are reserved for fictional use, so the sample number reaches no one.
const SAMPLE_PHONE_DIGITS = "5555550123";

export const DEFAULT_PROSPECT: Prospect = {
  name: SAMPLE_NAME,
  named: false,
  city: null,
  state: null,
  phone: formatPhone(SAMPLE_PHONE_DIGITS),
  phoneHref: `+1${SAMPLE_PHONE_DIGITS}`,
  email: null,
  color: null,
  areas: [],
};

const US_STATES = new Set(
  (
    "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM " +
    "NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR"
  ).split(" "),
);

/** Collapses whitespace, drops control characters and caps the length. Empty → null. */
export function cleanText(value: string | null, maxLength: number): string | null {
  if (value == null) return null;
  const cleaned = value
    // Control characters (incl. newlines and bidi overrides) have no place in a name or city.
    .replace(/[\u0000-\u001f\u007f-\u009f\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return null;
  return cleaned.length > maxLength ? `${cleaned.slice(0, maxLength - 1).trimEnd()}…` : cleaned;
}

/** Accepts any US formatting ("512-555-0100", "+1 (512) 555 0100"); returns 10 digits or null. */
export function parsePhoneDigits(value: string | null): string | null {
  if (!value) return null;
  let digits = value.replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("1")) digits = digits.slice(1);
  // NANP: area code and exchange can't start with 0 or 1.
  return /^[2-9]\d{2}[2-9]\d{6}$/.test(digits) ? digits : null;
}

/**
 * `pattern` for the quote form's phone field. Browsers compile it with the regex `v` flag, where
 * parentheses inside [...] must be escaped; they silently ignore a pattern that doesn't compile.
 */
export const PHONE_INPUT_PATTERN = String.raw`[0-9+\(\)\-. ]{10,20}`;

export function formatPhone(digits: string): string {
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export function parseEmail(value: string | null): string | null {
  const email = cleanText(value, 80);
  if (!email) return null;
  return /^[^\s@<>()"',;:]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(email) ? email.toLowerCase() : null;
}

/** "0e7c86", "#0E7C86" or "0e7" → "0e7c86"; anything else → null. */
export function parseHexColor(value: string | null): string | null {
  if (!value) return null;
  const hex = value.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{6}$/.test(hex)) return hex;
  if (/^[0-9a-f]{3}$/.test(hex)) return hex.replace(/./g, (c) => c + c);
  return null;
}

export function parseState(value: string | null): string | null {
  const state = value?.trim().toUpperCase() ?? "";
  return US_STATES.has(state) ? state : null;
}

export function parseAreas(value: string | null): string[] {
  if (!value) return [];
  const seen = new Set<string>();
  const areas: string[] = [];
  for (const part of value.split(",")) {
    const area = cleanText(part, 32);
    if (area && !seen.has(area.toLowerCase())) {
      seen.add(area.toLowerCase());
      areas.push(area);
    }
    if (areas.length === 10) break;
  }
  return areas;
}

export function parseProspect(search: string): Prospect {
  const params = new URLSearchParams(search);
  const name = cleanText(params.get("name"), 48);
  const phoneDigits = parsePhoneDigits(params.get("phone"));

  return {
    name: name ?? SAMPLE_NAME,
    named: name != null,
    city: cleanText(params.get("city"), 40),
    state: parseState(params.get("state")),
    phone: formatPhone(phoneDigits ?? SAMPLE_PHONE_DIGITS),
    phoneHref: `+1${phoneDigits ?? SAMPLE_PHONE_DIGITS}`,
    email: parseEmail(params.get("email")),
    color: parseHexColor(params.get("color")),
    areas: parseAreas(params.get("areas")),
  };
}

/** "Austin, TX", "Austin", or null. */
export function placeLabel(prospect: Pick<Prospect, "city" | "state">): string | null {
  if (!prospect.city) return null;
  return prospect.state ? `${prospect.city}, ${prospect.state}` : prospect.city;
}

/** Keys the page reads; the inline head script hides the page briefly only when one is present. */
export const PROSPECT_KEYS = ["name", "city", "state", "phone", "email", "color", "areas"] as const;
