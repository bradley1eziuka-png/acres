# 40 Acres Handyman Services — Launch Notes

Internal document (not served by the site). Business facts live in `src/config/site.ts`.

## Blockers before public launch
1. **Form delivery not configured.** `site.estimateFormEndpoint` is empty. The form validates but does not submit; it shows an error toast pointing visitors to phone/email and never a fake success. Previous client endpoints were removed. Provide the real endpoint (Formspree/webhook/CRM) and obtain proper visitor consent wording if SMS alerts to (906) 241-1191 are wanted.
2. **No production domain.** `site.url` is empty. Set it (and `allowIndexing: true`) only at launch. This turns on canonical-style absolute URLs in JSON-LD, `og:image`, `/sitemap.xml` (currently returns 404 on purpose) and the sitemap line in `/robots.txt` (currently `Disallow: /`).
3. **Licensing review** before publishing: Plumbing & Drain Cleaning and Light Switch & Outlet Replacement are held in `site.pendingServices` (not rendered, not in the form). Also review the *Small Remodels & Bathroom Remodeling* page (remodeling/construction scope, Michigan requirements). The FAQ there already avoids promising plumbing/electrical.
4. **Owner confirmations:** Sunday "Closed"; business hours; "Insured" and "Workmanship Guaranteed" (no terms are stated anywhere); discounts for seniors/veterans (no percentages stated); "Request an Estimate" wording (free-estimate policy unconfirmed); BBB status (not claimed); whether the shed/porch/fence photos are all his own work.
5. **Privacy policy** (`src/routes/privacy.tsx`) is the template text adapted to the business. It still says information is not sold/rented and describes access/deletion by email — owner/legal must approve. "Last updated" is a fixed date (Dec 14, 2026).
6. **Street address** is not published anywhere. Keep it that way until approved as customer-facing.

## Content/images
- Hero, final-CTA, General Handyman and Painting images are **illustrative template images** (self-hosted copies in `public/images/illustrative/`), not client work. Client photos max out at 680px wide, so they are not used for full-width backgrounds.
- Yard Work & Junk Removal uses a client lawn/garden-bed photo as a stand-in (no authentic yard-work photo exists).
- Reviews section is hidden (`features.showReviews: false`, `reviews: []`); component retained.
- Social links hidden (`social: []`).
- "Yard Work" and "Junk Removal" were merged into one service page to avoid thin pages and keep the 6-card grid.

## Tooling
- npm is the package manager (`package-lock.json` generated). The template's `bun.lock` was removed from the project (Vercel would otherwise pick bun); a copy is at `../_backups/bun.lock.original`. `bunfig.toml` is inert under npm.
- `package.json` `overrides` (rolldown 1.2.1) kept as-is.
- `robots.txt`/`sitemap.xml` route files were renamed to `robots[.]txt.tsx` / `sitemap[.]xml.tsx` (template routed them at `/robots/txt` and `/sitemap/xml`); `public/robots.txt` (which allowed all crawlers) was deleted so the dynamic route controls indexing.
