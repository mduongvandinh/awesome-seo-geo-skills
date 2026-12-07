---
name: geo-audit
description: >
  Run a comprehensive Generative Engine Optimization (GEO) and Answer Engine
  Optimization (AEO) audit for ChatGPT Search, Perplexity, Google AI Overviews,
  AI Mode, Gemini, and Claude. Evaluates Share of Model over observed answers,
  citability, AI crawler access, llms.txt, structured entities, brand mentions,
  and Princeton GEO signals. Use when auditing AI search visibility or diagnosing
  why competitors get cited instead of a target brand. Not for classic crawl-only
  technical SEO audits (use seo-technical-audit).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "zubair-trabzada/geo-seo-claude, AgriciDaniel/claude-seo, Auriti-Labs/geo-optimizer-skill, boringmarketer/boring-marketing-skills, coreyhaines31/marketingskills, Ryze-AI-Adgent/open-seo-mcp-claude-skills"
---

# GEO / AEO Comprehensive Audit

Audit how effectively a website and brand are discovered, understood, trusted, and cited by generative AI answer engines — grounded in observed evidence rather than guesswork.

## Core Principles

1. **Brand Mentions & Entity Consensus Outweigh Raw Backlinks**: Across AI search engines, third-party brand mentions (YouTube, Reddit, Wikipedia/Wikidata, authoritative industry roundups, LinkedIn) correlate more strongly with AI citations than traditional link volume alone.
2. **Measure Real Answers & Real Referrals**: Distinguish between *observed prompt answers* (Share of Model), *actual GA4 AI referral traffic* (via `seo-live-data-mcp`), and *on-page readiness signals*. Never invent citation rates you did not observe.
3. **Query Fan-Out Reality**: AI engines decompose a single user question into 4–8 sub-queries (definitions, comparisons, pricing, pros/cons, constraints, recency) and synthesize passages from multiple sources.

## Audit Workflow

### Phase 1: Technical AI Accessibility (20% Weight)
- Fetch `robots.txt` and classify access for Tier 1 search bots (`OAI-SearchBot`, `GPTBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Googlebot`), Tier 2 ecosystem (`Google-Extended`, `Applebot-Extended`, `Amazonbot`), and training-only crawlers. (Hand off deep fixes to `geo-crawlers-llms`.)
- Verify primary content renders in server-side HTML (most AI crawlers do not execute complex client-side JS hydration).
- Check `/llms.txt` and `/llms-full.txt` presence and validity, plus real HTTP 404 behavior (catch-all 200 SPAs break AI discovery).
- Check WAF/Cloudflare behavior for unintentional AI bot blocking or CAPTCHA walls.

### Phase 2: Citability & Princeton GEO Signals (25% Weight)
Evaluate key landing/money/informational pages against the **Princeton GEO research levers** (proven +30–40% visibility lift) and passage extractability (hand off deep rewrites to `geo-citability`):
- **Answer-first blocks**: 130–170 word self-contained answer passages directly under question/topic H2s.
- **Statistics & verifiable data**: Specific numbers, dates, percentages, and sample sizes with named sources.
- **Authoritative citations & quotations**: Outbound citations to primary standards, studies, or named experts.
- **Fluency & domain vocabulary**: Clear, scannable tables, definitions, and comparison matrices without fluff.

### Phase 3: Structural Readability & Entity Schema (20% Weight)
- Inspect JSON-LD (`Organization`, `Person`, `Product`, `SoftwareApplication`, `LocalBusiness`, `Article`) with `sameAs` links tying the brand to Wikipedia, Wikidata, LinkedIn, GitHub, Crunchbase, and YouTube.
- Verify clear heading hierarchy (`H1` → `H2` → `H3`), semantic HTML tables, and visible author/publication/updated timestamps.
- Ensure factual claims (pricing, specs, service areas, hours) are consistent across the site and third-party profiles.

### Phase 4: Observed Share of Model & Wrong-Facts Check (20% Weight)
When web search or user-supplied AI answers are available:
1. Build a **10–20 buyer question set** across 4 intents:
   - Category discovery ("best [category] for [use case]")
   - Direct comparison ("[brand] vs [competitor]")
   - Problem/how-to ("[problem] solution")
   - Brand & trust verification ("is [brand] legit / pricing / reviews")
2. Record for each observed answer:
   - Mentioned? (Yes / No / Rank position)
   - Cited with URL? (Yes / No / Which page)
   - Sentiment & accuracy — flag any **Wrong Facts** (outdated pricing, wrong features, wrong service area, confused entity).
3. Diagnose **why winners win**: inspect the top 3 cited competitor URLs and note what they have that the target lacks (comparison table, original benchmark, Reddit consensus, schema, fresher date, clearer entity definition).

### Phase 5: Off-Site Brand Authority & Multi-Modal Proof (15% Weight)
- Assess brand entity footprint across YouTube, Reddit, Wikipedia/Wikidata, LinkedIn, G2/Trustpilot/Google Reviews, and industry lists (deep audit via `geo-brand-authority`).
- Check multi-modal assets (original charts, comparison diagrams, transcripts, product screenshots with descriptive alt text).

## GEO Readiness Scoring Rubric (0–100)

| Pillar | Weight | 80–100 (Strong) | 50–79 (Partial) | 0–49 (Weak / Blocked) |
|---|---|---|---|---|
| AI Citability & Princeton Signals | 25% | Self-contained answers, original stats, cited sources | Good prose, lacks extractable data blocks | Generic marketing copy, no proof |
| Technical & AI Crawler Access | 20% | SSR HTML, Tier 1 bots allowed, valid `llms.txt` | Crawlable, minor JS/header gaps | Blocked in `robots.txt` / WAF / CSR-only |
| Structural & Entity Schema | 20% | Valid JSON-LD `@graph` + `sameAs`, clean HTML | Basic schema, missing entity links | Missing/broken schema, messy DOM |
| Off-Site Brand & Authority | 20% | Strong multi-platform consensus & reviews | Present on 1–2 platforms | Invisible off-site / entity ambiguity |
| Platform Readiness & Multi-Modal | 15% | Tuned for AIO, ChatGPT, Perplexity + visuals | Generic SEO only | No visuals, stale dates, poor UX |

*If Share of Model was not live-tested, report the on-page readiness score separately and mark Share of Model as `NOT MEASURED — REQUIRES LIVE PROMPT SAMPLING OR GA4 REFERRAL DATA`.*

## Output Format

```markdown
# GEO / AEO Audit Report: <Brand / URL>

## Executive Score: <XX/100> (Readiness) | Share of Model: <X% or NOT MEASURED>
- Biggest Visibility Blocker: <one clear sentence>
- Fast-Win Opportunity: <highest leverage fix>

## Pillar Breakdown Table
| Pillar | Weight | Score | Evidence Status | Top Gap |

## AI Crawler & Discovery Status
## Wrong Facts / Entity Drift Found (if observed)
## Why Cited Competitors Win
## Prioritized Fix Plan (P0 / P1 / P2)
## Recommended Handoff Skills
- Crawler/llms.txt fixes → `geo-crawlers-llms`
- Passage rewrites → `geo-citability`
- Platform-specific tuning → `geo-platform-optimizer`
- Off-site consensus → `geo-brand-authority`
- GA4 real AI traffic → `seo-live-data-mcp`
```
