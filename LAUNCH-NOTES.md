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

## SEO/content optimization pass (Dec 2026)
- **Licensing review needed before indexing:** the *Small Remodels* service page (and its card/FAQ text mentioning bathroom updates) describes remodeling scope. Copy was kept conservative (small projects, regulated trades may need another professional) but Michigan licensing for residential remodeling/maintenance-and-alteration work should be confirmed. Plumbing/electrical remain unpublished (`pendingServices`).
- **Unverified photo ownership:** shed, porch framing and privacy fence photos are presented as examples without "built by" claims; confirm they are Robert's work.
- FAQ answers are now in the server-rendered HTML (Radix accordion `forceMount` + CSS collapse). FAQPage JSON-LD already existed on the home and service pages and was left as is (no rich results expected for a handyman business).
- Reviews remain hidden (no verified reviews). Collect real Google reviews, then enable `features.showReviews`.
- `allowIndexing` is still `false`. Privacy policy still needs owner/legal approval.

## Claims audit (needs Robert's confirmation before indexing)
All items below were supplied by the client; none have been independently verified. No guarantee terms, insurance details, discount percentages, licenses or credentials appear anywhere on the site.

| Claim | Where it appears | Status / what to confirm |
|---|---|---|
| Insured | hero, benefits strip, Why Choose Us, form footer, FAQs, remodel/general pages | Client-reported. Confirm coverage covers commercial work too, and whether Robert can/should provide proof of insurance on request (the site does NOT promise this). |
| Workmanship guaranteed | hero, benefits strip, Why Choose Us, service pages, About | Client-reported. No terms are stated. Confirm what the guarantee covers and for how long before adding any terms. |
| Senior citizen and veteran discounts | FAQs, About, Why Choose Us, general page | Client-reported. No percentages stated. Confirm eligibility/amounts. |
| Hours Mon-Fri 8-5, Sat 8-12, Sunday closed | Contact page and LocalBusiness JSON-LD (Sunday omitted from JSON-LD) | Sunday "closed" is still pending confirmation. Hours are published in structured data. |
| 20 years of home repair experience; 3 homes remodeled; 25-year water/wastewater career | hero, About, service pages | Client-reported. Copy never says the business has operated for 20/25 years. |
| Residential and commercial customers | hero, FAQs, service pages | Client-reported. Confirm what commercial work he takes on. |
| Veteran-owned | everywhere | Client-reported. |

## Remodeling / licensing review (flagged, not resolved)
- The service is still named "Small Remodels & Bathroom Remodeling" (card, nav, footer, form dropdown, URL slug). The name itself implies bathroom remodeling, which is licensing-sensitive. Decide with Robert whether to rename; the page body is already conservative (small projects, regulated trades may need another professional).
- Page statements that Robert has not confirmed: "Major additions and whole-home overhauls are not what this service is about", and the FAQ line that he "will discuss what he can handle" for plumbing/electrical (this leaves open that he might do regulated work). Confirm his actual scope and qualifications.
- Michigan may require a residential builder or maintenance-and-alteration contractor license (LARA) for residential remodeling/repair work above a dollar threshold. This was NOT verified. It could affect remodeling, carpentry, and general repair pages, not only the remodel page. Verify with LARA or an attorney before indexing.
- Plumbing, drain cleaning and switch/outlet replacement remain unpublished (`pendingServices`).

## Indexing / previews
- `allowIndexing` is false. The server entry (`src/server.ts` + `src/lib/request-policy.ts`) sends `X-Robots-Tag: noindex, nofollow` on every non-production host and serves `Disallow: /` robots.txt there, regardless of `allowIndexing`. To launch: set `allowIndexing: true` only; previews stay protected.
- Case and trailing-slash variants of known pages 308-redirect to the lowercase canonical path (query string preserved).
