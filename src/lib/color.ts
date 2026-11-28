/**
 * Derives the page's brand tokens from one accent color, so a prospect's own color (from `?color=`)
 * can drop in without breaking contrast. The raw color is kept for decoration; text and buttons use
 * `strong`, a darker shade guaranteed to reach WCAG AA (4.5:1) against white and the tinted panels.
 */

export const DEFAULT_BRAND = "0f8b8d";

export type BrandTokens = {
  /** The color as given, for icons, rings and decoration. */
  brand: string;
  /** Darkened until white text on it, and it as text on white or `soft`, both pass 4.5:1. */
  strong: string;
  /** A darker `strong` for hover states. */
  stronger: string;
  /** Very light tint for panel backgrounds. */
  soft: string;
  /** Light tint for borders and chips. */
  tint: string;
  /** Near-black shade for dark sections. */
  deep: string;
};

type Rgb = [number, number, number];

const INK: Rgb = [12, 31, 46]; // #0c1f2e, the page's body text color
const WHITE: Rgb = [255, 255, 255];

export function hexToRgb(hex: string): Rgb {
  const value = Number.parseInt(hex.replace(/^#/, ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

export function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((c) => Math.round(c).toString(16).padStart(2, "0")).join("")}`;
}

/** Linear mix: weight 0 → a, weight 1 → b. */
function mix(a: Rgb, b: Rgb, weight: number): Rgb {
  return [0, 1, 2].map((i) => a[i] + (b[i] - a[i]) * weight) as Rgb;
}

export function relativeLuminance([r, g, b]: Rgb): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [relativeLuminance(a), relativeLuminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function brandTokens(hex: string = DEFAULT_BRAND): BrandTokens {
  const base = hexToRgb(hex);
  const soft = mix(base, WHITE, 0.9);
  const tint = mix(base, WHITE, 0.75);

  // Darken toward the ink color (not pure black) so the shade keeps the brand's hue.
  let strong = base;
  for (let step = 1; step <= 40; step++) {
    if (contrastRatio(strong, WHITE) >= 4.6 && contrastRatio(strong, soft) >= 4.5) break;
    strong = mix(base, INK, step * 0.025);
  }

  return {
    brand: rgbToHex(base),
    strong: rgbToHex(strong),
    stronger: rgbToHex(mix(strong, INK, 0.25)),
    soft: rgbToHex(soft),
    tint: rgbToHex(tint),
    deep: rgbToHex(mix(base, INK, 0.82)),
  };
}

/** Near-white colors make invisible tints and a gray "brand"; fall back to the default for them. */
export function usableBrand(hex: string | null): string {
  if (!hex) return DEFAULT_BRAND;
  return relativeLuminance(hexToRgb(hex)) > 0.85 ? DEFAULT_BRAND : hex;
}

/** CSS custom properties matching the `@theme` names in globals.css. */
export function brandCssVariables(tokens: BrandTokens): Record<string, string> {
  return {
    "--color-brand": tokens.brand,
    "--color-brand-strong": tokens.strong,
    "--color-brand-stronger": tokens.stronger,
    "--color-brand-soft": tokens.soft,
    "--color-brand-tint": tokens.tint,
    "--color-brand-deep": tokens.deep,
  };
}
