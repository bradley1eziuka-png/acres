import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, X, Phone } from "lucide-react";
import { site, navLinks } from "@/config/site";
import { Wordmark } from "./wordmark";
import { BrandButton } from "./buttons";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const links = navLinks.filter(
    (l) => !l.conditional || (l.conditional === "showOurWork" && site.features.showOurWork),
  );

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-primary/95 text-white shadow-lg backdrop-blur-md"
          : "bg-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 lg:h-20 lg:px-8">
        <Link to="/" aria-label={`${site.businessName} home`}>
          <Wordmark variant="light" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) =>
            l.hasDropdown ? (
              <div
                key={l.to}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link
                  to={l.to}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
                >
                  {l.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                {servicesOpen && (
                  <div className="absolute left-0 top-full w-72 pt-2">
                    <div className="overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-xl">
                      <div className="p-1.5">
                        {site.services.map((s) => (
                          <Link
                            key={s.slug}
                            to="/services/$slug"
                            params={{ slug: s.slug }}
                            className="block rounded-md px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-foreground"
                          >
                            {s.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={l.to}
                to={l.to}
                className={cn(
                  "whitespace-nowrap rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  location.pathname === l.to ? "text-white" : "text-white/85 hover:text-white",
                )}
              >
                {l.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={site.phoneHref}
            aria-label={`Call ${site.phone}`}
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-white/90 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4" />
            <span className="hidden xl:inline">{site.phone}</span>
          </a>
          <BrandButton variant="amber" size="sm" asChild>
            <Link to="/contact">{site.primaryCTA}</Link>
          </BrandButton>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden">
          <div className="bg-primary px-5 pb-6 pt-2 text-white shadow-xl">
            <nav className="flex flex-col gap-1">
              {links.map((l) =>
                l.hasDropdown ? (
                  <div key={l.to}>
                    <Link
                      to={l.to}
                      className="flex items-center justify-between rounded-md px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                    >
                      {l.label}
                    </Link>
                    <div className="mb-1 ml-3 flex flex-col border-l border-white/15 pl-3">
                      {site.services.map((s) => (
                        <Link
                          key={s.slug}
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="rounded-md px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
                        >
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="rounded-md px-3 py-3 text-base font-medium text-white/90 hover:bg-white/10"
                  >
                    {l.label}
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-4 flex flex-col gap-3 border-t border-white/15 pt-4">
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-md border border-white/30 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" /> {site.phone}
              </a>
              <BrandButton variant="amber" size="lg" asChild>
                <Link to="/contact">{site.primaryCTA}</Link>
              </BrandButton>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
