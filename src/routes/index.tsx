import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { localBusinessJsonLd, faqJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { Navbar } from "@/components/brand/navbar";
import { Footer } from "@/components/brand/footer";
import { MobileActionBar } from "@/components/brand/mobile-action-bar";
import {
  Hero,
  BenefitsStrip,
  ServicesSection,
  AboutSection,
  HowItWorksSection,
  WhyChooseUs,
  ReviewsSection,
  ServiceAreasSection,
  FaqSection,
  FinalCtaSection,
} from "@/components/brand/home-sections";

export const Route = createFileRoute("/")({
  head: () => ({
    links: canonicalLinks("/"),
    meta: [
      ...ogUrlMeta("/"),
      { title: site.homeTitle },
      { name: "description", content: site.homeDescription },
      { property: "og:title", content: site.homeTitle },
      { property: "og:description", content: site.homeDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) },
      { type: "application/ld+json", children: JSON.stringify(faqJsonLd(site.faqs)) },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BenefitsStrip />
        <ServicesSection />
        <AboutSection />
        <HowItWorksSection />
        <WhyChooseUs />
        <ReviewsSection />
        <ServiceAreasSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
