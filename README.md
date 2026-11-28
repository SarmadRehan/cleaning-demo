# Cleaning Demo: Generic Sample Website for US Cleaning Businesses

A sample website for a US house and office cleaning company, built to pitch to cleaning businesses
across the US. Unlike the other demos in this repository, it is **not** about one real business:
one deployed site is personalised per prospect through the link. Banners at the top and bottom say
it's a demo by Sarmad Rehan and not a live site. It is unlisted (`noindex`).

Live demo: https://sarmadrehan.github.io/cleaning-demo/

## Personalising the link

Add any of these settings to the link. Anything missing falls back to the sample.

| Setting | Example | Without it |
| --- | --- | --- |
| `name` | `name=Sparkle+%26+Shine+Cleaning` | "Cleaning Service USA" |
| `city` | `city=Austin` | "your area", and a drawn map instead of Google Maps |
| `state` | `state=TX` (two-letter code) | city shown alone |
| `phone` | `phone=512-555-0100` (any US format) | (555) 555-0123, a reserved fictional number |
| `email` | `email=hello@sparkleshine.com` | email buttons hidden |
| `color` | `color=6d28d9` (hex, `#` optional) | teal `#0f8b8d` |
| `areas` | `areas=Round+Rock,Cedar+Park` (up to 10) | no area chips |

Example:

```
https://sarmadrehan.github.io/cleaning-demo/?name=Sparkle+%26+Shine+Cleaning&city=Austin&state=TX&phone=5125550100&color=6d28d9&areas=Round+Rock,Cedar+Park
```

- Encode `&` in a name as `%26` and spaces as `+`.
- **Color:** use the prospect's logo color. Buttons and colored text use a darker shade that is
  worked out to keep WCAG AA contrast (`src/lib/color.ts`), so any color stays readable. Near-white
  colors fall back to teal.
- Values are validated and capped (`src/lib/prospect.ts`): bad phone numbers, emails, colors and
  state codes are ignored. Everything is rendered as plain text.
- **Link previews** (iMessage, WhatsApp, Instagram DMs) show the generic title, because the site is
  static and previews don't run JavaScript. The browser tab shows the prospect's name.

## Main features

- **Personalised everywhere:** header wordmark, banner, tab title, hero, service area, quote panel,
  contact block, footer, and the accent color across the page.
- **Home services:** six cards (standard, deep, move-in/out, recurring, Airbnb turnovers,
  upholstery and add-ons). Each "Get a quote" preselects that service in the form.
- **Office & commercial:** a dark section with space types and three promises. "Book a free
  walkthrough" switches the form to "My business".
- **What's included:** room tabs (Kitchen, Bathrooms, Living areas) with a task table showing which
  visit type covers each task (Standard, Deep, Move-out). Accessible tabs: arrow keys, Home, End.
- **Quote form that sends nothing:** home or business, type of clean, bedrooms and bathrooms, how
  often, add-ons, ZIP, date, name, phone and notes, with a live "Your request" summary. The form has
  no action and makes no request: submitting opens a "Nothing was sent" panel listing what the
  business would receive, with Call, Text and Email (`src/components/QuoteForm.tsx`).
- **Service area:** a Google Maps embed of the city (a city search, so no business card appears) and
  the area chips.
- **FAQ:** eight common questions in native `<details>` accordions.
- **Mobile action bar:** Call, Free quote, Text.

## Sample copy to confirm before going live

The site is sample copy for a typical US cleaning business. Before turning it into a client's
real site, confirm or remove these claims with that client:

- "Insured & bonded" and "Background-checked cleaners" (hero, FAQ)
- "Supplies & equipment included" (hero, FAQ)
- The 24-hour re-clean guarantee (hero, FAQ)
- 24 hours' notice to reschedule (FAQ)
- The task coverage in "What's included" (`src/data/site.ts`, `rooms`)

There are no prices, ratings, reviews or testimonials. Fake reviews would be fabricated, and prices
differ by company.

## Photos

All from Unsplash, free under the [Unsplash License](https://unsplash.com/license) (commercial use,
no attribution required). Each was checked as "Free" on its own page (not Unsplash+) on 2026-11-29.

| File | Unsplash page |
| --- | --- |
| `hero-living-room.jpg` | https://unsplash.com/photos/a-woman-mops-a-bright-modern-living-room-floor-2NcTLdFHpH8 |
| `standard-clean.jpg` | https://unsplash.com/photos/woman-with-headphones-mopping-a-wooden-floor-YWS51jdrfdA |
| `deep-clean.jpg` | https://unsplash.com/photos/person-wiping-surface-with-paper-towel-SnKfmC1I9fU |
| `move-in-out.jpg` | https://unsplash.com/photos/woman-cleaning-stairs-in-home-FhsFUo-Wfc0 |
| `recurring.jpg` | https://unsplash.com/photos/a-woman-standing-in-a-kitchen-holding-a-broom-MwxsRSG1A2s |
| `rental-turnover.jpg` | https://unsplash.com/photos/a-living-room-filled-with-furniture-and-a-large-window-OtXADkUh3-I (cropped square) |
| `upholstery.jpg` | https://unsplash.com/photos/a-woman-in-a-green-shirt-and-black-gloves-vacuuming-a-gray-ottoman-5TXz228u4eo |
| `office-vacuum.jpg` | https://unsplash.com/photos/a-man-in-yellow-gloves-vacuums-a-carpeted-office-floor-CVcIMnH_7so |
| `conference-room.jpg` | https://unsplash.com/photos/brown-wooden-9-piece-office-table-and-chairs-1RT4txDDAbM |
| `kitchen.jpg` | https://unsplash.com/photos/modern-white-kitchen-with-island-and-bar-stools-zAvzWN6CE5w |
| `bathroom.jpg` | https://unsplash.com/photos/modern-bathroom-with-marble-accents-and-a-large-plant-Fuguvv3goCA |

## Stack

- Next.js 15 (App Router) with static export (`output: "export"`)
- TypeScript (strict) and Tailwind CSS v4
- Fonts via `next/font`: Bricolage Grotesque (headings) and Figtree (body)
- Hosted on GitHub Pages from the `gh-pages` branch

## How personalisation works

- The page is prerendered with the sample details. `ProspectProvider` reads the query string with
  `useSyncExternalStore` (sample values on the server, parsed values on the client, so there's no
  hydration mismatch). It sets the brand CSS variables on `<html>` and renders the `<title>`.
- An inline script in `<head>` hides the page only when the link carries settings, until they are
  applied (2.5s fallback). That way a prospect never sees "Cleaning Service USA" flash before their own
  name. The script is a fixed string; nothing from the URL is ever inserted into HTML.

## Project layout

```
src/
  app/            layout (fonts, metadata, pending script), page, global styles and @theme tokens, icon
  assets/images/  Unsplash photos, imported statically
  components/     one component per page section, plus ProspectProvider, QuoteLink, Wordmark, icons
  data/           site.ts: copy, services, rooms checklist, FAQ, quote form options, photos
  lib/            prospect.ts (link settings), color.ts (accent shades and contrast)
tests/            lib.test.ts: link parsing, hostile input, color contrast
```

## Commands

```bash
npm install
npm run dev      # http://localhost:3000/?name=Test+Co&city=Austin
npm test         # unit tests for link parsing and colors (esbuild + node:test)
npm run lint
npm run build    # static export in out/
npm run deploy   # build with the /cleaning-demo base path and push out/ to gh-pages
```
