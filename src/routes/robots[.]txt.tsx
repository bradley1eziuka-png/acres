import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";
import { isProductionHost } from "@/lib/request-policy";

// Dynamic robots.txt — respects site.allowIndexing config.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        // Only the production host may ever be crawlable; previews/aliases always disallow.
        const production = isProductionHost(request);
        const indexable = site.allowIndexing && production;
        const allow = indexable ? "User-agent: *\nAllow: /\n" : "User-agent: *\nDisallow: /\n";
        const body =
          site.url && production
            ? `${allow}\nSitemap: ${site.url.replace(/\/$/, "")}/sitemap.xml\n`
            : allow;
        return new Response(body, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
