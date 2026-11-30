# Aloha Residence — prioritised SEO / AEO action plan

Audit date: 30 November 2026. Scope: live website and current local production build. The original recommendations are preserved below; implementation and live verification updates record subsequent work. Read [FULL-AUDIT-REPORT.md](FULL-AUDIT-REPORT.md) for evidence and confidence labels.

## Implementation update — 30 November 2026

The reviewed build was published to the live cPanel document root after user approval on 30 November 2026. A full backup was created outside the public folder first.

| Plan item | Status | Evidence / remaining work |
|---|---|---|
| 1. Property identity | Partially complete | Existing displayed contacts centralised; legal pages link to Contact. Conflicting schema phone values and guessed postcode removed. Owner confirmed serviced stays and long-term rentals, plus the existing info@aloharesidence.net mailbox. Copy, metadata and schema updated. Nepal country and Lalitpur area codes are applied to the existing landlines. Number ownership, postcode, P.O. box, minimum terms and charges still require confirmation. |
| 2. Metadata and schema | Published | Shared registry drives browser and static metadata; stable property/WebSite/page graph; unsupported wellness-center wording and empty fields removed. |
| 3. Floor-plan content | Published | Shared layout data renders all four descriptions in native HTML disclosures, with a comparison table and anchors. |
| 4. URLs and errors | Published; live checks run | Canonical slash URLs, matching links/sitemap, non-www/HTTPS rules and static 404 page. Local Apache tests pass. cPanel’s server-level HTTPS rule adds a redirect for HTTP variants; live checks allow at most two 301s to the final canonical URL. HTTPS variants redirect once. Evidence is recorded in design/review/deployment-verification.json. |
| 5. Practical answers | Published | Three visible answers on Residence and three on Amenities; no unverified prices, stay terms or availability claims. |
| 6. Deployment | Published and verified | Reviewed archive uploaded and extracted to /public_html, with the prior backup retained outside the document root. All 112 public files match the release manifest. A human-completed live enquiry showed success and EmailJS recorded OK; missing and invalid CAPTCHA tokens were rejected by the configured server. Actual inbox receipt was not independently verified. |
| 7. Measurement | Search Console and GA4 configured; field data pending | Mobile Lighthouse before/after publication: performance 67/97, accessibility 93/100, SEO 100/100; LCP 6.1s/2.1s, TBT 0ms/0ms, CLS 0/0. Single simulated lab runs, not field CWV or ranking results. Search Console URL-prefix property https://aloharesidence.net/ verified with an HTML file on 30 November 2026 after owner approval; sitemap resubmitted successfully. Reports are processing. Sitemap table still shows its previous 19 November read and five discovered pages; the updated seven-page sitemap awaits processing. GA4 property 566234700 and stream G-WGJYBRX3HD configured and published; consent and explicit page-view/lead handling added. Bing remains unverified. |
| 8. Maintenance | Partially complete | Intrinsic image dimensions, nosniff/referrer/frame headers added. Broader host-specific security review and genuine external profile verification remain. Optional AI guidance files are not required for this work. |

**Validation:** All 112 public release files match their live SHA-256 hashes. Seven canonical pages return HTTP 200; unknown paths/assets return HTTP 404; robots references the matching live sitemap. ESLint, production build, seven-page JavaScript-disabled SEO checks and responsive/navigation tests pass. The Contact form uses reCAPTCHA v2, loads the SDK on form focus, preserves input on failure and has accessible feedback. Mocked validation, CAPTCHA lifecycle and send scenarios pass. A human-completed live enquiry succeeded; EmailJS logged OK. Server checks rejected missing and invalid verification tokens.

**Current follow-up — 30 November 2026:** Repeated live checks passed for 23 responsive visits and the Residence/Amenities pages at 320, 390, 768 and 1440 pixels. Gallery keyboard navigation and exclusive feature expansion passed. Search Console URL Inspection reports the homepage and Residence page indexed. The homepage was successfully crawled by Googlebot smartphone on 30 November, with indexing allowed and the inspected URL selected as canonical. Sitemap submission shows Success, submitted 30 November, but its last-read date remains 19 November with five discovered pages. The aggregate indexing report is still processing. No resubmission was needed. Bing setup and GA4 enquiry-report review are excluded from the current follow-up at the owner's request. Commercial copy remains pending confirmed minimum terms, service inclusions, charges and booking/viewing arrangements.

The detailed recommendations below remain the original audit plan, with this table recording the implementation status.

## 1. Establish the verified property identity

**Priority:** High. **Type:** Quick win. **Effort:** Small after owner answers. **Findings:** F03–F05, F08.

Confirm the business model, official email, full international phone numbers, address/postcode and P.O. box. Confirm which facilities and equipment remain included. Keep unconfirmed values out of new offers, pricing and policy claims.

