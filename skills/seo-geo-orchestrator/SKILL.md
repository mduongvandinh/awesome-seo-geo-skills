---
name: seo-geo-orchestrator
description: >
  Master router and workflow orchestrator for SEO, GEO/AEO, AI search visibility,
  agentic web readiness, content creation, E-E-A-T auditing, humanization, and
  competitive/social search research. Use when the user gives a broad request
  like "audit my website SEO & GEO", "build an AI search strategy", or "why did
  traffic drop" and you need to pick and sequence the right specialized skills.
  Not for narrow single-topic requests when a specific skill already fits directly.
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: orchestrator
  upstream_sources: "AgriciDaniel/claude-seo, zubair-trabzada/geo-seo-claude, aaron-he-zhu/aaron-marketing-skills, coreyhaines31/marketingskills, boringmarketer/boring-marketing-skills"
---

# SEO & GEO Master Orchestrator

Coordinate full-stack traditional search (SEO) and generative AI search (GEO/AEO/Agentic Web) workflows across specialized skills without overlapping or bloating context.

## Core Operating Rules

1. **Honest Measurement Gate**: Never fabricate traffic numbers, Domain Rating, search volumes, or AI citation scores. If live crawl/API/MCP data is unavailable, label each item `[MEASURED]`, `[ESTIMATED FROM PAGE]`, or `[REQUIRES LIVE DATA]`.
2. **Detect Business Archetype First**: Classify the site before selecting checks — `SaaS / B2B`, `E-commerce / Catalog`, `Local Service Business`, `Publisher / Media`, `Marketplace / Directory`, or `Developer Docs / API`.
3. **Prioritize P0 Before Polish**: Always surface crawl blocks, indexation breaks, AI bot blocks, and severe trust/E-E-A-T defects before micro-optimizations.
4. **Progressive Skill Routing**: Load only the 1–4 specialized skills required for the user's goal. Do not run all 22 skills blindly.

## Intent-to-Skill Routing Matrix

| User Goal / Symptom | Primary Skill(s) | Follow-Up / Handoff Skill(s) |
|---|---|---|
| Full SEO + GEO website audit | `geo-audit` + `seo-technical-audit` | `schema-structured-data`, `content-quality-eeat`, `geo-crawlers-llms` |
| Invisible in ChatGPT / Perplexity / AI Overviews | `geo-audit` + `geo-platform-optimizer` | `geo-citability`, `geo-crawlers-llms`, `geo-brand-authority` |
| Prepare site for AI browsing agents / WebMCP | `agentic-web-readiness` | `geo-crawlers-llms`, `seo-technical-audit` |
| Write a ranking + AI-cited article | `seo-geo-content-writer` | `humanizer-ai-cleanup`, `content-quality-eeat`, `schema-structured-data` |
| Remove AI writing tells from draft | `humanizer-ai-cleanup` | `content-quality-eeat` |
| Page ranks poorly despite good technicals | `sxo-intent-optimizer` | `content-quality-eeat`, `keyword-competitor-intel` |
| Plan content clusters / site hierarchy | `site-architecture-clusters` | `keyword-competitor-intel`, `seo-geo-content-writer` |
| Build pages at scale (locations, integrations, comparisons) | `programmatic-seo` | `schema-structured-data`, `seo-technical-audit` |
| Traffic dropped after deploy or Google update | `seo-drift-monitor` + `seo-technical-audit` | `seo-live-data-mcp`, `content-quality-eeat` |
| Local business / Google Maps / GBP | `local-seo-gbp` | `schema-structured-data`, `geo-audit` |
| Online store or multi-language site | `ecommerce-intl-seo` | `schema-structured-data`, `seo-technical-audit` |
| Link profile, toxic links, off-page authority | `backlinks-link-building` + `geo-brand-authority` | `keyword-competitor-intel` |
| Keyword gaps, competitor teardown, attack briefs | `keyword-competitor-intel` | `social-audience-intel`, `site-architecture-clusters` |
| Mine buyer language, Reddit/YouTube/TikTok signals | `social-audience-intel` | `seo-geo-content-writer`, `geo-brand-authority` |
| Analyze real GSC / GA4 / AI referral data via MCP | `seo-live-data-mcp` | `seo-drift-monitor`, `geo-audit` |

