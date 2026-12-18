import { createFileRoute } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { site } from "@/config/site";
import { localBusinessJsonLd, canonicalLinks, ogUrlMeta } from "@/lib/seo";
import { PageShell, PageHero } from "@/components/brand/page-shell";
import { EstimateForm } from "@/components/brand/estimate-form";
import { SectionLabel } from "@/components/brand/section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    links: canonicalLinks("/contact"),
    meta: [
      ...ogUrlMeta("/contact"),
      { title: `Request an Estimate in ${site.city}, ${site.state} | ${site.shortName}` },
      {
        name: "description",
        content: `Request an estimate from ${site.businessName} in ${site.city}, ${site.state}. Call ${site.phone} or send your project details and Robert will get in touch.`,
      },
      {
        property: "og:title",
        content: `Request an Estimate in ${site.city}, ${site.state} | ${site.shortName}`,
      },
      {
        property: "og:description",
        content: `Request an estimate from ${site.businessName} in ${site.city}, ${site.state}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: site.url ? "summary_large_image" : "summary" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusinessJsonLd()) }],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        label="Get in touch"
        title="Request an Estimate."
        subtitle={`Tell us what you need help with, and Robert will get in touch to discuss your project. ${site.businessName} serves ${site.city} and surrounding Upper Peninsula communities.`}
        image={site.ctaImage}
        imageAlt={site.ctaImageAlt}
        breadcrumb={[{ name: "Contact" }]}
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <SectionLabel>Contact Us</SectionLabel>
              <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl">
                Let's talk about your project.
              </h2>
              <p className="mt-4 text-muted-foreground">
                Give Robert a call or send a message and he'll get back to you to discuss the
                details.
              </p>

              <div className="mt-8 space-y-5">
                <a href={site.phoneHref} className="flex items-center gap-4 group">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/12 text-accent">
                    <Phone className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">Call us</span>
                    <span className="font-semibold text-foreground group-hover:text-accent">
                      {site.phone}
                    </span>
                  </span>
                </a>
                {site.email && (
                  <a href={site.emailHref} className="flex items-center gap-4 group">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs text-muted-foreground">Email us</span>
                      <span className="font-semibold text-foreground group-hover:text-accent">
                        {site.email}
                      </span>
                    </span>
                  </a>
                )}
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent/12 text-accent">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">Service area</span>
                    <span className="font-semibold text-foreground">{site.serviceAreaLabel}</span>
                  </span>
                </div>
                {site.hours.length > 0 && (
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-accent/12 text-accent">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="block text-xs text-muted-foreground">Business hours</span>
                      <ul className="mt-1 space-y-0.5">
                        {site.hours.map((h) => (
                          <li key={h.day} className="text-sm text-foreground">
                            <span className="text-muted-foreground">{h.day}:</span> {h.time}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:max-w-xl">
              <EstimateForm />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
