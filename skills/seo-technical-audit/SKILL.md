---
name: seo-technical-audit
description: >
  Conduct a complete technical SEO audit covering crawlability, indexability,
  Core Web Vitals (LCP, INP, CLS), JavaScript rendering, canonicals, redirects,
  XML sitemaps, URL hygiene, security headers, mobile experience, IndexNow, and
  site migration readiness. Use when auditing technical site health, diagnosing
  indexing/crawl issues, or planning a domain/URL migration. Not for copywriting
  or off-page link audits.
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: technical-seo
  upstream_sources: "AgriciDaniel/claude-seo, coreyhaines31/marketingskills, aaron-he-zhu/aaron-marketing-skills, zubair-trabzada/ai-marketing-claude"
---

# Technical SEO Audit

Diagnose and prioritize technical infrastructure issues that restrict search engine crawling, rendering, indexation, speed, and ranking stability.

## 9-Category Technical Audit Framework

### 1. Crawlability (15%)
- `robots.txt`: Reachable (`200`), valid syntax, no unintentional `Disallow` on CSS/JS/money pages, references canonical `Sitemap:`.
- Crawl budget traps: Uncontrolled faceted/filter parameters, infinite calendar/pagination loops, session IDs in URLs, internal search pages left crawlable.
- Internal status codes: Zero `5xx` errors, broken internal `4xx` links eliminated, redirect chains compressed to single `301` hops (no redirect loops).
- Orphan pages: Important pages reachable within `<= 3–4` clicks from homepage.

### 2. Indexability (20%)
- Meta robots & `X-Robots-Tag`: No accidental `noindex` on production pages or staging-to-prod leaks.
- Canonical tags: Self-referencing absolute HTTPS canonicals on every indexable page; canonical matches `sitemap.xml` URL; no canonical pointing to `404`/`3xx`/`noindex`.
- XML Sitemaps: Valid XML, `< 50,000` URLs per file, contains ONLY `200 OK` indexable canonical URLs, accurate `<lastmod>` dates (not fake daily timestamps).
- Duplicate/thin index bloat: `http/https`, `www/non-www`, trailing-slash normalization enforced with consistent `301` redirects.

### 3. JavaScript Rendering & Hydration (15%)
- Compare **raw HTML** (`curl`/view-source) vs **rendered DOM**:
  - Are H1, main body text, internal links (`<a href>`), canonicals, and JSON-LD present in initial SSR/SSG HTML?
  - Are links implemented with real `<a href>` (not `onClick` divs)?
  - Are lazy-loaded images using native `loading="lazy"` (never lazy-loading the hero LCP image!)?

### 4. Core Web Vitals & Performance (15%)
Use current CWV thresholds (**INP replaced FID**):
- **LCP (Largest Contentful Paint)**: Good `<= 2.5s` | Needs Improvement `2.5–4.0s` | Poor `> 4.0s`
- **INP (Interaction to Next Paint)**: Good `<= 200ms` | Needs Improvement `200–500ms` | Poor `> 500ms`
- **CLS (Cumulative Layout Shift)**: Good `<= 0.1` | Needs Improvement `0.1–0.25` | Poor `> 0.25`
- **TTFB**: Target `< 800ms` (CDN caching, HTTP/2 or HTTP/3, Brotli compression).
- Check hero image preload (`fetchpriority="high"`), explicit `width`/`height` dimensions, font `font-display: swap`, and third-party script main-thread blocking.

### 5. URL Architecture & Hygiene (10%)
- Clean, lowercase, hyphen-separated, readable slugs (`/guides/technical-seo` not `/p?id=4829`).
- Consistent trailing slash policy across internal links, canonicals, and sitemaps.
- Shallow logical depth matching topic clusters (`site-architecture-clusters`).

### 6. Mobile & Page Experience (10%)
- Responsive viewport `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Mobile-first parity: identical primary content, internal links, and structured data on mobile and desktop.
- No intrusive interstitials blocking content on entry; tap targets spaced cleanly.

### 7. Security & Trust Headers (5%)
- Valid HTTPS everywhere with HSTS (`Strict-Transport-Security`), zero mixed-content assets.
- Recommended headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Content-Security-Policy` / `X-Frame-Options`.

### 8. Structured Data & IndexNow (5%)
- Baseline valid JSON-LD presence (hand off deep markup to `schema-structured-data`).
- **IndexNow Protocol**: Check `/<key>.txt` verification and automated pings to Bing/Yandex/Seznam for faster indexing & Copilot freshness.

### 9. Site Migration Gate (When Migrating Domain / CMS / URL Structure)
Run this pre-launch & launch-day checklist whenever URLs or infrastructure change:
1. Capture full pre-migration baseline (`seo-drift-monitor`).
2. Build 1:1 URL redirect map (every old URL → exact semantic successor via `301`, never blanket-redirecting everything to homepage).
3. Update all internal links, canonicals, hreflang, and sitemaps to final destination URLs.
4. Remove staging `noindex` / HTTP Basic Auth on go-live; verify `robots.txt` immediately.
5. Submit new sitemaps in GSC & Bing Webmaster Tools; monitor `404`/`5xx` logs daily for 14 days.

## Execution Rules

- **Verify before claiming**: Inspect actual HTML, headers, `robots.txt`, and `sitemap.xml` when fetch tools or local codebase files are available. Never assume CWV field scores from HTML alone — mark field CWV as `[REQUIRES CRUX / PSI / GSC]` if not measured.
- **Pair every finding with a concrete fix**: Specify exact file, config snippet (Nginx/Cloudflare/Next.js/HTML), and expected impact.

## Output Format

```markdown
# Technical SEO Audit: <Domain / Repo>

## Technical Health Score: <XX/100 or PARTIAL>
| Category | Weight | Score / Status | Evidence |

## P0 — Critical (Fix Immediately: Crawl/Index Blockers)
## P1 — High Priority (Fix Within 7–14 Days)
## P2 — Medium Priority (Fix Within 30 Days)
## Implementation Snippets & Verification Commands
## Recommended Next Skill
- Schema validation → `schema-structured-data`
- AI bots & llms.txt → `geo-crawlers-llms`
- Save regression baseline → `seo-drift-monitor`
```
