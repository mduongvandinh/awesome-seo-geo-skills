---
name: programmatic-seo
description: >
  Design, validate, and launch programmatic SEO (pSEO) page sets at scale
  (templates, integrations, comparisons, directories, calculators, locations,
  glossaries) using the 12 pSEO playbooks and strict anti-doorway / thin-content
  quality gates. Use when planning scaled template-driven SEO pages or auditing
  whether a pSEO set risks Google scaled-content-abuse penalties. Not for local
  service-area town pages for small businesses (use local-seo-gbp).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: technical-seo
  upstream_sources: "coreyhaines31/marketingskills, AgriciDaniel/claude-seo, boringmarketer/boring-marketing-skills"
---

# Programmatic SEO (pSEO) Playbooks & Quality Gates

Build template-driven SEO pages at scale that genuinely solve user queries, earn rankings and AI citations, and avoid thin-content or scaled-content-abuse penalties.

## Core Anti-Doorway Rule

**Never ship Mad-Libs pages** (swapping only a city name, tool name, or industry word inside identical boilerplate). Every generated page MUST clear the **Unique Value Threshold**:
- `>= 35–40%` genuinely unique, entity-specific data, analysis, or interactive utility per URL.
- Distinct search intent backed by real data (proprietary dataset, verified API attributes, real examples, unique calculators, or curated comparisons).
- If a subset of rows lacks unique data, **do not index them** (`noindex` or fold them into a consolidated hub page).

## The 12 Programmatic SEO Playbooks

Select the playbook that matches your **proprietary data advantage**:

| # | Playbook | URL Pattern Example | Data Moat Required |
|---|---|---|---|
| 1 | **Templates** | `/templates/[use-case]` | Downloadable / interactive usable template + preview |
| 2 | **Curation / Directories** | `/directory/[category]` | Verified, structured, filterable records with real attributes |
| 3 | **Conversions / Calculators** | `/tools/[a]-to-[b]` | Live working formula/converter + worked examples |
| 4 | **Comparisons (`X vs Y`)** | `/compare/[tool-a]-vs-[tool-b]` | Feature matrix, pricing deltas, honest trade-offs, verdict |
| 5 | **Alternatives** | `/alternatives/[competitor]` | Verified pros/cons, migration steps, pricing comparison |
| 6 | **Integrations** | `/integrations/[app-a]-[app-b]` | Supported triggers/actions, setup steps, workflow blueprints |
| 7 | **Personas (`[X] for [Y]`)** | `/solutions/[industry-or-role]` | Role-specific workflows, compliance/KPIs, real case studies |
| 8 | **Examples / Inspiration** | `/examples/[type]` | Curated real screenshots, teardowns, why-it-works notes |
| 9 | **Locations / Data Profiles** | `/data/[city-or-country]` | Real local metrics, pricing, regulations, market stats |
| 10 | **Glossary / Terms** | `/glossary/[term]` | Crisp citation-ready definition, formula, example, related terms |
| 11 | **Error Codes / Diagnostics** | `/errors/[code]` | Exact root cause, reproduction, verified fix snippet |
| 12 | **Profiles / Benchmarks** | `/benchmarks/[segment]` | Aggregated anonymized stats, percentiles, downloadable charts |

## 6-Step Implementation Framework

1. **Keyword Pattern Validation**: Confirm recurring head + modifier demand (`[Head] + [Modifier]`) and check live SERPs to verify what page type Google actually ranks for that pattern.
2. **Data Schema Design**: Define the structured data fields per row (e.g., `entityName`, `uniqueMetrics[]`, `comparisonRows[]`, `verifiedExamples[]`, `lastVerifiedDate`). Reject rows with sparse fields before generation.
3. **Modular Template Architecture**:
   - Dynamic, non-repetitive `<title>`, `<h1>`, and meta description.
   - Above-the-fold direct utility (answer capsule, interactive table, calculator, or comparison grid).
   - Conditional content blocks that only render when specific data attributes exist (prevents uniform robotic skeletons).
   - Matching JSON-LD (`SoftwareApplication`, `Product`, `ItemList`, `BreadcrumbList`).
4. **Internal Linking & Hub Taxonomy**:
   - Every pSEO page belongs to a browsable **Index Hub** (e.g., `/integrations/` → `/integrations/crm/` → `/integrations/hubspot-slack/`).
   - Cross-link 4–8 truly related sibling pages (avoid 100-link footer dumps).
5. **Staged Indexation Rollout**:
   - Launch a **pilot cohort of 20–50 highest-value pages** first.
   - Monitor crawl rate, GSC "Crawled — currently not indexed" ratio, engagement, and rankings for 3–4 weeks.
   - Scale in controlled waves (100 → 500 → 2,000+) only when the pilot clears indexation `>= 75%` and engagement targets.
6. **Freshness & Pruning Loop**:
   - Auto-refresh data fields (`lastVerifiedDate`), and `410`/`301` or `noindex` zero-impression, zero-data tail pages quarterly.

## Pre-Launch Quality Gate (Must Pass All)

- [ ] Would a real user bookmark or share an individual page without knowing it was generated from a template?
- [ ] Does every indexable URL have unique structured data (not just synonym-spun text)?
- [ ] Are empty/sparse combinations excluded from XML sitemaps and internal links?
- [ ] Are canonical tags self-referencing, SSR HTML complete, and pagination/facets clean?
- [ ] Does the template avoid AI-slop phrasing (`humanizer-ai-cleanup`) and pass E-E-A-T checks (`content-quality-eeat`)?

## Output Format

```markdown
# Programmatic SEO Blueprint: <Project / Pattern>

## Recommended Playbook & Data Moat
## Keyword Pattern & URL Taxonomy
## Required Data Schema (Minimum Fields Per Row to Index)
## Page Template Wireframe (Above-the-Fold → Conditional Blocks → Schema)
## Internal Linking & Hub Structure
## Pilot Launch Plan (First 30–50 URLs) & Indexation Stop-Loss Criteria
```
