import { Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { site } from "@/config/site";

export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
      <div className="grid grid-cols-2 border-t border-white/10 bg-primary/95 backdrop-blur-md">
        <a
          href={site.phoneHref}
          className="flex items-center justify-center gap-2 py-3.5 text-sm font-semibold text-white"
        >
          <Phone className="h-4 w-4" />
          Call Now
        </a>
        <Link
          to="/contact"
          className="flex items-center justify-center bg-accent py-3.5 text-sm font-bold text-accent-foreground"
        >
          {site.primaryCTA}
        </Link>
      </div>
      <div className="h-[env(safe-area-inset-bottom)] bg-primary/95" />
    </div>
  );
}
