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

These client configuration values are embedded at build time. EmailJS and reCAPTCHA must allow the deployed domain.

## Build and review

```sh
npm run build
npm run preview -- --host 127.0.0.1
node scripts/verify-site.mjs http://127.0.0.1:4173
```

The browser verification script uses Puppeteer, already required by the prerenderer. It checks the homepage at seven widths from 320 to 1440 pixels, all seven routes at narrow and desktop widths, metadata, navigation focus, floor-plan selection and enlargement, image loading and runtime errors. Screenshots and its JSON report are saved in `design/review/`. It does not send contact enquiries.

`npm run lint` runs the repository's ESLint configuration.

Known verification issue: the full-site smoke check has reported Google reCAPTCHA's `Missing required parameters: sitekey` error during rapid navigation through Contact. The property-page checks pass. The contact provider lifecycle and live enquiry delivery remain to be verified in the contact-flow stage.

## cPanel / Apache deployment

1. Run `npm run build` locally. Confirm that each route has an `index.html` and meaningful page content in `dist/`.
2. Back up the current document root and its `.htaccess` before deployment.
3. Upload the **contents** of `dist/` to the domain's document root, including the hidden `.htaccess`. Keep old hashed assets until existing visitors have moved to the new version.
4. The supplied `.htaccess` serves existing files/directories, supports application routes, compresses text where Apache supports it, and caches fingerprinted assets. Merge it with any existing HTTPS/domain redirects rather than replacing unrelated hosting configuration.
5. Check direct visits and refreshes at `/residence`, `/amenities`, `/layouts`, `/contact`, `/privacy-policy` and `/terms-and-conditions`. Test the contact form on the real domain separately.

The current configuration assumes deployment at the domain root. Apache-specific behaviour and live EmailJS/reCAPTCHA delivery require verification on the actual host. Unknown application routes display a useful page with `noindex`; an HTTP 404 status for those routes requires server-side configuration.

## Redesign progress

The first pass refines the homepage and shared navigation, footer, inner-page heroes and floor-plan viewer. It keeps the existing geometric logo, building photography, property copy and green identity. The foundation uses Kalista Serif headings, a system sans-serif body font, deep green `#1E3A34`, stone `#F5F5F1`, white, ink `#25332F`, body text `#53615B`, and a muted gold focus indicator `#A18B58`.

The layout gives the building one prominent opening image, visible navigation and descriptions, and consistent space around content. Mobile pages stack image/text sections and provide direct links without hover requirements. Logo explorations remain in `design/brand/logo-explorations/` and have not replaced the website logo.

The second pass refines Residence and Amenities: paired photography, natural section heights, responsive local images, a native swipe gallery with keyboard controls, and expandable in-apartment features. It removes scroll-dependent visibility and third-party image requests on these pages. To verify those interactions, run `node scripts/verify-property-pages.mjs http://127.0.0.1:4175` against a production preview on that port.

Next stages: improve the contact form flow and complete the content/schema consistency review. Existing uncommitted SEO/prerender work was retained as the starting point.
