import { createFileRoute } from "@tanstack/react-router";
import { site } from "@/config/site";

// Dynamic XML sitemap — generated from centralized config.
export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        // Sitemap URLs must be absolute; no production domain exists yet, so none is published.
        if (!site.url) {
          return new Response("Sitemap unavailable until a production domain is configured.\n", {
            status: 404,
            headers: { "content-type": "text/plain; charset=utf-8" },
          });
        }
        const base = site.url.replace(/\/$/, "");
        const staticPaths = ["/", "/services", "/about", "/contact", "/service-areas"];
        if (site.features.showOurWork) staticPaths.push("/work");
        const servicePaths = site.services.map((s) => `/services/${s.slug}`);

        const urls = [...staticPaths, ...servicePaths]
          .map((p) => `  <url><loc>${base}${p}</loc></url>`)
          .join("\n");

        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

        return new Response(xml, {
          headers: { "content-type": "application/xml; charset=utf-8" },
        });
      },
    },
  },
});
