// Run with `npm test`: bundles this file with esbuild and runs it on Node's built-in test runner.
import assert from "node:assert/strict";
import { test } from "node:test";

import { brandTokens, contrastRatio, DEFAULT_BRAND, hexToRgb, usableBrand } from "../src/lib/color";
import { DEFAULT_PROSPECT, parseProspect, PHONE_INPUT_PATTERN, placeLabel } from "../src/lib/prospect";

test("no settings gives the sample prospect", () => {
  assert.deepEqual(parseProspect(""), DEFAULT_PROSPECT);
  assert.equal(DEFAULT_PROSPECT.phone, "(555) 555-0123");
});

test("full link is parsed and normalised", () => {
  const p = parseProspect("?name=Sparkle+%26+Shine&city=Austin&state=tx&phone=512-555-0100&email=Hi@Sparkle.com&color=%230E7C86&areas=Round+Rock,+Cedar+Park,round+rock");
  assert.equal(p.name, "Sparkle & Shine");
  assert.equal(p.named, true);
  assert.equal(placeLabel(p), "Austin, TX");
  assert.equal(p.phone, "(512) 555-0100");
  assert.equal(p.phoneHref, "+15125550100");
  assert.equal(p.email, "hi@sparkle.com");
  assert.equal(p.color, "0e7c86");
  assert.deepEqual(p.areas, ["Round Rock", "Cedar Park"]);
});

test("hostile or malformed values are dropped or neutralised", () => {
  const p = parseProspect(
    "?name=%3Cscript%3Ealert(1)%3C/script%3E%0A%0Atest&phone=123&email=a@b&color=red&state=ZZ&city=%20%20",
  );
  // Kept as plain text (React escapes it); control characters collapse to spaces.
  assert.equal(p.name, "<script>alert(1)</script> test");
  assert.equal(p.phone, DEFAULT_PROSPECT.phone);
  assert.equal(p.email, null);
  assert.equal(p.color, null);
  assert.equal(p.state, null);
  assert.equal(p.city, null);
  assert.equal(placeLabel(p), null);
});

test("long values are capped", () => {
  const p = parseProspect(`?name=${"A".repeat(200)}&areas=${Array.from({ length: 20 }, (_, i) => `Town${i}`).join(",")}`);
  assert.equal(p.name.length, 48);
  assert.ok(p.name.endsWith("…"));
  assert.equal(p.areas.length, 10);
});

test("phone accepts US formats with a leading 1, rejects invalid NANP numbers", () => {
  assert.equal(parseProspect("?phone=%2B1%20(713)%20555-0199").phone, "(713) 555-0199");
  assert.equal(parseProspect("?phone=0135550100").phone, DEFAULT_PROSPECT.phone);
});

test("3-digit colors expand; near-white colors fall back to the default", () => {
  assert.equal(parseProspect("?color=0af").color, "00aaff");
  assert.equal(usableBrand("ffffff"), DEFAULT_BRAND);
  assert.equal(usableBrand(null), DEFAULT_BRAND);
  assert.equal(usableBrand("e11d48"), "e11d48");
});

test("derived button and text colors reach WCAG AA for any accent", () => {
  for (const hex of ["0f8b8d", "ffd60a", "f97316", "22c55e", "38bdf8", "e11d48", "7c3aed", "000000", "a3e635"]) {
    const t = brandTokens(usableBrand(hex));
    const strong = hexToRgb(t.strong);
    assert.ok(contrastRatio(strong, [255, 255, 255]) >= 4.5, `${hex}: white on strong`);
    assert.ok(contrastRatio(strong, hexToRgb(t.soft)) >= 4.5, `${hex}: strong on soft`);
    assert.ok(contrastRatio(hexToRgb(t.deep), [255, 255, 255]) >= 7, `${hex}: white on deep`);
  }
});

test("globals.css defaults match brandTokens(DEFAULT_BRAND)", () => {
  assert.deepEqual(brandTokens(DEFAULT_BRAND), {
    brand: "#0f8b8d",
    strong: "#0e787c",
    stronger: "#0e6269",
    soft: "#e7f3f4",
    tint: "#c3e2e3",
    deep: "#0d323f",
  });
});

test("the phone field's pattern compiles as browsers compile it, and rejects non-numbers", () => {
  const pattern = new RegExp(`^(?:${PHONE_INPUT_PATTERN})$`, "v");
  for (const valid of ["(555) 555-0142", "555-555-0142", "+1 555.555.0142", "5555550142"]) {
    assert.ok(pattern.test(valid), valid);
  }
  for (const invalid of ["abc", "not a phone", "123", "555-555-0142 ext 9"]) {
    assert.ok(!pattern.test(invalid), invalid);
  }
});
