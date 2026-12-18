import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { site } from "@/config/site";
import { localBusinessJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";
import { SectionLabel } from "@/components/brand/section";

const aboutTitle = `About Us | Veteran-Owned Handyman in ${site.city}, ${site.state} | ${site.shortName}`;
const aboutDescription = `Meet Robert Pearson, veteran owner of ${site.businessName} in ${site.city}, ${site.state}. 20 years of home repair experience, quality craftsmanship, and workmanship he stands behind.`;

export const Route = createFileRoute("/about")({
  head: () => ({
    links: canonicalLinks("/about"),
    meta: [
      ...ogUrlMeta("/about"),
      { title: aboutTitle },
      { name: "description", content: aboutDescription },
      { property: "og:title", content: aboutTitle },
      { property: "og:description", content: aboutDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        label={site.about.label}
        title={site.about.heading}
        subtitle={site.about.pageSubtitle}
        image={site.ctaImage}
        imageAlt={site.ctaImageAlt}
        breadcrumb={[{ name: "About Us" }]}
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={site.aboutImage}
                alt={site.aboutImageAlt}
                width={680}
                height={510}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div>
              <SectionLabel>{site.ownerName}</SectionLabel>
              <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
                {site.about.pageHeading}
              </h2>
              {site.about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`${i === 0 ? "mt-5" : "mt-4"} text-muted-foreground sm:text-lg`}
                >
                  {p}
                </p>
              ))}
              <p className="mt-4 text-lg font-bold text-foreground">{site.about.closing}</p>
              <ul className="mt-6 space-y-3">
                {site.about.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-foreground">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-7 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:brightness-95"
                >
                  {site.primaryCTA}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 text-white lg:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <SectionLabel className="justify-center">Why Choose Us</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Why homeowners and businesses choose {site.shortName}.
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {site.whyChooseUs.map((b) => (
              <div key={b.label} className="text-left">
                <h3 className="text-lg font-bold text-white">{b.label}</h3>
                <p className="mt-2 text-sm text-white/65">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
