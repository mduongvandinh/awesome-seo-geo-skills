---
name: backlinks-link-building
description: >
  Audit backlink profiles (referring domain quality, anchor text distribution,
  toxic/spam signals, competitor link gaps, disavow eligibility) and design safe,
  high-leverage link building and AI-citation outreach campaigns. Enforces strict
  honest-data validation gates (never invent DR/DA or backlink counts) and clear
  Google spam-policy risk guidance. Use when analyzing off-page links or planning
  link acquisition. Not for unlinked social/brand mentions alone (use
  geo-brand-authority).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: specialty-seo
  upstream_sources: "AgriciDaniel/claude-seo, coreyhaines31/marketingskills, Ryze-AI-Adgent/open-seo-mcp-claude-skills"
---

# Backlink Profile Audit & Safe Link Building Loop

Evaluate link profiles honestly using verified data and build authoritative links and citations that lift both organic Google rankings and AI engine recommendations.

## Mandatory Honest-Data Gate

**MUST NOT score what you did not measure.**
- If the user provides exports/MCP data (Ahrefs, Semrush, DataForSEO, GSC Links, Common Crawl, Ryze MCP), calculate the **Backlink Health Score (0–100)** strictly from that data and state the source.
- If no live backlink dataset is available, report `Backlink Health Score: INSUFFICIENT DATA` and switch cleanly to **Linkability & Off-Page Strategy Mode** (evaluating linkable assets, competitor archetypes, and outreach plan) — NEVER fabricate referring domain counts, DR/DA scores, or anchor percentages.

## Part 1: Backlink Profile Audit Framework (When Data Is Available)

1. **Profile Overview**: Referring domains (RD) vs. total backlinks ratio (extreme backlinks-per-RD ratios signal sitewide footer/spam links), dofollow vs. nofollow natural mix, and RD growth velocity vs. top 3 competitors.
2. **Anchor Text Distribution**:
   - Healthy profile is dominated by **Branded** (`40–65%`), **Naked URLs** (`15–25%`), and **Generic/Natural phrases** (`10–20%`).
   - Flag over-optimization if **Exact-Match Commercial Anchors** exceed `~5–10%` site-wide (or spike suddenly on a single money page).
3. **Referring Domain Quality**: Editorial relevance (topical match beats raw DR), real organic traffic on linking domains, contextual in-content placement vs. low-value directories/sidebar dumps.
4. **Toxic & Manipulation Signals**: Check for PBN footprints, foreign-language casino/pharma link injections, automated scraper spam, and sudden unnatural link bursts.
   - **Disavow Restraint Rule**: Google ignores most low-grade scraper spam automatically. Recommend a Disavow file ONLY when there is a confirmed manual action OR clear evidence of deliberate historical link-scheme manipulation that poses genuine risk.
5. **Top Linked Pages & Broken Link Recovery**: Identify pages with external backlinks returning `404` or `3xx` chains — reclaim lost equity immediately with targeted `301` redirects.
6. **Competitor Link Gap**: Find high-relevance domains linking to `>= 2` direct competitors that do not yet link to the target site.

## Part 2: 7-Step Link Building & AI-Citation Acquisition Loop

1. **Confirm Links Are Actually the Bottleneck**: Do not launch link outreach if technical SEO, page intent (`sxo-intent-optimizer`), or content quality (`content-quality-eeat`) is broken.
2. **Build Something Truly Link-Worthy First** (Linkable Assets):
   - Original benchmark studies / annual state-of-industry data
   - Free interactive tools, calculators, or open-source templates/repos
   - Definitive visual diagrams, comparison matrices, or glossaries journalists actually cite
3. **Select Tactics by Effort, Quality & Dual SEO+GEO Value**:
   - **High-Leverage (Dual SEO + AI Citation)**: Getting included in authoritative "Best [Category]" lists, digital PR / data studies, podcast/YouTube guest appearances, integration partner directories, open-source/ecosystem listings, unlinked brand mention reclamation.
   - **Medium-Leverage**: Broken link reclamation, resource page outreach, guest contributions on genuinely read niche publications.
   - **High-Risk (State Policy Explicitly)**: Paid dofollow link farms, PBNs, automated link exchanges, and mass low-quality guest-post networks violate Google's Link Spam policies — if asked about paid placements, clearly explain Google's `rel="sponsored"` requirement and the risk of devaluation or manual action.
4. **Prospect, Qualify & Personalize**: Qualify prospects on topical fit + real readership + editorial standards; pitch specific value (data point, fixed broken resource, unique angle) — never generic blast templates.
5. **Natural Anchors & Pace**: Let editors choose natural branded/title anchors; maintain steady velocity aligned with brand growth.
6. **Measure Both Outcomes**: Track referring domain growth + target-page organic rankings + **AI citation / referral lift** (`seo-live-data-mcp` + `geo-brand-authority`).

## Output Format

```markdown
# Backlink Audit & Link Building Plan: <Domain>

## Backlink Health Score: <XX/100 or INSUFFICIENT DATA>
- Data Source: <GSC / Ahrefs / DataForSEO / MCP / None>

## Key Risks & Immediate Equity Wins (Broken Backlink 301s, Anchor Imbalance)
## Top 10 Link & AI-Citation Opportunities (Ranked by Impact x Feasibility)
## Linkable Asset Recommendations
## Safe Outreach Playbook & Policy Guardrails
```
