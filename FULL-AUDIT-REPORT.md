# Aloha Residence — SEO and AEO audit

> **Implementation follow-up, 30 November 2026:** technical and content fixes are now in the local codebase. This report remains the original audit snapshot. See [ACTION-PLAN.md](ACTION-PLAN.md) for completed items and remaining owner/deployment/measurement requirements. Live deployment is still pending.

## A. Audit summary

**Date:** 30 November 2026, Asia/Bangkok. **Scope:** full-site audit of seven live pages at https://aloharesidence.net, the corresponding seven local production HTML files, React source, robots, sitemap, redirect/status probes, and mobile/desktop browser evidence. The installed `/Users/sharnamdhakhwa/.codex/skills/seo/SKILL.md` workflow was used, including its bundled checks, specialist reviews and findings verifier. No website implementation was changed by this audit.

**Overall assessment: needs improvement. Overall numeric score: insufficient data; score confidence: low.** No sitewide crawl blocker was confirmed. Live deployment is behind the local build; content accessibility, property identity and URL consistency need attention. A precise weighted score would conceal missing field-performance, indexing and query-level evidence.

**Business type:** residential property in Jawalakhel, Lalitpur, Nepal. Sales, long-term rental and serviced-stay positioning remain unconfirmed.

**Top three issues:** inconsistent official/property facts; three floor-plan descriptions missing from initial HTML; older live delivery with no JSON-LD in the audited raw responses.

**Top three opportunities:** centralise verified property facts and metadata; expose all four apartment layouts as useful textual content; add concise practical answers while retaining the established visual design.

This report identifies opportunities and implementation risks; it does not establish lost rankings, a penalty, current featured-snippet ownership or AI citation performance.

## B. Verified findings table

Severity uses the skill's Critical / Warning / Pass / Info labels. Priorities in the action plan additionally consider impact, effort and dependencies. There are no confirmed sitewide Critical findings in this sample.

