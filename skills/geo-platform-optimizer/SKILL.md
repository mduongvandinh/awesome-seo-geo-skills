---
name: geo-platform-optimizer
description: >
  Platform-specific AI search optimization playbooks and scoring rubrics for
  Google AI Overviews / AI Mode, ChatGPT Web Search, Perplexity AI, Google
  Gemini, and Microsoft Bing Copilot. Use when optimizing a site or page for a
  specific AI answer engine or comparing why a page performs differently across
  AI platforms. Not for general site crawl audits (use seo-technical-audit).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "zubair-trabzada/geo-seo-claude, AgriciDaniel/claude-seo, coreyhaines31/marketingskills, boringmarketer/boring-marketing-skills"
---

# GEO Multi-Platform Optimizer

Each AI search engine uses a different retrieval index, ranking bias, freshness window, and citation display model. Optimize deliberately for the platforms where your buyers actually search.

## Cross-Platform Retrieval Matrix

| Platform | Primary Search Index | Key Crawler(s) | Dominant Citation Bias | Freshness Sensitivity |
|---|---|---|---|---|
| **Google AI Overviews / AI Mode** | Google Search + Query Fan-Out | `Googlebot` | Top organic rankings + E-E-A-T + structured answer passages | High for news/YMYL, medium for evergreen |
| **ChatGPT Web Search** | Bing + OAI Search Index + Third-Party Feeds | `OAI-SearchBot`, `GPTBot`, `Bingbot` | Authoritative third-party roundups, clear entity definitions, Reddit/media consensus, Wikipedia | Very high (live web search favors recent dates) |
| **Perplexity AI** | Independent Index + Live Retrieval | `PerplexityBot`, `Perplexity-User` | Data-dense, technical, well-cited passages with explicit inline statistics & comparisons | Very high (strongly rewards current-year data) |
| **Google Gemini** | Google Knowledge Graph + Search + YouTube | `Googlebot`, `Google-Extended` | Entity Graph coherence, YouTube transcripts, Google Business Profile, structured schema | High |
| **Bing Copilot** | Bing Index + IndexNow | `Bingbot` | Bing Webmaster health, IndexNow freshness, clean tables, LinkedIn/Microsoft ecosystem signals | High (IndexNow accelerates inclusion) |

## Platform-Specific Optimization Playbooks

### 1. Google AI Overviews (AIO) & AI Mode
- **Mechanism**: Uses **Query Fan-Out** — issues multiple background sub-queries and synthesizes sources that already clear Google's Helpful Content & E-E-A-T thresholds.
- **Checklist**:
  - Rank in the top 10–20 organically for core and sub-fan-out queries (classic SEO directly feeds AIO).
  - Place a concise 40–60 word direct answer right beneath question H2s, followed by structured depth.
  - Ensure `max-snippet` / `nosnippet` is NOT blocking extraction.
  - Provide strong `Article` / `Product` / `Organization` JSON-LD with visible author credentials and `dateModified`.
  - Include original images/diagrams (AIO increasingly surfaces multimodal cards).

### 2. ChatGPT Web Search
- **Mechanism**: Blends parametric model memory with live `OAI-SearchBot` retrieval; heavily cites consensus sources (comparison articles, G2/Capterra/reviews, Reddit threads, Wikipedia, official pricing/docs).
- **Checklist**:
  - Confirm `OAI-SearchBot` and `ChatGPT-User` are explicitly allowed in `robots.txt` and not WAF-challenged.
  - Publish transparent, factual **Pricing**, **Comparison (`X vs Y`)**, and **Documentation** pages in server-rendered HTML.
  - Build third-party consensus: earn mentions in reputable "Best [Category]" lists, community discussions (Reddit), and industry publications.
  - Eliminate entity ambiguity: state *"What [Brand] is"* in exact `Subject — Predicate — Object` form on the homepage and About page.

### 3. Perplexity AI
- **Mechanism**: Retrieval-heavy answer engine that rewards granular, quotable passages with numbered inline citations and drives some of the highest-intent AI referral clicks.
- **Checklist**:
  - Allow `PerplexityBot` and `Perplexity-User` with fast TTFB and zero JS wall.
  - Maximize **Statistical Density** and **Original Benchmarks** (Perplexity strongly favors pages with verifiable numbers, tables, and primary references).
  - Include explicit current-year freshness markers (updated benchmarks, changelogs, dated methodology notes).
  - Structure long guides with crisp H2/H3 anchors so Perplexity links deep to exact sections.

### 4. Google Gemini
- **Mechanism**: Deeply integrated with Google's Knowledge Graph, YouTube, Google Maps/GBP, and Shopping Graph.
- **Checklist**:
  - Align entity attributes identically across website JSON-LD (`sameAs`), Google Business Profile, YouTube channel About/descriptions, and Wikidata.
  - Publish YouTube explainers/demos with clean, accurate transcripts (YouTube mentions show one of the highest correlations with AI citations).
  - Keep `Google-Extended` allowed if you want maximum Gemini grounding coverage.

### 5. Microsoft Bing Copilot
- **Mechanism**: Relies on Bing Webmaster Tools indexation, IndexNow instant pings, and clean semantic markup.
- **Checklist**:
  - Verify site in Bing Webmaster Tools and implement **IndexNow** to push new/updated URLs immediately.
  - Ensure clean HTML tables, exact meta descriptions, and zero crawl errors for `Bingbot`.
  - Strengthen LinkedIn Company Page & executive thought leadership (high trust signal in Microsoft's ecosystem).

## Per-Platform Scoring Procedure (0–100)

For each target platform requested by the user, score 5 dimensions (20 pts each):
1. **Crawler & Index Eligibility** (20)
2. **Entity & Off-Site Consensus on Platform-Favored Sources** (20)
3. **Passage Extractability & Answer Structure** (20)
4. **Freshness, Proof & Statistical Density** (20)
5. **Technical / Schema / Multimodal Fit** (20)

## Output Format

```markdown
# Multi-Platform GEO Optimization Plan: <Brand / URL>

## Platform Readiness Matrix
| Platform | Score (/100) | Primary Bottleneck | #1 Leverage Move |
|---|---|---|---|
| Google AIO / AI Mode | | | |
| ChatGPT Search | | | |
| Perplexity AI | | | |
| Google Gemini | | | |
| Bing Copilot | | | |

## Top Cross-Platform Fixes (Lift All 5 Engines)
## Platform-Specific Tactical Actions
## Verification Plan (Prompt Set + GA4 AI Referral Tracking via `seo-live-data-mcp`)
```
