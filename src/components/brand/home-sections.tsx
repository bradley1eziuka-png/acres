import { Link } from "@tanstack/react-router";
import { MapPin, ArrowRight, Phone } from "lucide-react";
import { site } from "@/config/site";
import { SectionLabel } from "./section";
import { Icon } from "./icon";
import { BrandButton } from "./buttons";
import { FaqAccordion } from "./faq-accordion";
import { StarRating } from "./star-rating";
import { EstimateForm } from "./estimate-form";
import { RichText } from "./rich-text";
import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-primary">
      <img
        src={site.homeHeroImage}
        alt={site.homeHeroImageAlt}
        width={site.homeHeroImageWidth}
        height={site.homeHeroImageHeight}
        style={{ objectPosition: site.homeHeroImagePosition }}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/55 bg-gradient-to-br from-primary/80 via-primary/50 to-primary/70" />
      <div className="relative mx-auto grid w-full max-w-[1280px] items-center gap-10 px-5 pt-28 pb-16 lg:grid-cols-[53fr_47fr] lg:gap-12 lg:px-8 lg:py-28">
        <div className="text-white">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm">
            {site.hero.eyebrow}
          </span>
          <h1 className="mt-5 max-w-2xl text-balance text-4xl font-extrabold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
            {site.hero.headline}
          </h1>
          <p className="mt-3 text-lg font-bold text-accent sm:text-xl">{site.hero.subheadline}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            {site.hero.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <BrandButton variant="amber" size="lg" asChild>
              <Link to="/contact">{site.hero.primaryCTA}</Link>
            </BrandButton>
            <BrandButton variant="outlineDark" size="lg" asChild>
              <a href={site.phoneHref}>
                <Phone className="h-4 w-4" /> {site.hero.secondaryCTA}
              </a>
            </BrandButton>
          </div>
          <p className="mt-5 text-sm text-white/70">
            Or email us at{" "}
            <a
              href={site.emailHref}
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              {site.email}
            </a>
          </p>
        </div>
        <div className="w-full lg:max-w-md lg:justify-self-end">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}

