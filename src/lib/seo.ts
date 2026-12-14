import { site } from "@/config/site";

// No production domain exists yet: absolute URLs are only emitted once site.url is set.
const base = () => site.url.replace(/\/$/, "");
const abs = (path: string) => (site.url ? `${base()}${path}` : undefined);

const areaServed = () => site.serviceAreas.map((a) => ({ "@type": "City", name: a.name }));

const providerRef = () => ({
  "@type": "HomeAndConstructionBusiness",
  name: site.businessName,
  telephone: site.phoneE164,
});

// Builds LocalBusiness JSON-LD from the centralized config.
// Deliberately omits: street address, geo pin, ratings/reviews, licenses, credentials.
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.businessName,
    description: site.description,
    telephone: site.phoneE164,
    email: site.email,
    ...(site.url
      ? { url: base(), logo: abs(site.logoFull), image: abs("/images/brand/og-image.png") }
      : {}),
    founder: { "@type": "Person", name: site.ownerName },
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.state,
      addressCountry: "US",
    },
    areaServed: areaServed(),
    knowsAbout: site.services.map((s) => s.name),
    openingHoursSpecification: site.hours
      .filter((h) => h.days && h.opens && h.closes)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
  };
}

export function serviceJsonLd(opts: { name: string; description: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    provider: providerRef(),
    areaServed: areaServed(),
    ...(site.url ? { url: abs(`/services/${opts.slug}`) } : {}),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      ...(site.url ? { item: abs(it.path) } : {}),
    })),
  };
}
