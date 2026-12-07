---
name: seo-drift-monitor
description: >
  "Git for SEO": capture structured baselines of SEO- and GEO-critical elements
  across pages, diff current deployments against baselines, classify regressions
  by severity (Critical/High/Medium/Info), and triage post-deploy or traffic-drop
  incidents. Use when setting up pre/post-deploy SEO regression checks, auditing
  what changed on a page, or investigating sudden ranking/indexing drops. Not
  for initial greenfield keyword research.
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: technical-seo
  upstream_sources: "AgriciDaniel/claude-seo, Ryze-AI-Adgent/open-seo-mcp-claude-skills"
---

# SEO Drift Monitor ("Git for SEO")

Catch silent SEO and GEO regressions before they tank organic traffic by capturing deterministic snapshots, diffing page elements across deploys, and prioritizing breakages by severity.

## Operating Modes

| Mode | When to Use |
|---|---|
| **Baseline** | Before a site release, redesign, CMS migration, or as a weekly checkpoint |
| **Compare / Diff** | Right after deploy (staging vs prod, or prod today vs saved baseline) |
| **Incident Triage** | When organic clicks, indexation, or AI citations drop unexpectedly |

## What to Capture Per URL Snapshot

Store snapshots in a lightweight JSON file (e.g., `.seo-baselines/<YYYY-MM-DD>.json`) capturing:
1. **HTTP & Routing**: Final status code (`200`, `301`, `404`, `5xx`), redirect chain hops, `X-Robots-Tag`, `Content-Type`.
2. **Crawl & Index Directives**: `robots.txt` rules (standard + Tier 1 AI bots), `<meta name="robots">`, `<link rel="canonical">`, `hreflang` alternates.
3. **On-Page Core**: `<title>` (text + length), `<meta name="description">`, `<h1>` count & text, `<h2>` outline, main body word count.
4. **Structured Data & Discovery**: Parsed JSON-LD `@type` list & key properties, `llms.txt` status/hash, `sitemap.xml` URL count.
5. **Links & Media**: Internal link count, broken internal links, image count & missing `alt` count, hero image loading attribute.
6. **Rendering Parity**: Raw SSR HTML main text word count (detects accidental switch to empty CSR shell).

## Drift Severity Classification

| Severity | Regressions That Trigger It | Required Action |
|---|---|---|
| **P0 — CRITICAL (Rollback / Hotfix Now)** | `200` → `4xx`/`5xx`; accidental `noindex`; `robots.txt` blocking `/` or Tier 1 AI bots; canonical flipped to wrong domain/URL; SSR content vanished (word count dropped `> 60%`); broken redirect loop | Block deploy or rollback immediately |
| **P1 — HIGH (Fix Within 24–48h)** | `<title>` or `<h1>` wiped/duplicated; JSON-LD removed or syntax-broken; `hreflang` return tags broken; `llms.txt` broken/404; redirect chain added; hero image switched to `loading="lazy"` | Ship targeted hotfix |
| **P2 — MEDIUM (Fix Within 1 Week)** | Meta description missing/truncated; `<h2>` structure degraded; word count dropped 25–60%; internal link count dropped `> 30%`; `dateModified` accidentally stripped | Schedule in next sprint |
| **INFO** | Intentional copy updates, minor meta tweaks, added schema enhancements | Log and accept as new baseline |

## Workflow: Pre/Post Deployment Check

1. **Select Critical URL Set (10–30 templates)**: Homepage, top 5 traffic/revenue pages, 1 page per template type (blog, product, category, docs, pricing, comparison), plus `/robots.txt`, `/sitemap.xml`, `/llms.txt`.
2. **Capture Pre-Deploy Baseline**: Record exact fields above (via local dev/staging build, HTML files, or live fetch).
3. **Run Post-Deploy Diff**: Compare every field against baseline; suppress noisy dynamic tokens (CSRF nonces, analytics timestamps, build hashes).
4. **Generate Actionable Diff Report**: Show `Baseline → Current` side-by-side for every P0/P1 change, identify the likely code commit/template causing it, and provide the exact fix.

## Workflow: Traffic-Drop Triage

When a user reports *"organic traffic dropped"*:
1. **Isolate Scope**: Site-wide vs. single folder/template vs. single URL; Google Search vs. AI referrals (`seo-live-data-mcp`).
2. **Check Technical Drift First**: Run a diff on `robots.txt`, canonicals, `noindex`, status codes, rendering parity, and template changes around the drop date.
3. **Separate Ranking Drop vs. CTR Drop**:
   - Position stable, CTR dropped → SERP feature/AI Overview takeover or title/snippet change (`geo-audit` / `sxo-intent-optimizer`).
   - Position dropped across many queries → Technical regression, core update / E-E-A-T demotion (`content-quality-eeat`), or stronger competitor (`keyword-competitor-intel`).

## Output Format

```markdown
# SEO Drift Report: <Site / Release>
- Baseline: <date/ref> → Current: <date/ref>
- URLs Checked: <N> | Verdict: <PASS / WARN / BLOCK DEPLOY>

## Summary Counts
- P0 Critical: <N> | P1 High: <N> | P2 Medium: <N> | Info: <N>

## Detailed Regressions
| Severity | URL | Element | Baseline | Current | Likely Cause & Fix |

## Next Action
```
