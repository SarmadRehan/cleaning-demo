import type { StaticImageData } from "next/image";

import bathroom from "@/assets/images/bathroom.jpg";
import conferenceRoom from "@/assets/images/conference-room.jpg";
import deepClean from "@/assets/images/deep-clean.jpg";
import heroLivingRoom from "@/assets/images/hero-living-room.jpg";
import kitchen from "@/assets/images/kitchen.jpg";
import moveInOut from "@/assets/images/move-in-out.jpg";
import officeVacuum from "@/assets/images/office-vacuum.jpg";
import recurring from "@/assets/images/recurring.jpg";
import rentalTurnover from "@/assets/images/rental-turnover.jpg";
import standardClean from "@/assets/images/standard-clean.jpg";
import upholstery from "@/assets/images/upholstery.jpg";

/*
 * Sample copy for a generic US cleaning business. Nothing here describes a real company: every
 * claim (insured, guarantee, supplies included) is typical of the trade and is meant to be confirmed
 * with each prospect before the site goes live for them. No prices, ratings or testimonials.
 *
 * Photos: Unsplash, free under the Unsplash License (commercial use, no attribution required).
 * Each photo's page is listed in README.md.
 */

export const demoBy = "Sarmad Rehan";

export const hero = {
  photo: heroLivingRoom,
  alt: "A cleaner mopping the floor of a bright, modern living room",
};

export const trustPoints = [
  "Insured & bonded",
  "Background-checked cleaners",
  "Supplies & equipment included",
  "Re-clean if we miss a spot",
] as const;

export type Service = {
  id: string;
  name: string;
  summary: string;
  points: string[];
  photo: StaticImageData;
  alt: string;
};

export const homeServices: Service[] = [
  {
    id: "standard",
    name: "Standard Cleaning",
    summary: "The regular top-to-bottom refresh that keeps a lived-in home feeling put together.",
    points: ["Dusting and wipe-downs in every room", "Kitchen counters, sink and appliance fronts", "Bathrooms scrubbed, floors vacuumed and mopped"],
    photo: standardClean,
    alt: "A cleaner mopping a wooden floor in a bright room",
  },
  {
    id: "deep",
    name: "Deep Cleaning",
    summary: "For the first visit, spring cleaning or before guests: the corners a quick clean skips.",
    points: ["Baseboards, door frames and light switches", "Grout, tile and soap-scum buildup", "Behind and under furniture we can move"],
    photo: deepClean,
    alt: "A gloved hand wiping a white surface with a paper towel",
  },
  {
    id: "move",
    name: "Move-In / Move-Out",
    summary: "An empty home cleaned inside and out, so you get the deposit back or start fresh.",
    points: ["Inside cabinets, drawers and closets", "Inside the fridge and oven", "Ready for the walk-through or the movers"],
    photo: moveInOut,
    alt: "A cleaner carrying a caddy of supplies and a broom up a staircase",
  },
  {
    id: "recurring",
    name: "Recurring Plans",
    summary: "Weekly, every two weeks or monthly, ideally with the same cleaner each visit.",
    points: ["Set schedule, no rebooking", "Easy to skip or reschedule a visit", "A checklist tuned to your home"],
    photo: recurring,
    alt: "A cleaner with a broom in a white kitchen",
  },
  {
    id: "rental",
    name: "Airbnb & Rental Turnovers",
    summary: "Fast, consistent resets between guests, timed around check-out and check-in.",
    points: ["Linens changed and beds made", "Restock checklist for essentials", "Photos of the finished space on request"],
    photo: rentalTurnover,
    alt: "A tidy living room with a sofa, a round coffee table and framed prints",
  },
  {
    id: "addons",
    name: "Upholstery & Add-ons",
    summary: "Extras you can add to any visit, so one booking covers the whole list.",
    points: ["Upholstery and mattress vacuuming", "Interior windows and blinds", "Laundry, folding and inside appliances"],
    photo: upholstery,
    alt: "A cleaner vacuuming a gray upholstered ottoman",
  },
];

export const commercial = {
  photo: officeVacuum,
  alt: "A cleaner in yellow gloves vacuuming the carpet of a glass-walled office",
  secondPhoto: conferenceRoom,
  secondAlt: "A clean conference room with a round table and leather chairs",
  spaces: ["Offices & coworking spaces", "Retail stores & showrooms", "Clinics & waiting rooms", "Gyms & studios", "Post-construction cleanup"],
  promises: [
    { title: "After-hours schedules", body: "Evenings, early mornings or weekends, so work never stops for cleaning." },
    { title: "One point of contact", body: "A single person who knows your site and answers your messages." },
    { title: "Custom checklists", body: "Agreed at the walkthrough and followed on every visit." },
  ],
};

export const steps = [
  { title: "Tell us about your space", body: "Send a few details with the quote form, or call or text. It takes about a minute." },
  { title: "Get your quote and pick a time", body: "We confirm the price before we come, with no surprises on the day." },
  { title: "Come home to clean", body: "Your cleaner follows the checklist and we follow up to make sure it's right." },
];

