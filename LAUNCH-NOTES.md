# 40 Acres Handyman Services — Launch Notes

Internal document (not served by the site). Business facts live in `src/config/site.ts`.

## Blockers before public launch
1. **Form delivery:** `site.estimateFormEndpoint` is the Formspree form (one endpoint for the homepage and contact forms). Confirm with a manual live test that Robert receives inquiries, and set up spam/email-notification options in the Formspree dashboard. Add visitor consent wording if SMS alerts are wanted.
2. **Indexing is still OFF.** `site.url` is `https://www.40acreshandyman.com` (Vercel redirects the apex to www, so www is canonical). Canonicals, og:url, JSON-LD, `/sitemap.xml` and the robots Sitemap line are live, but `allowIndexing: false` keeps `noindex, nofollow` and `Disallow: /`. Flip it to `true` only at launch approval. Also confirm the Vercel primary domain stays www (or change both Vercel and `site.url` together).
3. **Licensing review** before publishing: Plumbing & Drain Cleaning and Light Switch & Outlet Replacement are held in `site.pendingServices` (not rendered, not in the form). Also review the *Small Remodels & Bathroom Remodeling* page (remodeling/construction scope, Michigan requirements). The FAQ there already avoids promising plumbing/electrical.
4. **Owner confirmations:** Sunday "Closed"; business hours; "Insured" and "Workmanship Guaranteed" (no terms are stated anywhere); discounts for seniors/veterans (no percentages stated); "Request an Estimate" wording (free-estimate policy unconfirmed); BBB status (not claimed); whether the shed/porch/fence photos are all his own work.
5. **Privacy policy** (`src/routes/privacy.tsx`) is the template text adapted to the business. It still says information is not sold/rented and describes access/deletion by email — owner/legal must approve. "Last updated" is a fixed date (Dec 14, 2026).
6. **Street address** is not published anywhere. Keep it that way until approved as customer-facing.

## Content/images
- Homepage hero is an authentic raised garden bed photo (510px wide, so soft at full width; a higher-resolution original would look better). Final-CTA, General Handyman, Painting and inner-page hero images are **illustrative template images** (self-hosted in `public/images/illustrative/`).
- The sawmill photo (`robert-pearson-sawmill.webp`) is on Our Work and the Carpentry page only. No sawmill/lumber services are advertised until Robert confirms them.
- Yard Work & Junk Removal uses a client lawn/garden-bed photo as a stand-in (no authentic yard-work photo exists).
- Reviews section is hidden (`features.showReviews: false`, `reviews: []`); component retained.
- Social links hidden (`social: []`).
- "Yard Work" and "Junk Removal" were merged into one service page to avoid thin pages and keep the 6-card grid.

## Tooling
- npm is the package manager (`package-lock.json` generated). The template's `bun.lock` was removed from the project (Vercel would otherwise pick bun); a copy is at `../_backups/bun.lock.original`. `bunfig.toml` is inert under npm.
- `package.json` `overrides` (rolldown 1.2.1) kept as-is.
- `robots.txt`/`sitemap.xml` route files were renamed to `robots[.]txt.tsx` / `sitemap[.]xml.tsx` (template routed them at `/robots/txt` and `/sitemap/xml`); `public/robots.txt` (which allowed all crawlers) was deleted so the dynamic route controls indexing.