**Acceptance:** one agreed facts sheet; visible contact details and JSON-LD use the same information; P.O. box is not reused as a guessed postcode. This is the dependency for model-specific keywords and business-schema selection.

## 2. Centralise metadata and schema

**Priority:** High. **Type:** Quick win. **Effort:** Small–medium. **Findings:** F04, F09, F10.

Use a shared page registry and verified property definition. Align runtime metadata, prerender injection and sitemap output. Give the property a stable @id, connect page-specific WebPage/ContactPage objects, remove empty telephone/unsupported wellness-center claims, and use exact locality consistently. Use real profile URLs only when verified.

**Acceptance:** each page has one appropriate title, description and canonical in raw HTML and after navigation; local JSON-LD parses and describes visible, verified content. No fabricated ratings, availability or rich-result promises.

## 3. Expose every floor plan in initial HTML

**Priority:** High. **Type:** Strategic. **Effort:** Medium. **Finding:** F02.

Retain the existing interactive viewer. Add useful textual descriptions for Type A, Type B, three-bedroom and the four-bedroom penthouse using a comparison section or native disclosures with stable anchors. Distinguish layout options from current availability.

**Acceptance:** all four descriptions and relevant internal links can be extracted with JavaScript disabled; keyboard controls and mobile layout continue to work. Separate URLs are optional, and should only be created if each page is useful on its own.

## 4. Standardise production URLs and error responses

**Priority:** High. **Type:** Quick win / hosting. **Effort:** Small–medium. **Findings:** F06, F07, F11.

Choose HTTPS host and trailing-slash policy to match actual hosting. Align redirects, links, canonicals and sitemap. Serve genuine 404 responses for unknown URLs and missing files. Retain valid prerendered routes. Update lastmod only for real significant changes; omit uncertain dates.

**Acceptance:** every preferred route returns 200 directly; alternative forms redirect once to it; unknown paths return 404 and cannot advertise homepage metadata; sitemap URLs are final preferred routes. Test on LiteSpeed/cPanel, not only Vite preview.

## 5. Add practical answer-oriented content

**Priority:** Medium. **Type:** Strategic. **Effort:** Medium. **Findings:** F08, F09.

Add concise visible questions and answers about location, layout options, furnishings, kitchen equipment, parking, enquiry/viewing process and verified rental/stay/purchase conditions. Integrate them into the appropriate existing page. Use clear headings and a small comparison table where helpful; preserve the established design.

**Acceptance:** answers are accurate, useful, present in initial HTML and easy to find on phones. No fixed word-count quota, guaranteed PAA/snippet claim, commercial FAQ rich-result promise or general Speakable tactic.

## 6. Deploy and verify the reviewed build

**Priority:** High once steps 1–4 are ready. **Type:** Release. **Effort:** Small–medium. **Finding:** F01.

Back up the host, merge necessary server directives, upload the reviewed static output including .htaccess, then inspect live routes/metadata/schema/robots/sitemap. Resolve or explicitly track the existing reCAPTCHA navigation issue and verify live enquiries separately.

**Acceptance:** live content matches the reviewed build; no duplicate metadata; valid pages, assets and unknown routes have correct statuses. Pushing Git commits alone is not deployment evidence.

## 7. Measure search and enquiry outcomes

**Priority:** Medium. **Type:** Measurement. **Effort:** Small–medium with account access. **Finding:** I01.

Use authorised Search Console, Bing Webmaster Tools and analytics. Inspect indexing/canonicals, branded and relevant apartment queries, enquiry conversions and actual referral/citation evidence. Obtain PageSpeed/CrUX data when quota or account access permits.

**Acceptance:** establish a dated baseline with actual metrics. Report field LCP/INP/CLS separately from lab measurements. Do not invent a numerical SEO/AEO score or infer ranking loss from this audit.

## 8. Maintenance and optional enrichment

**Priority:** Low–medium. **Type:** Maintenance. **Findings:** I02, I03, P02, F12.

Reserve intrinsic dimensions for the two remaining floor-plan overview images; review tested hosting security policies; keep verified business profiles consistent; add genuine entity references where useful. Keep search crawler access deliberate and training policy separate. Optional llms.txt can be considered after the higher-impact work; it is not a Google AI eligibility requirement. No SearchAction work is needed for the retired Sitelinks Search Box.

## Decisions still needed

- Confirmed: serviced stays and long-term rentals. Email: info@aloharesidence.net.
- Remaining identity facts: ownership of displayed landline numbers, postcode and P.O. box. Country/area-code formatting is published.
- Current inclusions, minimum stay/term, additional charges, availability and viewing process?
- Authorised access to Search Console, Business Profile, Bing Webmaster Tools and analytics?

Technical SEO and confirmed stay-type content are published. Unconfirmed commercial/contact fields remain omitted from structured data. Search Console is verified; Google is processing the updated reports. Actual inbox receipt and unconfirmed business facts remain to be confirmed.