| ID | Area / scope | Severity | Confidence | Finding | Evidence | Fix |
|---|---|---|---|---|---|---|
| F01 | Deployment — Live vs local | Warning | Confirmed | The public site is serving the earlier build. | Live homepage title is Aloha Residence - Luxury Apartments; local title names Jawalakhel, Lalitpur. All seven live raw responses have no JSON-LD, while five local core pages do. Live response Last-Modified is 28 January 2026. | Resolve verified-content issues, deploy the reviewed static build, then re-fetch live HTML and inspect representative URLs in Search Console. |
| F02 | Crawlable property content — Both | Warning | Confirmed | Three floor-plan descriptions are missing from the initial HTML. | Both local dist/layouts/index.html and live /layouts/ contain Type A description only. Type B, three-bedroom and four-bedroom descriptions are rendered only from current React state in LayoutViewer.jsx. | Keep the viewer and render all four descriptions in an accessible comparison or native disclosures with stable anchors. Use separate unit pages only if each has useful distinct content. |
| F03 | Entity/contact accuracy — Both | Warning | Confirmed | Contact details conflict across visible pages and structured data. | Legal pages say info@aloharesidence.net; other pages say info@alohainn.com. Local Contact schema says +97755522796 while visible links say +97755422796. Live footer has +975-prefixed links. | Owner confirms official email and international numbers; centralise them for Contact, footer, legal copy, schema and genuine business profiles. |
| F04 | Structured data — Local | Warning | Confirmed | Local pages describe the same property using disconnected and inconsistent entity types. | Home/Residence/Amenities use ApartmentComplex; Layouts/Contact use RealEstateAgent. No stable @id links them; Layouts emits telephone as an empty string. | Use one verified property @id and suitable WebPage/ContactPage nodes referencing it. Add a separate operator Organization only when supported. Remove empty values. Do not invent ratings, offers or prices. |
| F05 | Address accuracy — Local | Warning | Confirmed | The P.O. box identifier is also used as a postal code. | Home and Contact JSON-LD set postalCode to 7348; visible footer identifies P.O. Box 7348. | Confirm the actual postcode or omit postalCode. Retain P.O. box information separately if correct. |
| F06 | Canonical URLs — Both; server behaviour live | Warning | Confirmed | Preferred URL signals differ from server redirects. | Six live non-root routes redirect permanently to trailing-slash URLs, while page canonicals and sitemap locations omit the slash. www HTTPS also stays on www in the probe. | Choose one HTTPS hostname and path convention; align server redirects, canonicals, sitemap and internal links. Test on the actual LiteSpeed/cPanel host. |
| F07 | HTTP errors — Live; local fallback needs host verification | Warning | Confirmed | An unknown live route returns the homepage with HTTP 200. | The direct probe /this-page-does-not-exist-seo-audit returned HTTP 200 with homepage HTML. /llms.txt likewise returned HTML. | Return a genuine 404 page/status for unknown requests at the host; preserve valid prerendered routes. Local React noindex is helpful but not an HTTP status replacement. |
| F08 | Content and AEO — Both | Warning | Confirmed | Practical apartment answers and business positioning are incomplete. | No question-shaped headings in seven live and seven local documents. Copy does not establish sales vs serviced stays vs long-term rental, minimum stay, inclusions, charges or availability policy. | Add concise visible answers based on owner-confirmed policies. Start with location, layout options, furnishings, kitchen equipment, parking and viewing/enquiry process. |
| F09 | Metadata accuracy — Both | Warning | Confirmed | Some metadata overstates or generalises the visible property information. | Amenities descriptions mention wellness centers, while visible features identify a gym, garden and secure parking. Social/schema text often says Kathmandu although the stated locality is Jawalakhel, Lalitpur. | Use exact supported facilities and consistent locality; mention Kathmandu Valley context only where useful. Match markup to visible copy. |
| F10 | Metadata maintenance — Local source | Warning | Confirmed | Runtime and prerender metadata are maintained separately. | SEO props in the page components duplicate routeMeta in prerender-meta.js; separate schema objects repeat the property identity. | Use one reviewed metadata/property configuration for runtime rendering, static output and sitemap generation. |
| F11 | Sitemap maintenance — Both | Warning | Confirmed | The sitemap has old dates and redirected URL forms. | Live and public/sitemap.xml list five commercial URLs, all with lastmod 2026-01-26; non-root locations redirect to slash forms. | Generate canonical URLs from the page registry; update dates only for genuine significant changes or omit dates when provenance is unknown. Do not refresh dates on every build. |
| F12 | Image layout stability — Local | Warning | Confirmed | Two local floor-plan overview images lack intrinsic dimensions. | LayoutInfo.jsx renders floor-plan-overview.webp and top-view.webp without width/height; confirmed by local HTML extraction. | Add actual image dimensions or reserve matching aspect-ratio space; verify layout stability in a browser. |
| I01 | Performance measurement — Live | Info | Hypothesis | Current Core Web Vitals and PageSpeed scores are unknown. | The bundled pagespeed.py script returned Rate limited by Google API; performance_score is null and metrics are empty. | Collect PSI/CrUX with authorised quota or Search Console data. Separate lab measurements from real-user metrics. |
| I02 | Hosting hardening — Live | Info | Confirmed | The live header probe did not observe common security-hardening headers. | security_headers.py found HTTPS but no HSTS, CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy. | Review compatible policies on the host. Test CSP against Google Maps, reCAPTCHA and EmailJS; do not deploy a blanket policy blindly. |
| I03 | AI guidance files — Live | Info | Confirmed | No genuine llms.txt was found in the live response. | The endpoint returned HTTP 200 text/html with homepage content, so the script exists:true result is a false positive. | Fix unknown-route handling first. Consider an optional guide later only if it adds maintained, accurate information. |
| P01 | Crawlability — Live | Pass | Confirmed | Audited public pages are accessible and discoverable. | Seven live page requests succeeded; robots.txt allows the public pages, and the homepage internal-link check found no broken links in seven checked targets. | Keep public content crawlable; use Search Console to verify indexing after deployment. |
| P02 | AI crawler policy — Live and public/robots.txt | Pass | Confirmed | Search crawlers are allowed by the existing wildcard rules. | robots_checker and direct RobotFileParser checks permit Googlebot, OAI-SearchBot and PerplexityBot on /. Other AI/training agents inherit the same public allowance. | Keep search access intentional; decide training access independently. Explicit named rules are optional, not required. |
| P03 | Local HTML and mobile — Local | Pass | Confirmed | The local build improves initial content visibility and responsive presentation. | Local homepage has one H1, descriptive image alternatives/dimensions and crawlable links. Local Residence and Amenities headings are visible without JavaScript in prior functional checks. Browser probes at 390 and 1440px showed matching viewport/document width. | Preserve these improvements and rerun mobile/keyboard checks after changes. |

