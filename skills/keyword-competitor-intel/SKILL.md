---
name: keyword-competitor-intel
description: >
  Conduct keyword research prioritized by Impact x Confidence and buyer funnel
  stage, competitive SEO/GEO gap analysis, SWOT & messaging differentiation,
  Alternative/Comparison page strategy, and high-converting Content Attack
  Briefs. Use when discovering keywords competitors missed, dissecting why
  competitors outrank or out-cite a brand, or planning content attack roadmaps.
  Not for raw technical crawling (use seo-technical-audit).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: research-intel
  upstream_sources: "aaron-he-zhu/aaron-marketing-skills, ericosiu/ai-marketing-skills, zubair-trabzada/ai-marketing-claude, boringmarketer/boring-marketing-skills, Ryze-AI-Adgent/open-seo-mcp-claude-skills, coreyhaines31/marketingskills"
---

# Keyword Research, Competitor Intel & Content Attack Briefs

Uncover high-intent search opportunities your competitors own (or completely missed), diagnose why winners rank and get cited, and convert findings into prioritized Content Attack Briefs.

## Data Honesty Rule

- If live keyword/SERP/GSC/MCP data is provided, calculate exact metrics from it.
- If running without a keyword tool, label demand/difficulty as `[QUALITATIVE ESTIMATE — VERIFY VOLUME IN GSC/KEYWORD TOOL]` and prioritize by **Buyer Intent × Commercial Value × Structural SERP Weaknesses** rather than invented monthly search volumes.

## Workflow 1: Buyer-Stage Keyword Research (Impact × Confidence)

1. **Map Seed Topics Across 4 Funnel Stages**:
   - **BOFU / Decision (Highest ROI first)**: `[brand] vs [competitor]`, `[competitor] alternatives`, `[category] pricing`, `best [category] for [use-case]`
   - **MOFU / Evaluation**: `how to choose [category]`, `[use-case] tools`, `[integration] + [tool]`
   - **TOFU / Problem-Aware**: `how to fix [pain]`, `[pain] checklist`, `why [problem] happens`
   - **AI Fan-Out / Conversational Questions**: Multi-clause questions buyers actually type into ChatGPT/Perplexity (mine real language via `social-audience-intel`).
2. **Prioritize Using Impact × Confidence Scoring**:
   - **Business Impact (1–5)**: Direct revenue relevance + buyer intent + AI citation leverage.
   - **Winnability / Confidence (1–5)**: SERP weakness (outdated posts, thin forums, mismatched page types, weak domain peers) + your brand's real proof/authority on the topic.
   - **Priority Score** = `Impact × Confidence` (max 25). Attack `16–25` opportunities before chasing vanity high-volume TOFU terms.

## Workflow 2: Competitive Intelligence & Teardown

Analyze 3–5 **real SERP & AI-citation competitors** (note: your SEO/GEO competitors often include media sites, directories, and subreddits, not just direct product rivals):
1. **Traffic & Content Architecture**: Which folders/hubs drive their organic visibility (`/compare/`, `/templates/`, `/guides/`, `/integrations/`, `/glossary/`)?
2. **SERP & AI-Citation Advantage**: Why does Google or ChatGPT pick them? (Comparison tables, original benchmarks, tool calculators, fresh dates, higher brand consensus, cleaner schema?)
3. **Messaging, Pricing & Review Mining**: Extract competitor positioning claims vs. recurring customer complaints (via `social-audience-intel` / public reviews) to find **unclaimed differentiation angles**.
4. **SWOT & "Steal-Worthy" Tactics**: List concrete structural tactics worth adapting ethically — and clear weaknesses where you can build a 10x better resource.

## Workflow 3: Alternative & Comparison Page Strategy

For SaaS/B2B/E-commerce, design honest, high-converting comparison pages:
- **Pages to Build**: `[Your Brand] vs [Competitor]`, `Best [Competitor] Alternatives`, `[Competitor A] vs [Competitor B]` (neutral 3rd-party analysis where you are an option).
- **Credibility Rule**: Acknowledge where the competitor is genuinely better (e.g., *"Choose X if you need Y; choose us if you need Z"*). Balanced comparison tables get cited far more often by AI engines than biased sales fluff.

## Workflow 4: Content Attack Brief (Ready for `seo-geo-content-writer`)

For each top-priority opportunity, produce an executable **Content Attack Brief**:
- Target Primary Keyword + Secondary / Query Fan-Out Sub-Queries
- Funnel Stage, Search Intent & Required Page Type (from live SERP winners)
- Top 3 Incumbent Weaknesses (exact gaps we will beat: stale data, no table, vague steps, missing edge cases)
- Required Information Gain Angle (what unique proof/benchmark/workflow makes ours un-copyable)
- Recommended H1/H2/H3 Skeleton + Internal Link Targets + Target Schema Type

## Output Format

```markdown
# Keyword & Competitor Intelligence Report: <Brand / Niche>

## Top Priority Opportunities (Impact × Confidence Matrix)
| Rank | Keyword / Topic | Funnel Stage | Page Type | Impact (1-5) | Confidence (1-5) | Score | Incumbent Weakness |

## Competitor Teardown Summary (Top 3–5 SERP/GEO Rivals)
## Steal-Worthy Tactics & Unclaimed Differentiation Angles
## Ready-to-Execute Content Attack Briefs (Top 3–5)
## Recommended Handoff
- Group into hubs → `site-architecture-clusters`
- Mine buyer quotes → `social-audience-intel`
- Draft top brief → `seo-geo-content-writer`
```
