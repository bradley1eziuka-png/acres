import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { localBusinessJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";

export const Route = createFileRoute("/work")({
  head: () => ({
    links: canonicalLinks("/work"),
    meta: [
      ...ogUrlMeta("/work"),
      { title: `Our Work | Carpentry & Woodworking Projects | ${site.shortName}` },
      {
        name: "description",
        content: `Browse photos of carpentry, woodworking, cabinetry, and outdoor projects by ${site.businessName} in ${site.city}, ${site.state}.`,
      },
      {
        property: "og:title",
        content: `Our Work | Carpentry & Woodworking Projects | ${site.shortName}`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  component: WorkPage,
});

function WorkPage() {
  if (!site.features.showOurWork || site.projects.length === 0) return null;
  return (
    <PageShell>
      <PageHero
        label="Our Work"
        title="Project Gallery"
        subtitle={`A look at carpentry, woodworking, and outdoor projects from ${site.businessName}. Some projects are shown from more than one angle.`}
        image={site.heroImage}
        imageAlt={site.heroImageAlt}
        breadcrumb={[{ name: "Our Work" }]}
      />
      <section className="bg-background py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {site.projects.map((p, i) => (
              <figure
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
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
