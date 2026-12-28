# Nova 6
Static Next.js App Router site for Indian investor education and reviewed brokerage content. Node 24 LTS recommended. Run npm ci, then npm run dev for the full editorial preview at http://127.0.0.1:3000. Never enter real details in preview. No mail, authentication or trading services are connected.

- npm test: formula tests. npm run e2e: Playwright against the running editorial preview.
- npm run build: generates local image variants and a static out directory. npm run audit: inspect generated HTML and links. npm run check and npm run lint: type and code checks.
- [Cloudflare handoff](DEPLOYMENT.md) · [Review checklist](COMPLIANCE-CHECKLIST.md) · [Client inputs](CLIENT-INFORMATION-REQUIRED.md)
- [SEO](SEO-STRATEGY.md) · [Intent map](KEYWORD-MAPPING.md) · [Editorial calendar](CONTENT-PLAN.md)

Edit route rows, company settings and verified sources under src/config. Article metadata and lesson content live under src/content. MDX is evaluated as code at build time: use reviewed repository content only. Keep second-level headings unique and in the metadata order. Use a local articleN.svg at 800:380; the build produces AVIF and WebP variants.

# Nova6
