# Aloha Residence

React 19 and Vite website for Aloha Residence, Jawalakhel, Lalitpur. The production build prerenders seven routes into static HTML for Apache/cPanel hosting; a Node server is not needed in production.

## Local development

```sh
npm ci
npm run dev
```

The contact form uses the existing local `.env` values:

- `VITE_APP_EMAIL_SERVICE_KEY`
- `VITE_APP_EMAIL_TEMPLATE_KEY`
- `VITE_APP_EMAIL_SECRET_KEY` — passed to EmailJS as its browser public key; never put a server-side secret in a `VITE_` variable.
- `VITE_APP_RECAPTCHA_SITE_KEY`

These client configuration values are embedded at build time. EmailJS and reCAPTCHA must allow the deployed domain. Setting `VITE_` variables in Apache after compilation cannot configure a static bundle.

## Build and review

```sh
npm run build
npm run preview -- --host 127.0.0.1
node scripts/verify-site.mjs http://127.0.0.1:4173
node scripts/verify-seo.mjs http://127.0.0.1:4173
node scripts/verify-contact.mjs http://127.0.0.1:4173
```

The browser verification script uses Puppeteer, already required by the prerenderer. It checks the homepage at seven widths from 320 to 1440 pixels, all seven routes at narrow and desktop widths, metadata, navigation focus, floor-plan selection and enlargement, image loading and runtime errors. Screenshots and its JSON report are saved in `design/review/`. It does not send contact enquiries.

`npm run lint` runs the repository's ESLint configuration.

The Contact page loads the reCAPTCHA v2 SDK when a visitor interacts with the form and retains it across client navigation. Each mount owns a checkbox widget; the narrowest screens use its compact size. Verification errors and delivery failures preserve the visitor's message and provide a direct email link. Inputs have persistent labels, accessible errors and limits consistent with validation; names support international characters. `verify-contact.mjs` intercepts all CAPTCHA and EmailJS requests and checks validation, failures, success, long messages and repeated mobile navigation. It sends no live email.

The form now sends the v2 token as `g-recaptcha-response` and requires verification before sending. Expired tokens, SDK errors and missing responses cannot reach EmailJS through the form. Each send attempt resets the widget so retries require a fresh response. Mocked tests cover these behaviours, long Unicode messages, navigation, retries and 320px layout. The public v2 site key is supplied through `VITE_APP_RECAPTCHA_SITE_KEY` at build time.

EmailJS's template must separately enable **reCAPTCHA V2 verification** using the matching private secret key: [EmailJS setup](https://www.emailjs.com/docs/user-guide/adding-captcha-verification/). The secret belongs only in EmailJS's settings, never a `VITE_` variable or this repository. The owner entered the secret directly in EmailJS and saved v2 verification. A live human-completed enquiry succeeded; direct requests with missing and invalid tokens both returned HTTP 400 CAPTCHA errors.

## cPanel / Apache deployment

1. Run `npm run build` locally. Confirm that each route has an `index.html` and meaningful page content in `dist/`.
2. Back up the current document root and its `.htaccess` before deployment.
3. Upload the **contents** of `dist/` to the domain's document root, including the hidden `.htaccess`. Keep old hashed assets until existing visitors have moved to the new version.
4. The supplied `.htaccess` serves existing files/directories, supports application routes, compresses text where Apache supports it, and caches fingerprinted assets. Merge it with any existing HTTPS/domain redirects rather than replacing unrelated hosting configuration.
5. Check direct visits and refreshes at `/residence`, `/amenities`, `/layouts`, `/contact`, `/privacy-policy` and `/terms-and-conditions`. Test the contact form on the real domain separately.

The current configuration assumes deployment at the domain root. Apache-specific behaviour and live EmailJS/reCAPTCHA delivery require verification on the actual host. The supplied `.htaccess` enforces HTTPS, the non-www host, and trailing slashes for the seven page routes. Unknown paths and missing assets return HTTP 404 with `404.html`; the React fallback also uses `noindex`. These rules were tested with local Apache and after publication on LiteSpeed/cPanel. The host’s Force HTTPS setting runs before `.htaccess`, so HTTP variants can take two redirects to reach the final canonical URL. HTTPS slash/host variants redirect once; no loops were observed. A staging domain needs its own redirect configuration. Reverse proxies must supply trustworthy HTTPS forwarding information.

