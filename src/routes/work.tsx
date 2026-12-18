import { createFileRoute, Link } from "@tanstack/react-router";
import { site } from "@/config/site";
import { localBusinessJsonLd, breadcrumbJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero, CtaBand } from "@/components/brand/page-shell";
import { RichText } from "@/components/brand/rich-text";
import { Reveal } from "@/components/brand/reveal";

export const Route = createFileRoute("/work")({
  head: () => ({
    links: canonicalLinks("/work"),
    meta: [
      ...ogUrlMeta("/work"),
      { title: site.seo.work.title },
      { name: "description", content: site.seo.work.description },
      { property: "og:title", content: site.seo.work.title },
      { property: "og:description", content: site.seo.work.description },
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
            { name: "Our Work", path: "/work" },
          ]),
        ),
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  if (!site.features.showOurWork || site.projects.length === 0) return null;
  return (
    <PageShell>
      <PageHero
        label="Our Work"
        title="Handyman & Woodworking Projects"
        subtitle={`A look at carpentry, custom furniture, cabinetry and outdoor woodworking from ${site.businessName}. Some projects are shown from more than one angle.`}
        image={site.heroImage}
        imageAlt={site.heroImageAlt}
        breadcrumb={[{ name: "Our Work" }]}
      />
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <Reveal className="mb-12 max-w-3xl">
            <p className="text-muted-foreground sm:text-lg">
              <RichText text="This gallery shows examples of Robert Pearson's hands-on work in [carpentry and woodworking](/services/carpentry-woodworking) and [custom furniture and cabinetry](/services/custom-furniture-cabinetry), including outdoor woodworking such as raised garden beds and planters." />
            </p>
            <p className="mt-3 text-muted-foreground sm:text-lg">
              Every project is different. The photos are examples of his craftsmanship, so contact
              Robert to talk about what you would like built, repaired or improved.
            </p>
          </Reveal>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {site.projects.map((p, i) => (
              <Reveal
                as="figure"
                key={i}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm"
              >
                <img
                  src={p.afterImage}
                  alt={p.alt}
                  loading="lazy"
                  style={{ objectPosition: p.position }}
                  className="aspect-[4/3] w-full object-cover"
                />
                {p.moreImages && p.moreImages.length > 0 && (
                  <div
                    className="grid gap-px border-t border-border bg-border"
                    style={{
                      gridTemplateColumns: `repeat(${p.moreImages.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {p.moreImages.map((m) => (
                      <img
                        key={m.src}
                        src={m.src}
                        alt={m.alt}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover"
                      />
                    ))}
                  </div>
                )}
                <figcaption className="p-5">
                  <h2 className="text-lg font-bold text-foreground">{p.title}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{p.caption}</p>
                  {p.serviceSlug && <ProjectServiceLink slug={p.serviceSlug} />}
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </PageShell>
  );
}

function ProjectServiceLink({ slug }: { slug: string }) {
  const service = site.services.find((s) => s.slug === slug);
  if (!service) return null;
  return (
    <Link
      to="/services/$slug"
      params={{ slug }}
      className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
    >
      Related: {service.name}
    </Link>
  );
}
