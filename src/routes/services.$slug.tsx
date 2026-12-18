import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Phone, ArrowLeft } from "lucide-react";
import { site } from "@/config/site";
import { serviceJsonLd, faqJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell } from "@/components/brand/page-shell";
import { FaqAccordion } from "@/components/brand/faq-accordion";
import { SectionLabel } from "@/components/brand/section";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    if (!site.services.some((s) => s.slug === params.slug)) throw notFound();
  },
  head: ({ params }) => {
    const service = site.services.find((s) => s.slug === params.slug);
    const name = service?.name ?? "Service";
    const description = service?.metaDescription ?? site.description;
    const slug = service?.slug ?? params.slug;
    return {
      links: canonicalLinks(`/services/${slug}`),
      meta: [
        ...ogUrlMeta(`/services/${slug}`),
        { title: `${name} | ${site.shortName}` },
        { name: "description", content: description },
        { property: "og:title", content: `${name} | ${site.shortName}` },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            serviceJsonLd({ name, description: service?.description ?? description, slug }),
          ),
        },
        { type: "application/ld+json", children: JSON.stringify(faqJsonLd(service?.faqs ?? [])) },
      ],
    };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const service = site.services.find((s) => s.slug === slug);
  if (!service) return null;

  const related = site.services.filter((s) => s.slug !== service.slug).slice(0, 4);

  return (
    <PageShell>
      <section className="relative flex min-h-[52vh] items-end overflow-hidden bg-primary pt-28 pb-16 lg:pt-32">
        {/* Client photos are too small for full-bleed backgrounds, so the hero uses the generic template image. */}
        <img
          src={site.ctaImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/65 bg-gradient-to-t from-primary/90 via-primary/70 to-primary/50" />
        <div className="relative mx-auto w-full max-w-[1280px] px-5 lg:px-8">
          <nav className="mb-5 flex items-center gap-1.5 text-sm text-white/55">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <ArrowRight className="h-3.5 w-3.5" />
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <ArrowRight className="h-3.5 w-3.5" />
            <span className="text-white/80">{service.name}</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
            What We Do
          </span>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            {service.name}
          </h1>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: service.imagePosition }}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              {service.supportingImage && (
                <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                  <img
                    src={service.supportingImage.src}
                    alt={service.supportingImage.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <figcaption className="p-5">
                    <h3 className="text-base font-bold text-foreground">
                      {service.supportingImage.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {service.supportingImage.text}
                    </p>
                  </figcaption>
                </figure>
              )}
            </div>
            <div>
              <SectionLabel>{site.businessName}</SectionLabel>
              <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                {service.name} in {site.city} & the Upper Peninsula
              </h2>
              <p className="mt-4 text-muted-foreground sm:text-lg">{service.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-7 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:brightness-95"
                >
                  {site.primaryCTA}
                </Link>
                <a
                  href={site.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-secondary"
                >
                  <Phone className="h-4 w-4" /> {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <SectionLabel>Common Projects</SectionLabel>
              <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                What we can help with.
              </h2>
              <ul className="mt-6 space-y-3">
                {service.commonProjects.map((p) => (
                  <li key={p} className="flex items-center gap-3 text-foreground">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <SectionLabel>Why Choose Us</SectionLabel>
              <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                The benefits of working with us.
              </h2>
              <ul className="mt-6 space-y-3">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-foreground">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                      <Check className="h-3 w-3" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            {service.name} — frequently asked questions.
          </h2>
          <div className="mt-8">
            <FaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Related Services</h2>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
            >
              <ArrowLeft className="h-4 w-4" /> All services
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((s) => (
              <Link
                key={s.slug}
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md"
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
                <div className="p-4">
                  <h3 className="text-sm font-bold text-foreground">{s.name}</h3>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    Learn More <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