## Redesign progress

The first pass refines the homepage and shared navigation, footer, inner-page heroes and floor-plan viewer. It keeps the existing geometric logo, building photography, property copy and green identity. The foundation uses Kalista Serif headings, a system sans-serif body font, deep green `#1E3A34`, stone `#F5F5F1`, white, ink `#25332F`, body text `#53615B`, and a muted gold focus indicator `#A18B58`.

The layout gives the building one prominent opening image, visible navigation and descriptions, and consistent space around content. Mobile pages stack image/text sections and provide direct links without hover requirements. Logo explorations remain in `design/brand/logo-explorations/` and have not replaced the website logo.

The second pass refines Residence and Amenities: paired photography, natural section heights, responsive local images, a native swipe gallery with keyboard controls, and expandable in-apartment features. It removes scroll-dependent visibility and third-party image requests on these pages. To verify those interactions, run `node scripts/verify-property-pages.mjs http://127.0.0.1:4175` against a production preview on that port.

## SEO implementation

`src/config/seo.js` supplies page titles, descriptions, canonical URLs, social metadata, a stable property/WebSite/page JSON-LD graph, prerender routes and the sitemap. Vite emits `dist/sitemap.xml` from this registry, and serves the same sitemap in development. The static renderer uses the same metadata as client navigation. Update `modified` only for a genuine significant page change; it is a recorded editorial date, not an automatic build timestamp.

`src/config/apartmentLayouts.js` supplies the viewer and the four textual descriptions on `/layouts/`. Native disclosures keep all descriptions in initial HTML. The Residence and Amenities pages include practical answers drawn from existing property copy, without FAQ rich-result promises.

`src/config/contact.js` centralises the existing displayed contact values. The owner confirmed serviced stays and long-term rentals, and the existing `info@aloharesidence.net` mailbox, on 30 November 2026. Metadata, visible copy and JSON-LD reflect these facts. Full international telephone format, real postcode and operating terms still need owner confirmation. Unconfirmed telephone/postcode fields and the P.O. box used as a postcode remain omitted from JSON-LD. Legal contact notices link to the Contact page.

The SEO verifier checks the built HTML with JavaScript disabled, canonical internal links, all four layout descriptions, image dimensions and the generated sitemap. Pass a second optional base URL for a local Apache server to verify actual HTTP status codes and redirects:

```sh
node scripts/verify-seo.mjs http://127.0.0.1:4173 http://127.0.0.1:4180
```

The Apache test origin must serve `dist/` with `.htaccess` enabled. The test uses the canonical Host and an HTTPS-forwarding header for local requests; it does not modify or deploy to the live site.

## Production release — 30 November 2026

Published the reviewed build to `/home/aloharesidence/public_html` after user approval. The previous document root, including its `.htaccess`, was archived at `/home/aloharesidence/aloha-before-seo-2026-11-30.zip`, outside the public folder. The uploaded release archive is also outside the public folder. Existing hashed assets and unrelated directories were retained. The cPanel PHP handler is preserved; obsolete Apache `VITE_` values were not copied because the client configuration is compiled into the bundle.

The local archive is `dist-aloha-seo-2026-11-30-r2.zip` (ignored by Git). Generate an archive with `python3 scripts/package-release.py dist-aloha-release.zip` after building. Its SHA-256 and public-file manifest are in `design/review/release-manifest.json`. `node scripts/verify-deployment.mjs` compares public output to that manifest and checks live routes, redirects, genuine 404s, host headers and robots/sitemap access. Deployment evidence and mobile screenshots are saved under `design/review/`.

Pending: confirmed phone/address/operating terms, inbox receipt, Bing access and field-performance/search measurement. Search Console is verified and GA4 is now installed. See `ACTION-PLAN.md` for status. Existing SEO/prerender work was retained as the starting point.