export function BenefitsStrip() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-px px-5 lg:grid-cols-4 lg:px-8">
        {site.benefitsStrip.map((b) => (
          <Reveal key={b.label} className="flex items-center gap-3 px-2 py-6 lg:py-7">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/12 text-accent">
              <Icon name={b.icon} className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-foreground">{b.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>What We Do</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Handyman & Home Improvement Services in Escanaba
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">
            Robert Pearson helps homeowners and commercial customers in Escanaba and across the
            Upper Peninsula, from a single small repair to a longer list of projects.
          </p>
          <p className="mt-3 text-muted-foreground sm:text-lg">
            <RichText text="The work ranges from [small remodels](/services/small-remodels-bathroom-remodeling) and [carpentry](/services/carpentry-woodworking) to [custom furniture and cabinetry](/services/custom-furniture-cabinetry), everyday [home repairs](/services/general-handyman-home-repairs), painting and yard work. You can request an estimate for one project or several, and Robert will go through them with you. No job is too small." />
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold text-foreground">{s.name}</h3>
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

        <Reveal className="mt-14 flex flex-col items-start gap-5 rounded-2xl bg-secondary p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9">
          <div>
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">
              Don't see your project listed?
            </h3>
            <p className="mt-1.5 text-muted-foreground">Tell us what you need help with.</p>
          </div>
          <BrandButton variant="amber" size="lg" asChild>
            <Link to="/contact">{site.primaryCTA}</Link>
          </BrandButton>
        </Reveal>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <Reveal className="relative order-2 lg:order-1">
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
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <SectionLabel>{site.about.label}</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {site.about.heading}
          </h2>
          <p className="mt-5 text-muted-foreground sm:text-lg">{site.about.paragraphs[0]}</p>
          <p className="mt-4 text-muted-foreground sm:text-lg">{site.about.paragraphs[1]}</p>
          <p className="mt-4 text-muted-foreground sm:text-lg">{site.about.paragraphs[2]}</p>
          <p className="mt-4 text-lg font-bold text-foreground">
            {site.about.closing} {site.about.slogan}
          </p>
          <ul className="mt-6 space-y-3">
            {site.about.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-foreground">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Icon name="check" className="h-3 w-3" />
                </span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <BrandButton variant="charcoal" size="lg" asChild>
              <Link to="/about">Meet Robert</Link>
            </BrandButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function HowItWorksSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Getting Started Is Easy.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {site.howItWorks.map((step, i) => (
            <Reveal key={step.step} className="relative">
              {i < site.howItWorks.length - 1 && (
                <div className="absolute left-0 top-7 hidden h-px w-full bg-border sm:block lg:left-[3.5rem] lg:w-[calc(100%-3.5rem)]" />
              )}
              <div className="relative flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-primary text-xl font-extrabold text-primary-foreground shadow-md">
                  {step.step}
                </span>
                <div className="pt-1">
                  <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-white lg:py-28">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary/85" />
      <div className="relative mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-3xl">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Why Choose
            <br />
            40 Acres Handyman Services.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {site.whyChooseUs.map((b) => (
            <Reveal key={b.label}>
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/15 text-accent">
                <Icon name={b.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-lg font-bold text-white">{b.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{b.description}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14">
          <BrandButton variant="amber" size="lg" asChild>
            <Link to="/contact">{site.primaryCTA}</Link>
          </BrandButton>
        </Reveal>
      </div>
    </section>
  );
}

export function ReviewsSection() {
  if (!site.features.showReviews || site.reviews.length === 0) return null;
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>What Clients Say</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Reviews From Homeowners Like You.
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {site.reviews.map((r, i) => (
            <Reveal
              as="figure"
              key={i}
              className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <StarRating rating={r.rating} />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground/85">
                "{r.text}"
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-sm font-bold text-accent">
                  {r.name.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{r.name}</p>
                  {r.source && <p className="text-xs text-muted-foreground">{r.source}</p>}
                </div>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServiceAreasSection() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <SectionLabel>Where We Work</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            {site.serviceAreaHeading}
          </h2>
          <p className="mt-4 text-muted-foreground sm:text-lg">{site.serviceAreaDescription}</p>
          <p className="mt-3 text-muted-foreground sm:text-lg">
            <RichText text="See the full list of [service areas](/service-areas), or browse [handyman services in Escanaba](/services)." />
          </p>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {site.serviceAreas.map((a) => (
            <Reveal
              key={a.name}
              className="flex items-center gap-3 rounded-lg border border-border bg-card p-4"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-md bg-accent/12 text-accent">
                <MapPin className="h-5 w-5" />
              </span>
              <span className="font-medium text-foreground">{a.name}</span>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 rounded-xl border border-accent/30 bg-accent/5 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <p className="text-foreground">
            Not sure whether you're in our service area?{" "}
            <span className="text-muted-foreground">
              Just ask — Robert will confirm availability.
            </span>
          </p>
          <BrandButton variant="amber" className="mt-4 sm:mt-0" asChild>
            <Link to="/contact">Check Your Area</Link>
          </BrandButton>
        </Reveal>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section className="bg-secondary py-20 lg:py-28">
      <Reveal className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="text-center">
          <SectionLabel className="justify-center">Questions & Answers</SectionLabel>
          <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="mt-10">
          <FaqAccordion faqs={site.faqs} />
        </div>
      </Reveal>
    </section>
  );
}

export function FinalCtaSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-20 text-center lg:py-32">
      <img
        src={site.ctaImage}
        alt={site.ctaImageAlt}
        width={site.ctaImageWidth}
        height={site.ctaImageHeight}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/75" />
      <Reveal className="relative mx-auto max-w-2xl px-5 lg:px-8">
        <h2 className="text-3xl font-extrabold leading-[1.08] text-white sm:text-4xl lg:text-5xl">
          Ready to Cross Those
          <br />
          Projects Off Your List?
        </h2>
        <p className="mt-5 text-lg text-white/75">
          No job is too small. Tell Robert what needs fixing, repairing, or improving.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BrandButton variant="amber" size="lg" asChild>
            <Link to="/contact">{site.primaryCTA}</Link>
          </BrandButton>
          <BrandButton variant="outlineDark" size="lg" asChild>
            <a href={site.phoneHref}>Call {site.phone}</a>
          </BrandButton>
        </div>
      </Reveal>
    </section>
  );
}
