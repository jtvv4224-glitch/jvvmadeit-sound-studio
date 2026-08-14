Connect Google Search Console and clear the remaining SEO finding

## What we already fixed
- Duplicate `<title>`, `<meta name="description">`, and `<link rel="canonical">` tags across pages — now per-page via `react-helmet-async`.
- Missing social preview tags — each route now sets its own `og:*` and `twitter:*` tags.
- Missing structured data — added `Organization` JSON-LD on the home page and `Product` JSON-LD on product detail pages.
- Accessibility labels — added `aria-label` to add-to-cart, quantity, and remove buttons; improved product image `alt` text.

## What is still failing
The SEO scanner still reports `gsc:gsc` — Google Search Console is not connected to the Lovable project, so automated sitemap submission and Search Console checks are unavailable. Google can still crawl the site, but the connection is needed to mark this finding fixed.

## Plan
1. Connect Google Search Console via `standard_connectors--connect` with `connector_id: "google_search_console"`.
2. Request a META verification token for `https://jvvmadeitstash.com/`.
3. Add `<meta name="google-site-verification" content="<token>" />` to `public/index.html` (or `index.html`) in the `<head>` section.
4. Ask the user to publish once so the meta tag is live at the root URL.
5. After the tag is live, call verification, add the site to Search Console, and submit `https://jvvmadeitstash.com/sitemap.xml`.
6. Mark the `gsc:gsc` finding as fixed and suggest a re-scan.

## Notes
- No visual changes are required on the site.
- The `facebook-domain-verification` meta tag remains untouched.
- The user must approve the Google authorization step when prompted.