### Search Console

The `https://aloharesidence.net/` URL-prefix property was verified by HTML file on 30 November 2026 after owner approval, and `sitemap.xml` was successfully resubmitted. Keep `public/googleedf1dbc3f1461074.html` in future deployments to retain verification. Reports were processing at verification time; the sitemap table still showed the previous 19 November read with five discovered pages. Submission does not establish that the current seven pages are indexed. GA4 was subsequently installed; Bing setup remains unverified.

### Enquiry delivery follow-up

The EmailJS template uses `fullName` consistently with the form and sends from the authenticated `info@aloharesidence.net` SMTP address, with the visitor in Reply-To. The owner selected the existing `info@aloharesidence.net` mailbox for both public contact and enquiry delivery after the previous alohainn.com address rejected mail. A clearly labelled test to the selected mailbox returned `200 OK`; actual inbox receipt remains unconfirmed. No client-source alias is needed for the corrected template.

### Google Analytics

Aloha Residence property `566234700`, web stream `16443867958`, measurement ID `G-WGJYBRX3HD`. The global enhanced-measurement switch is off to avoid automatic form collection and duplicate history events. The client sends explicit page views for known routes and `generate_lead` only after EmailJS confirms a successful submission. Queries, fragments, visitor names, email addresses and message contents are not added to Analytics events. Initial referrers retain only the referring origin for acquisition reporting; subsequent views use the preceding known site URL. Global and config-level `send_page_view: false` prevent the Google destination's automatic initial view from duplicating the manual event.

`AnalyticsChoice.jsx` provides an optional choice with a persistent Cookie settings control in the footer. No Google Analytics SDK is loaded before opt-in or on localhost. Withdrawal clears GA cookies and reloads the page. Advertising storage, Google signals and advertising personalization are disabled. Privacy copy describes Analytics and the separate EmailJS/reCAPTCHA/map services.

Run `node scripts/verify-analytics.mjs` for mocked consent/navigation tests with no telemetry transmission. `node scripts/verify-analytics-live.mjs` sends two QA page views to the real property and checks Google's collection responses, one event per view and sanitized URLs. It sends no lead events. The latest archive is `dist-aloha-analytics-2026-11-30-r3.zip`; release hashes are recorded under `design/review/`.

### reCAPTCHA v2 release

Published archive `dist-aloha-captcha-v2-2026-11-30.zip`. The live Google widget renders for the approved domain; client and SEO checks pass. Server verification is enabled and checked. For later regression checks, run `node scripts/verify-captcha-server.mjs --confirm-enabled` to check rejection of missing and invalid tokens. This command must not be run while template CAPTCHA verification is disabled. The owner’s human-completed enquiry succeeded in the live UI and EmailJS history. The matching negative checks both returned HTTP 400. Evidence: design/review/captcha-e2e-verification.json. Inbox receipt was not independently inspected.

The actual live website uses configured EmailJS service `service_ec3so6u` (Gmail), confirmed from its browser configuration and the successful enquiry history. Earlier SMTP-service tests were diagnostic tests, separate from the final live-browser enquiry. Both use the same CAPTCHA-protected Aloha template; the final rejection checks use the actual configured service.

### Contact UI refinement

Refined the Contact page with a brand-matched introduction, direct email/phone links before the form on mobile, a two-column desktop layout, labelled high-contrast fields, clearer spacing, a resizable message field, and the map after the form on mobile. Success/error feedback appears above the submit button. Replaced the global 3px/5px-offset focus ring with a tighter 2px/2px-offset ring; Contact fields use a subtle green border/shadow focus treatment. CAPTCHA, payload, EmailJS service, consent and enquiry event logic are retained. Latest archive: dist-aloha-contact-ui-2026-11-30.zip.

Telephone presentation now includes Nepal country code +977 and Lalitpur area code 1: +977 1 5422796 / +977 1 5426414, with matching international tel: links across shared contact components. Fax is +977 1 5524571. Prefix format follows the Nepal Tourism Board communication directory; no test calls were placed.