/** Task lists per room for the "What's included" tabs. Each task says which visit types cover it. */
export type Coverage = { standard: boolean; deep: boolean; move: boolean };
export type Room = {
  id: string;
  label: string;
  photo: StaticImageData;
  alt: string;
  tasks: { task: string; covered: Coverage }[];
};

const all: Coverage = { standard: true, deep: true, move: true };
const deepAndMove: Coverage = { standard: false, deep: true, move: true };
const moveOnly: Coverage = { standard: false, deep: false, move: true };

export const rooms: Room[] = [
  {
    id: "kitchen",
    label: "Kitchen",
    photo: kitchen,
    alt: "A bright white kitchen with an island and bar stools",
    tasks: [
      { task: "Counters, backsplash and sink cleaned and shined", covered: all },
      { task: "Appliance fronts and stovetop wiped", covered: all },
      { task: "Microwave inside and out", covered: all },
      { task: "Floors vacuumed and mopped", covered: all },
      { task: "Cabinet fronts and handles detailed", covered: deepAndMove },
      { task: "Baseboards and light switches", covered: deepAndMove },
      { task: "Inside the fridge and oven", covered: moveOnly },
      { task: "Inside cabinets and drawers", covered: moveOnly },
    ],
  },
  {
    id: "bathrooms",
    label: "Bathrooms",
    photo: bathroom,
    alt: "A clean bathroom with marble walls, a wooden vanity and a large plant",
    tasks: [
      { task: "Toilet, tub and shower scrubbed and sanitized", covered: all },
      { task: "Mirrors and fixtures polished", covered: all },
      { task: "Counters and sink cleaned", covered: all },
      { task: "Floors cleaned, trash emptied", covered: all },
      { task: "Grout and soap-scum buildup", covered: deepAndMove },
      { task: "Baseboards, vents and door frames", covered: deepAndMove },
      { task: "Inside cabinets and drawers", covered: moveOnly },
    ],
  },
  {
    id: "living",
    label: "Living areas",
    photo: standardClean,
    alt: "A cleaner mopping a wooden floor in a bright room",
    tasks: [
      { task: "Dusting of reachable surfaces and decor", covered: all },
      { task: "Beds made (linens changed if left out)", covered: all },
      { task: "Floors vacuumed and mopped, rugs vacuumed", covered: all },
      { task: "Mirrors and glass surfaces", covered: all },
      { task: "Baseboards, door frames and light switches", covered: deepAndMove },
      { task: "Ceiling fans and vents dusted", covered: deepAndMove },
      { task: "Inside closets and empty drawers", covered: moveOnly },
    ],
  },
];

export const faqs = [
  {
    q: "Do I need to be home during the cleaning?",
    a: "No. Many clients give us a key, a door code or a lockbox. If you'd rather be there for the first visit, that's fine too.",
  },
  {
    q: "Do you bring your own supplies?",
    a: "Yes. We bring our own products, vacuum and equipment. If you prefer a specific product, such as fragrance-free or eco-friendly, just leave it out and let us know.",
  },
  {
    q: "Are your cleaners insured and background-checked?",
    a: "Yes. Every cleaner is background-checked, and we carry liability insurance and bonding for every job.",
  },
  {
    q: "What if I'm not happy with something?",
    a: "Tell us within 24 hours and we'll come back and re-clean that area at no charge.",
  },
  {
    q: "Is it okay if I have pets?",
    a: "Of course. Let us know about them when you book, so your cleaner knows who to expect and which doors to keep closed.",
  },
  {
    q: "How is the price worked out?",
    a: "It depends on the size of the home, the type of clean and how often you'd like us to come. Send the quote form or call, and you'll get a firm price before your first visit.",
  },
  {
    q: "Can I reschedule or cancel?",
    a: "Yes. Just give us 24 hours' notice and we'll move or cancel the visit.",
  },
  {
    q: "Do you clean offices and commercial spaces?",
    a: "Yes. We clean offices, shops, clinics and more, including after hours. Choose Office on the quote form and we'll set up a free walkthrough.",
  },
];

/** Quote form options. */
export const quoteOptions = {
  homeServices: ["Standard cleaning", "Deep cleaning", "Move-in / move-out", "Airbnb / rental turnover"],
  bedrooms: ["Studio", "1 bedroom", "2 bedrooms", "3 bedrooms", "4 bedrooms", "5+ bedrooms"],
  bathrooms: ["1 bathroom", "1.5 bathrooms", "2 bathrooms", "2.5 bathrooms", "3 bathrooms", "4+ bathrooms"],
  frequency: ["One time", "Weekly", "Every 2 weeks", "Monthly"],
  addOns: ["Inside fridge", "Inside oven", "Interior windows", "Inside cabinets", "Laundry & folding", "Upholstery"],
  businessTypes: ["Office", "Retail store", "Clinic / medical office", "Gym / studio", "Post-construction", "Other"],
  officeSize: ["Under 2,000 sq ft", "2,000–5,000 sq ft", "5,000–10,000 sq ft", "Over 10,000 sq ft"],
  officeFrequency: ["Nightly", "2–3 times a week", "Weekly", "One time"],
};
