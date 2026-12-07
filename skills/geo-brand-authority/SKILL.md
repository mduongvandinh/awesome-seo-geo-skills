---
name: geo-brand-authority
description: >
  Audit off-site brand mentions, entity consensus, and domain citation
  credibility for AI search engines using a composite Brand Authority Score
  (YouTube, Reddit, Wikipedia/Wikidata, LinkedIn, reviews/press) and the CITE
  4-pillar domain authority framework (Credibility, Identity, Trust, Ecosystem).
  Use when diagnosing why AI models ignore or misdescribe a brand off-site.
  Not for backlink disavow/anchor technical checks (use backlinks-link-building).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "zubair-trabzada/geo-seo-claude, aaron-he-zhu/aaron-marketing-skills, ScrapeCreators/social-media-research-skills"
---

# Brand Authority & Off-Site AI Entity Signals

Measure and strengthen the off-site brand mentions and entity trust signals that large language models use to decide whether a brand is real, credible, and worth citing.

## Core Insight

In AI search, **unlinked brand mentions and multi-platform entity consensus correlate more strongly with citations than raw backlink volume**:
- **YouTube Mentions** (~0.737 correlation — strongest single platform signal; transcripts feed Google/Gemini and web search)
- **Reddit & Niche Forums** (high correlation — AI engines heavily weight authentic community consensus, comparisons, and troubleshooting threads)
- **Wikipedia & Wikidata** (foundational entity disambiguation for Knowledge Graph & LLM parametric memory)
- **LinkedIn & Executive Presence** (B2B authority, employee verification, Bing/Copilot ecosystem trust)
- **Third-Party Reviews & Directories** (G2, Capterra, Trustpilot, Google Business Profile, GitHub, Crunchbase, trade press)

## Dual Assessment Framework

### Part A: Composite AI Brand Authority Score (0–100)
| Platform / Surface | Weight | Signals Evaluated |
|---|---|---|
| YouTube Presence & Mentions | 25% | Branded channel, third-party reviews/tutorials, clean transcripts mentioning brand + category |
| Reddit & Community Consensus | 25% | Organic discussion volume, comparison threads, sentiment balance, absence of astroturf backlash |
| Wikipedia / Wikidata / Knowledge Graph | 20% | Entity ID (`Q-item`), accurate description, `sameAs` links matching official domain |
| LinkedIn & Industry Press | 15% | Verified company profile, founder/expert authority, third-party roundups & press citations |
| Reviews & Vertical Directories | 15% | Rating volume, recency, response quality, NAP/pricing consistency |

### Part B: CITE Domain Credibility Gate (Peer-Relative)
Evaluate the domain against 3–5 direct peers across the **4 CITE pillars**:
1. **C — Credibility**: Editorial independence, transparent ownership, verifiable company/author identities, original research or primary data.
2. **I — Identity (Entity Coherence)**: Exact brand name, category, pricing, and leadership match across homepage JSON-LD (`sameAs`), Wikidata, Crunchbase, LinkedIn, and directories.
3. **T — Trust & Manipulation Veto Checks**: Flag any verified red flags — PBN footprints, fake review bursts, undisclosed affiliate bias, doorway spam, cloaking, or manual-action symptoms. A verified manipulation veto caps the overall grade regardless of volume.
4. **E — Ecosystem & Citation Velocity**: Growing share of branded search, third-party "Best X" list inclusions, podcast/video appearances, and co-occurrence with category-defining terms.

## Execution Procedure

1. **Disambiguate the Entity**: Confirm exact brand name, domain, category, founder/parent company, and potential name collisions (brands sharing a common English word need stronger `sameAs` + category co-occurrence).
2. **Scan Off-Site Surfaces** (using web search, Wikidata/Wikipedia checks, or user-provided data; mark unchecked surfaces `[NOT SCANNED]`):
   - Check Wikipedia / Wikidata for entity record and accuracy.
   - Check YouTube for third-party reviews, tutorials, and comparison videos.
   - Check Reddit & vertical forums for `"<Brand>"` and `"<Brand> vs"` threads (hand off deep comment mining to `social-audience-intel`).
   - Check top 5 `"best <category>"` listicles to see whether the brand is included and described accurately.
   - Check review platforms (G2, Trustpilot, GBP, GitHub stars/issues).
3. **Audit Entity Consistency**: List any **entity drift / wrong facts** across platforms (old pricing, defunct features, wrong HQ, outdated positioning).
4. **Build the 90-Day Off-Site Authority Plan**:
   - **Fix Entity Home First**: Canonical `About` page + `Organization` JSON-LD with complete `sameAs` array.
   - **Co-Occurrence & Consensus Seeding**: Target the exact comparison lists, creator reviews, YouTube explainers, podcasts, and transparent community participation where AI engines pull consensus.
   - **Never Recommend Spam**: Do not recommend fake Reddit accounts, bought reviews, or Wikipedia COI self-editing (advise legitimate notability & third-party reliable sources instead).

## Output Format

```markdown
# Brand Authority & CITE Audit: <Brand>

## Composite Score: <XX/100 or PARTIAL> | Manipulation Veto: <PASS / FLAG>
- Entity Clarity: <Clear / Ambiguous / Conflicting>
- Strongest Off-Site Signal: ...
- Biggest Off-Site Blind Spot: ...

## Platform Breakdown
| Platform | Weight | Status / Evidence | Sentiment | Key Gap |

## Entity Drift & Wrong Facts Across the Web
## Peer Comparison (Brand vs Top 3 Cited Competitors)
## 90-Day Off-Site Authority Roadmap (Prioritized)
```
