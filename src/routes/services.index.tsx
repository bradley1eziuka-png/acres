import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { site } from "@/config/site";
import { localBusinessJsonLd, breadcrumbJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";
import { SectionLabel } from "@/components/brand/section";
import { Reveal } from "@/components/brand/reveal";
import { RichText } from "@/components/brand/rich-text";

export const Route = createFileRoute("/services/")({
  head: () => ({
    links: canonicalLinks("/services"),
    meta: [
      ...ogUrlMeta("/services"),
      { title: site.seo.services.title },
      { name: "description", content: site.seo.services.description },
      { property: "og:title", content: site.seo.services.title },
      { property: "og:description", content: site.seo.services.description },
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
            { name: "Services", path: "/services" },
          ]),
        ),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        label="What We Do"
        title="Handyman & Home Improvement Services in Escanaba, MI"
        subtitle={`From small remodels and custom woodworking to everyday repairs, ${site.businessName} serves residential and commercial customers in ${site.city} and surrounding Upper Peninsula communities.`}
        image={site.heroImage}
        imageAlt={site.heroImageAlt}
        breadcrumb={[{ name: "Services" }]}
      />

      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-12 max-w-3xl">
            <p className="text-muted-foreground sm:text-lg">
              <RichText text="Robert Pearson is a veteran-owned, insured handyman with 20 years of home repair experience. His focus is [small remodels](/services/small-remodels-bathroom-remodeling), [carpentry and woodworking](/services/carpentry-woodworking), and [custom furniture and cabinetry](/services/custom-furniture-cabinetry), along with [general home repairs](/services/general-handyman-home-repairs), [painting](/services/painting), and [yard work and junk removal](/services/yard-work-junk-removal)." />
            </p>
            <p className="mt-3 text-muted-foreground sm:text-lg">
              <RichText text="Choose a service below to learn more, or send one request that covers several projects. See examples of his work in [Our Work](/work) or check the [communities he serves](/service-areas). No job is too small." />
            </p>
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {site.services.map((s) => (
              <Reveal key={s.slug} className="h-full">
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.imageAlt}
                      loading="lazy"
                      style={{ objectPosition: s.imagePosition }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-xl font-bold text-foreground">{s.name}</h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {s.shortDescription}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16 rounded-2xl bg-secondary p-8 lg:p-10">
            <SectionLabel>How It Works</SectionLabel>
            <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
              Getting started is easy.
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {site.howItWorks.map((step) => (
                <Reveal key={step.step}>
                  <span className="text-sm font-bold text-accent">Step {step.step}</span>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.description}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal className="mt-10 flex flex-col items-start gap-4 rounded-xl border border-border bg-card p-7 sm:flex-row sm:items-center sm:justify-between lg:p-8">
            <div className="flex items-start gap-3">
              <Check className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Don't see your project listed?
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Tell us what you need help with and we'll let you know if it's a fit.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-md bg-accent px-6 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:brightness-95"
            >
              {site.primaryCTA}
            </Link>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
