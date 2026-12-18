import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/brand/navbar";
import { Footer } from "@/components/brand/footer";
import { MobileActionBar } from "@/components/brand/mobile-action-bar";
import { site } from "@/config/site";
import { Reveal } from "@/components/brand/reveal";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen pb-16 lg:pb-0">{children}</main>
      <Footer />
      <MobileActionBar />
    </>
  );
}

export function PageHero({
  label,
  title,
  subtitle,
  image,
  imageAlt,
  breadcrumb,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  breadcrumb?: { name: string; path?: string }[];
}) {
  return (
    <section className="relative flex min-h-[46vh] items-end overflow-hidden bg-primary pt-28 pb-16 lg:min-h-[52vh] lg:pt-32">
      <img
        src={image}
        alt={imageAlt}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-primary/70 bg-gradient-to-t from-primary/90 via-primary/75 to-primary/60" />
      <div className="relative mx-auto w-full max-w-[1280px] px-5 lg:px-8">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 hidden sm:flex items-center gap-1.5 text-sm text-white/55"
          >
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            {breadcrumb.map((b) => (
              <span key={b.name} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" />
                {b.path ? (
                  <Link to={b.path} className="hover:text-white">
                    {b.name}
                  </Link>
                ) : (
                  <span className="text-white/80">{b.name}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        {label && (
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-accent">{label}</span>
        )}
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base text-white/75 sm:text-lg">{subtitle}</p>
        )}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-secondary">
      <Reveal className="mx-auto flex max-w-[1280px] flex-col items-center gap-5 px-5 py-12 text-center lg:px-8 lg:flex-row lg:justify-between lg:py-14 lg:text-left">
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Ready to cross those projects off your list?
          </h2>
          <p className="mt-2 text-muted-foreground">
            No job is too small. Tell Robert what needs fixing, repairing, or improving.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={site.phoneHref}
            className="inline-flex h-11 items-center justify-center rounded-md border border-border bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-card"
          >
            Call {site.phone}
          </a>
          <Link
            to="/contact"
            className="inline-flex h-11 items-center justify-center rounded-md bg-accent px-7 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:brightness-95"
          >
            {site.primaryCTA}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
