# Cloudflare Pages • static handoff

## GA4 and indexing checks

The shared layout enables G-1MVE9ZEJ0C only on https://nova6.in in production builds after an explicit footer opt-in. No Worker code or server secrets are required. Serve the same out directory with Workers Static Assets using extensionless HTML and a 404 page, not an SPA fallback.

In the GA4 web stream, disable Enhanced Measurement (especially history page changes, outbound clicks, forms, site search and downloads) and automatic user-provided data collection. Do not inject a second Google tag via Cloudflare or GTM. The site sends manual page_view, navigation (placement only), calculator_use (once per tool per page), outbound_click (hostname only) and enquiry_click (email intent only). Keep Google signals and advertising features off. Review analytics consent text, retention and privacy contacts with the client.

Mark generate_lead as a key event. Only a future successful delivery callback should dispatch nova6:enquiry-confirmed on document with detail.receiptId set to a unique opaque receipt. The receipt is used for in-memory deduplication only. Never dispatch from form validation or an email click. There is currently no delivery endpoint.

Run node tests/analytics.mjs after npm run build. This intercepts requests locally, not a GA property test. After authorised deployment verify one page_view per navigation in Tag Assistant and check Realtime. Decline and withdrawal should leave no further GA requests.

Static builds allow crawling so Google can read per-page directives. Only approved education paths receive index,follow and sitemap entries. In src/config/compliance.json list each reviewed path in approvedRoutes (use "/" for home and no leading slash elsewhere). An empty list means no indexable education URLs. Never submit an empty sitemap. Approve chennai, ta/chennai and hi/chennai individually after language review. Canonicals are self-referencing; reciprocal alternates appear when two or more versions are approved. Only set publicOffice.verified after confirming a customer-facing location, postal details and business eligibility. Check X-Robots-Tag and Cloudflare access rules after deployment.

No hosting account, domain or deployment was changed. Use [Cloudflare’s static Next.js guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/). Do not use the SSR preset or a Workers adapter.

1. Use a clean checkout and Node 24 LTS with npm ci. The development server (npm run dev) shows all routes, including draft articles and the non-sending form.
2. Without PUBLIC_RELEASE, npm run build exports educational pages only. Approval of an educational route does not authorise brokerage advertising. Development builds block crawling and indexing.
3. For a reviewed release, complete [client inputs](CLIENT-INFORMATION-REQUIRED.md), set approved and list **every** permitted path without a leading slash in approvedRoutes, including parent hubs, legal pages and referenced destinations. Include calculators if individual tools are enabled. Home is automatic. Use npm run launch to check required values. This does not publish. For blog articles, approve blog and separately mark reviewed posts published with author, reviewer and ISO dates.
4. Only after full sign-off set PUBLIC_RELEASE=true for the commercial release build and audit. The supplied public Search Console verification tag is in the shared layout. Keep preview environments separate. No keys, SMTP or payment settings are required.
5. Pages project root: repository root. Build command: npm run build && npm run audit. Output: out. No server process, runtime API routes, custom redirects or image service. Upload only that directory. Keep the top-level 404.html and all generated assets. Pages resolves extensionless paths to HTML. Do not add an SPA fallback.
6. Check /, /learn/investing, an approved nested tool, an unknown URL (404), /manifest.webmanifest, /robots.txt and /sitemap.xml. Inspect canonical host https://nova6.in, crawl permission, social.png, mobile nav, approved contacts and all external portals. Check PageSpeed, Google Rich Results Test and Search Console URL inspection before submitting the sitemap. Verify field Core Web Vitals after sufficient traffic.
7. Roll back to the previously approved artifact if smoke tests fail. Rebuild after any tariff, content, review or configuration change.