## Email and Analytics follow-up — 30 November 2026

- Inspected the signed-in GA4 account: its existing SDPl property is unrelated. Prepared a separate Aloha Residence property with Nepal time, NPR and Real Estate classification. Creation initially paused at Google's required employee-count range; the owner subsequently completed it, and the later publication update below records the installed stream.
- Inspected EmailJS's Aloha template and configured SMTP service. Corrected subject, From Name and body to use `fullName`, matching the website's actual field. Changed From Email from visitor-supplied `{{email}}` to the authenticated business SMTP sender `info@aloharesidence.net`; Reply-To remains `{{email}}`.
- A test to the owner's confirmed `info@alohainn.com` address failed with `412 SMTP: Can't send mail - all recipients were rejected: 550 No Such User Here`. Public MX points to this hosting server, cPanel detects local mail routing, and its mailbox list contains no alohainn.com mailbox. No DNS, routing or mailbox credentials were changed.
- Restored the template's original Gmail recipient while the owner chooses a permanent working business mailbox. A second, clearly labelled SMTP test returned `200 OK`. This is server acceptance, not verified inbox receipt or a complete live-browser enquiry test.
- EmailJS's reCAPTCHA V2 verification is disabled. Its template checkbox must remain off until matching v2 keys and a frontend v2 integration are ready; the existing v3 client token does not establish server-side protection.

## Business mailbox and GA4 publication

The owner selected existing info@aloharesidence.net. The website, metadata/schema and EmailJS recipient now use that address. A test to that mailbox returned 200 OK; user confirmation of inbox receipt remains pending. CAPTCHA v2 keys/frontend integration remain pending.

The owner completed the GA4 property-creation step. Created its Aloha Residence web stream and published optional consent-based measurement, with advertising features and automatic enhanced measurement disabled. Local checks passed for consent, navigation, SEO, enquiry mocks and 23 responsive layouts. Actual collection initially exposed duplicate initial page views; adding the global send_page_view:false command before bootstrap corrected the SDK behaviour in the live test. Current verification evidence is under design/review/. No visitor form fields are passed to Analytics.

Final live GA4 verification accepted exactly one initial page view and one client-navigation page view for G-WGJYBRX3HD. Query strings and fragments were omitted; referring origins are retained for acquisition attribution. Final archive: dist-aloha-analytics-2026-11-30-r3.zip. SMTP returned 200 OK for the selected info@aloharesidence.net recipient. These results establish collection/SMTP acceptance, not historical rankings, user inbox receipt or verified server-side CAPTCHA protection.

## reCAPTCHA v2 migration

Owner registered a v2 Checkbox key for aloharesidence.net, with origin verification enabled. Replaced the v3 client executor with a persistent explicit v2 loader and a per-form checkbox widget. The new public key is in the ignored build environment; no private reCAPTCHA secret was saved to source, build configuration or repository files. Payload now uses g-recaptcha-response. Tests pass for missing/expired responses, error recovery, fresh-token retries, success, delivery failure, long Unicode messages, navigation and compact 320px layout. The owner's secret entry in EmailJS and real server-side rejection/success checks remain pending.

Published the v2 client release and observed Google's actual checkbox on https://aloharesidence.net/contact/ with the registered site key, with no origin/type error. Six mocked contact scenarios and live static SEO checks passed. All public files match the release manifest. The private secret still needs owner entry in EmailJS before server verification can be declared complete.

## CAPTCHA verification complete — 30 November 2026

The owner entered the matching secret directly in EmailJS and saved the template. The live form displayed a successful human-completed enquiry, and EmailJS history recorded the Aloha Residence enquiry as OK. The configured live service is Gmail (service_ec3so6u); earlier SMTP-service checks were diagnostic tests. Direct tests against the configured live service returned HTTP 400 for both a missing token (g-recaptcha-response parameter not found) and an invalid token (invalid-input-response). End-to-end evidence is saved to design/review/captcha-e2e-verification.json. No private reCAPTCHA key was saved in repository or client files. CAPTCHA integration is complete; inbox receipt was not independently inspected.

## Contact design and landline formatting

Published a refined Contact layout with direct contacts before the form on mobile, a balanced desktop grid, higher-contrast labelled fields, resizable message input, feedback above the action and a map following the form on mobile. Global focus outline reduced from 3px/5px offset to 2px/2px; Contact inputs use a subtle green border/shadow. Landline display and links now include +977 and Lalitpur area code 1, including fax. Local lint/build, six mocked enquiry/CAPTCHA scenarios, seven raw-HTML SEO pages and 23 responsive site checks passed. Live labels and corrected links were checked. Existing verified CAPTCHA and consent logic were retained. Release: dist-aloha-contact-ui-2026-11-30.zip.
