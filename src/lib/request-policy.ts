import { site } from "@/config/site";

// Request-level policies applied in the server entry (src/server.ts) and robots.txt.

const productionHost = (() => {
  try {
    return site.url ? new URL(site.url).host.toLowerCase() : "";
  } catch {
    return "";
  }
})();

export function requestHost(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  return (forwarded || new URL(request.url).host).toLowerCase();
}

/** True only for the canonical production host. Preview/alias/unknown hosts are never indexable. */
export function isProductionHost(request: Request): boolean {
  return productionHost !== "" && requestHost(request) === productionHost;
}

// Public page paths whose canonical form is lowercase with no trailing slash.
const knownPaths = new Set<string>([
  "/",
  "/services",
  "/about",
  "/contact",
  "/service-areas",
  "/work",
  "/privacy",
  "/robots.txt",
  "/sitemap.xml",
  ...site.services.map((s) => `/services/${s.slug}`),
]);

/**
 * Permanent (308) redirect for case / trailing-slash variants of known pages, preserving the
 * query string. Returns null when the path is already canonical or is not a known page
 * (unknown URLs keep their normal 404), so redirect loops are impossible.
 */
export function canonicalPathRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  let path = url.pathname.toLowerCase().replace(/\/{2,}/g, "/");
  if (path.length > 1) path = path.replace(/\/+$/, "");
  if (path === url.pathname || !knownPaths.has(path)) return null;
  return new Response(null, { status: 308, headers: { location: `${path}${url.search}` } });
}
