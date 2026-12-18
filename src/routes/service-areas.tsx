import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { localBusinessJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";
import { SectionLabel } from "@/components/brand/section";

export const Route = createFileRoute("/service-areas")({
  head: () => ({
    links: canonicalLinks("/service-areas"),
    meta: [
      ...ogUrlMeta("/service-areas"),
      { title: `${site.city} & Upper Peninsula Service Areas | ${site.shortName}` },
      {
        name: "description",
        content: `${site.businessName} is based in ${site.city}, ${site.state} and serves Gladstone, Rapid River, Manistique, Iron Mountain, Kingsford, and Marquette. Contact Robert to confirm availability.`,
      },
      {
        property: "og:title",
        content: `${site.city} & Upper Peninsula Service Areas | ${site.shortName}`,
      },
      {
        property: "og:description",
        content: `Handyman services in ${site.city}, ${site.state} and surrounding Upper Peninsula communities.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <PageShell>
      <PageHero
        label="Where We Work"
        title={site.serviceAreaHeading}
        subtitle={site.serviceAreaDescription}
        image={site.heroImage}
        imageAlt={site.heroImageAlt}
        breadcrumb={[{ name: "Service Areas" }]}
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.serviceAreas.map((a) => (
              <div
                key={a.name}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/12 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="font-semibold text-foreground">{a.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-secondary p-8 text-center lg:p-12">
            <SectionLabel className="justify-center">Not sure?</SectionLabel>
            <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
              Unsure whether you're in our service area?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Just reach out — Robert will confirm availability in your area and discuss your
              project.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                to="/contact"
                className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-7 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:brightness-95"
              >
                {site.primaryCTA}
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
