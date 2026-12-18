import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { site } from "@/config/site";
import { localBusinessJsonLd, breadcrumbJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";
import { SectionLabel } from "@/components/brand/section";
import { Reveal } from "@/components/brand/reveal";
import { RichText } from "@/components/brand/rich-text";

export const Route = createFileRoute("/service-areas")({
  head: () => ({
    links: canonicalLinks("/service-areas"),
    meta: [
      ...ogUrlMeta("/service-areas"),
      { title: site.seo.areas.title },
      { name: "description", content: site.seo.areas.description },
      { property: "og:title", content: site.seo.areas.title },
      { property: "og:description", content: site.seo.areas.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Service Areas", path: "/service-areas" },
          ]),
        ),
      },
    ],
  }),
  component: ServiceAreasPage,
});

function ServiceAreasPage() {
  return (
    <PageShell>
      <PageHero
        label="Where We Work"
        title="Handyman Services in Escanaba & Michigan's Upper Peninsula"
        subtitle={site.serviceAreaDescription}
        image={site.heroImage}
        imageAlt={site.heroImageAlt}
        breadcrumb={[{ name: "Service Areas" }]}
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-10 max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Based in Escanaba, serving nearby communities
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              Robert Pearson is based in {site.city}, {site.state}, and takes on projects in
              surrounding Upper Peninsula communities. He works with homeowners and commercial
              customers, and the communities below are where he currently provides service.
            </p>
            <p className="mt-3 text-muted-foreground sm:text-lg">
              Availability depends on your project and location, so contact Robert to confirm before
              you plan around a date.
            </p>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {site.serviceAreas.map((a) => (
              <Reveal
                key={a.name}
                className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 shadow-sm"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent/12 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="font-semibold text-foreground">{a.name}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Services available across the area
            </h2>
            <p className="mt-4 text-muted-foreground sm:text-lg">
              <RichText text="Popular requests include [small remodels](/services/small-remodels-bathroom-remodeling), [carpentry and woodworking](/services/carpentry-woodworking), [custom furniture and cabinetry](/services/custom-furniture-cabinetry) and [general handyman and home repairs](/services/general-handyman-home-repairs). You can also ask about [painting](/services/painting) and [yard work and junk removal](/services/yard-work-junk-removal), or see [examples of Robert's work](/work)." />
            </p>
          </Reveal>

          <Reveal className="mt-12 rounded-2xl bg-secondary p-8 text-center lg:p-12">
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
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