### SEO and AEO implications

- **SEO:** public retrieval and basic page discovery work. Standardise URLs and metadata, correct property semantics, and deploy the reviewed build before assessing the redesign's search effect.
- **AEO:** useful answers should be directly available as text. Existing location, furnishing and amenity information provides a base, but the actual commercial model and policies need confirmation. Question headings and comparison tables are useful presentation choices, not guarantees of answer boxes.
- **GEO / AI search:** initial HTML, clear entity identity and accurate self-contained answers are practical priorities. Search indexing, external authority and actual citations require separate evidence.
- **Schema:** local JSON-LD parses as JSON, but semantic accuracy remains an issue. An ApartmentComplex definition is not an automatic Google rich-result entitlement. The bundled regex validator is attribute-order-sensitive and silent when it misses blocks; structured-data conclusions here use BeautifulSoup/JSON extraction and direct source review, not that tool's exit code alone.
- **Images / UX:** the local version has responsive local derivatives, meaningful property photos and a native gallery. The live version still has duplicated hero image elements and many images without explicit dimensions. These observations identify implementation differences, not measured CLS failure.

### Safe answer-content examples

These examples use existing copy, not newly verified operating policies:

- **Where is Aloha Residence located?** Aloha Residence is in Jawalakhel, Lalitpur, Nepal. Add the verified address and directions link.
- **What floor-plan options are shown?** Two-bedroom Type A, two-bedroom Type B, three-bedroom and a four-bedroom penthouse. These are layout options, not a claim of current stock availability.
- **Are the residences furnished?** Existing copy describes fully furnished apartments with separate living areas and private balconies. Have the owner confirm the current offering.
- **What is included in the kitchen?** Existing copy lists a stove, refrigerator, microwave, toaster, electric hotpot, cookware, cutlery, crockery and glassware. Confirm before publishing this as an inclusion guarantee.
- **How can I enquire or arrange a visit?** Link to a verified contact channel and explain the actual process. Do not invent viewing hours, minimum stays or prices.

## C. Prioritised action plan

See [ACTION-PLAN.md](ACTION-PLAN.md) for execution order, effort, dependencies and acceptance checks. The proposed work retains the current design and restored Peaceful Living section.

## D. Unknowns and follow-ups

1. Confirm official international telephone numbers, email address and actual postcode; confirm whether 7348 is exclusively a P.O. box identifier.
2. Confirm sales/rental/serviced-stay model, minimum stay, furnishings/inclusions, extra charges, availability policy and viewing process.
3. Search Console ownership, indexed/canonical URLs, impressions, queries, snippets and enquiry conversions were not accessed. A verification meta tag is not proof of active ownership or monitoring.
4. Business Profile ownership, legitimate social profiles, external mentions, reviews and Knowledge Panel presence are unverified. Missing sameAs markup does not prove the profiles do not exist.
5. Current featured snippets, People Also Ask entries, Google AI/ChatGPT/Perplexity citations and keyword volumes are unknown. No platform-specific numerical readiness score is defensible from this sample.
6. Apache/LiteSpeed changes require host validation; local preview behaviour is not proof of production response codes or CDN/WAF access.