## Standard Multi-Skill Workflows

### Workflow A: Full AI-Era Site Audit (SEO + GEO)
1. **Discovery & Archetype**: Inspect homepage, `robots.txt`, `sitemap.xml`, `llms.txt`, and 3–5 representative URLs.
2. **Parallel Audit Tracks** (run in parallel if your agent supports subagents, else sequentially):
   - Technical & Indexation → `seo-technical-audit`
   - AI Crawlers, `llms.txt` & Agentic Readiness → `geo-crawlers-llms` + `agentic-web-readiness`
   - Citability & Platform GEO → `geo-citability` + `geo-platform-optimizer`
   - Schema & Entity Graph → `schema-structured-data`
   - Content & E-E-A-T Gate → `content-quality-eeat`
   - Off-Site Brand & Backlink Signals → `geo-brand-authority` + `backlinks-link-building`
3. **Unified Scoring Synthesis**:
   - **SEO Health Score (0–100)**: Technical (25%), Content/E-E-A-T (25%), On-Page/SXO (20%), Schema (10%), Architecture/Links (20%).
   - **GEO Readiness Score (0–100)**: Citability (25%), AI Crawler & Agent Access (20%), Brand & Off-Site Authority (20%), Structural/Entity Schema (20%), Multi-Platform Optimization (15%).
4. **Action Plan**: Group fixes into **P0 Critical (Fix Immediately)**, **P1 High Impact (7–14 Days)**, and **P2 Strategic (30–90 Days)** with exact file/page targets and effort-vs-impact tags.

### Workflow B: Zero-to-Cited Content Pipeline
1. `keyword-competitor-intel` + `social-audience-intel` → uncover query fan-out, real buyer phrasing, and competitor gaps.
2. `site-architecture-clusters` → assign hub/spoke placement and internal link targets.
3. `seo-geo-content-writer` → draft with classic on-page + GEO citation blocks.
4. `humanizer-ai-cleanup` → strip AI tells and invisible watermarks while preserving voice.
5. `content-quality-eeat` → run CORE-EEAT & Expert Panel 90+ publish gate.
6. `schema-structured-data` → generate validated JSON-LD for the page.

### Workflow C: Traffic Drop & Regression Triage
1. `seo-live-data-mcp` (if GSC/GA4 connected) → isolate decaying pages, CTR drops vs position drops, and AI referral shifts.
2. `seo-drift-monitor` → diff current HTML, canonicals, robots, titles, and schema against baseline.
3. `seo-technical-audit` → verify rendering, status codes, Core Web Vitals (INP/LCP/CLS), and indexing.
4. `sxo-intent-optimizer` + `content-quality-eeat` → check for SERP intent shifts or E-E-A-T demotions.

## Standard Executive Output Format

```markdown
# SEO & GEO Assessment: <Site / Topic>
- Business Archetype: <type>
- Evidence Basis: <measured tools / live fetch / page inspection>
- SEO Health Score: <XX/100 or INSUFFICIENT DATA>
- GEO Readiness Score: <XX/100 or INSUFFICIENT DATA>

## Executive Diagnosis (Top 3 Bottlenecks)
## P0 — Fix Immediately (Blockers)
## P1 — High Impact (Next 14 Days)
## P2 — Strategic Growth (30–90 Days)
## Recommended Next Skill Handoff
```

## Upstream Knowledge Mapping

If you need raw original instructions from a specific upstream repository (for example, vendor-specific extensions in `AgriciDaniel/claude-seo` or MCP scripts in `Ryze-AI-Adgent/open-seo-mcp-claude-skills`), consult `registry/sources.json` or run `node scripts/sync-upstream.mjs list`.
