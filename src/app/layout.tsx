import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";

import { PROSPECT_KEYS } from "@/lib/prospect";

import "./globals.css";

// Friendly, slightly characterful headings; a clear, warm sans for body text and forms.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

const title = "Sample Cleaning Company Website | House & Office Cleaning";
const description =
  "A sample website for a US house and office cleaning business: services, what's included, a quote request form and FAQ. A demo by Sarmad Rehan.";

// No `title` here: ProspectProvider renders <title> so it can show the prospect's name.
export const metadata: Metadata = {
  description,
  // Sample site sent to prospects one by one: keep it out of search results.
  robots: { index: false, follow: false },
  openGraph: { title, description, type: "website", locale: "en_US" },
};

export const viewport: Viewport = {
  themeColor: "#0d323f",
};

// Runs before first paint. A static string built from constants (no URL text is ever inserted):
// when the link carries settings, hide the page until ProspectProvider has applied them, with a
// 2.5s fallback so a script failure can't leave the page blank.
const pendingScript = `(function(){try{if(/[?&](${PROSPECT_KEYS.join("|")})=/.test(location.search)){var r=document.documentElement;r.classList.add("p-pending");setTimeout(function(){r.classList.remove("p-pending")},2500)}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: pendingScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