## Environment limitations and evidence quality

- The skill's `read_url_content` tool was not exposed; its bundled direct `fetch_page.py`, raw HTTPS requests and browser checks supplied the evidence.
- Python requests/BeautifulSoup dependencies were initially absent. They were installed into `/tmp/aloha-seo-venv`; project dependencies were not changed.
- PageSpeed returned a quota/rate-limit error. No LCP, INP, CLS or performance score is reported, and no repeated fallback loop was used.
- The installed reference freshness check flags files 200–296 days old. Its AEO/GEO text includes obsolete recommendations and unsupported numerical formulas. Current primary documentation overrides those recommendations.
- Script false positives excluded: lack of named AI-agent rules is not a block when wildcard access is allowed; HTTPS upgrading is not harmful mixed content; llms.txt HTTP 200 HTML is not a valid file; empty-text logo links can have accessible names; missing legal sitemap entries is not inherently a defect.
- The readability tool emits irrelevant generic ethical-hacking rewrite suggestions. Those suggestions and its thin-content ranking claim were discarded. Fixed word-count/title-length thresholds are editorial heuristics, not demonstrated ranking rules for this property.
- Security-header omissions are recorded as maintenance information, not a critical SEO ranking defect.
- The findings verifier deduplicates the supplied evidence-backed findings; it is not an independent external ranking or rich-results validator.

## Current primary guidance used to correct stale recommendations

- [Google AI features and websites](https://developers.google.com/search/docs/appearance/ai-features): foundational SEO applies; no special AI file or schema is required. Indexing and inclusion are not guaranteed.
- [Google structured-data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies): markup must represent the page accurately; valid markup does not guarantee search features.
- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap): use preferred canonical URLs and accurate modification dates; priority/changefreq are ignored.
- [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics): prerendering helps bots that cannot run JavaScript; error responses need appropriate handling.
- [Google retired Sitelinks Search Box](https://developers.google.com/search/blog/2024/10/sitelinks-search-box): do not add site search/SearchAction solely for that retired feature.
- [Google Speakable guidance](https://developers.google.com/search/docs/appearance/structured-data/speakable): its documented news/voice use is not a general apartment AEO tactic.
- [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots): OAI-SearchBot concerns search and GPTBot concerns model training; access decisions are independent.

No recommendation is made to fabricate Wikipedia entries, reviews, rankings, credentials, prices, location pages, FAQ rich-result eligibility or measured AI citations.

## Evidence inventory

Detailed local evidence is under `design/review/seo-audit/` (git-ignored review output):

- `technical-evidence.json`, `aeo-evidence.json`: direct live and local page inventories.
- `fetch_page.json`, `live-home.html`, `parse_html.json`: skill-backed homepage retrieval/parser evidence.
- `robots_checker.json`, `llms_txt_checker.json`, `redirect_checker.json`, `security_headers.json`, `broken_links.json`, `internal_links.json`, `social_meta.json`, `readability.json`, `article_seo.json`, `pagespeed.json`, `reference_freshness.json`: captured bundled script outputs, including limitations.
- `local-*-parse_html.json`, `local-*-validate_schema.json`: seven local page checks.
- `browser-evidence.json`, `live-390.png`, `live-1440.png`, `local-390.png`, `local-1440.png`: browser viewport and first-screen evidence.
- `aeo-review.md`, `technical-review.md`: specialist synthesis.
- `raw-findings.json`, `verified-findings.json`: input and deduplicated output from the skill's required findings verifier.

No HTML dashboard generator was run; there is no SEO-REPORT.html deliverable.
