import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin } from "lucide-react";
import { site, footerServices, navLinks } from "@/config/site";
import { Wordmark } from "./wordmark";

export function Footer() {
  const year = new Date().getFullYear();
  const links = navLinks.filter(
    (l) => !l.conditional || (l.conditional === "showOurWork" && site.features.showOurWork),
  );

  return (
    <footer className="bg-primary text-white/70">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Wordmark full />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              {site.description}
            </p>
            {site.features.showSocial && site.social.length > 0 && (
              <div className="mt-5 flex gap-3">
                {site.social.map((s) => (
                  <a
                    key={s.href}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <span className="text-xs">{s.label.charAt(0)}</span>
                  </a>
                ))}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50">Services</h3>
            <ul className="mt-4 space-y-2.5">
              {footerServices.map((s) => (
                <li key={s.to}>
                  <Link
                    to={s.to}
                    className="text-sm text-white/70 transition-colors hover:text-accent"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={site.phoneHref}
                  className="flex items-start gap-2.5 text-white/70 transition-colors hover:text-accent"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {site.phone}
                </a>
              </li>
              {site.email && (
                <li>
                  <a
                    href={site.emailHref}
                    className="flex items-start gap-2.5 text-white/70 transition-colors hover:text-accent"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {site.email}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5 text-white/70">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {site.city}, {site.state}
                  <br />
                  {site.serviceRegion}
                </span>
              </li>
            </ul>
            {site.hours.length > 0 && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">Hours</h4>
                <ul className="mt-3 space-y-1.5 text-sm text-white/70">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4">
                      <span className="text-white/55">{h.day}</span>
                      <span className="text-right">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row">
          <p>
            © {year} {site.businessName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-accent">
              Privacy Policy
            </Link>
            <a
              href="https://getarclo.com"
              target="_blank"
              rel="noopener"
              className="transition-colors hover:text-accent"
            >
              Website by Arclo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
