import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";

// Dynamic robots.txt — respects site.allowIndexing config.
export const Route = createFileRoute("/robots.txt")({
  server: {
    handlers: {
      GET: () => {
        const allow = site.allowIndexing
          ? "User-agent: *\nAllow: /\n"
          : "User-agent: *\nDisallow: /\n";
        const body = site.url
          ? `${allow}\nSitemap: ${site.url.replace(/\/$/, "")}/sitemap.xml\n`
          : allow;
        return new Response(body, {
          headers: { "content-type": "text/plain; charset=utf-8" },
        });
      },
    },
  },
});
