import { Commercial } from "@/components/Commercial";
import { Contact } from "@/components/Contact";
import { DemoBanner } from "@/components/DemoBanner";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { MobileActionBar } from "@/components/MobileActionBar";
import { ProspectProvider } from "@/components/ProspectProvider";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceArea } from "@/components/ServiceArea";
import { Services } from "@/components/Services";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WhatsIncluded } from "@/components/WhatsIncluded";

export default function Home() {
  return (
    <ProspectProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-brand-strong focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <DemoBanner />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Services />
        <HowItWorks />
        <Commercial />
        <WhatsIncluded />
        <QuoteForm />
        <ServiceArea />
        <Faq />
        <Contact />
      </main>
      <SiteFooter />
      <MobileActionBar />
    </ProspectProvider>
  );
}
