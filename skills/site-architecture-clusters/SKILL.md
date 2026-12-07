---
name: site-architecture-clusters
description: >
  Design search-driven site architecture, semantic topic clusters (using SERP
  overlap), hub-and-spoke pillar layouts, internal linking matrices, and
  navigation hierarchies that prevent keyword cannibalization and maximize
  topical authority. Use when planning site structure, organizing content hubs,
  or fixing orphan pages and internal link distribution. Not for single-page
  copy editing (use seo-geo-content-writer).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: technical-seo
  upstream_sources: "AgriciDaniel/claude-seo, coreyhaines31/marketingskills, aaron-he-zhu/aaron-marketing-skills"
---

# Site Architecture & Semantic Topic Clusters

Build clean, scalable site hierarchies and hub-and-spoke topic clusters that signal unmistakable topical authority to both Google and AI retrieval engines.

## Core Architecture Principles

1. **Click Depth `<= 3` for Core Pages**: Every high-priority commercial or pillar page must be reachable in 3 clicks or fewer from the homepage.
2. **One Canonical Page Per Search Intent**: Prevent keyword cannibalization by grouping keywords using **SERP overlap** — if two keywords share `>= 3–4` overlapping URLs in the top 10 SERP, they belong on **one page**, not two.
3. **Searchable vs. Shareable Balance**: Organize evergreen *searchable* content into durable hubs/spokes, and link *shareable* original research/benchmarks into those hubs to funnel authority and links.
4. **Bidirectional Hub-and-Spoke Linking**:
   - Hub links out to every Spoke with descriptive, natural anchor text.
   - Every Spoke links back to its parent Hub near the top/contextual core.
   - Sibling Spokes cross-link only where genuinely helpful to the reader's next step.

## 6-Step Semantic Clustering & Architecture Workflow

### Step 1: Seed Expansion & Inventory
- Collect existing URLs (from sitemap/crawl) and target keyword list (from `keyword-competitor-intel` or user input).
- Map current site taxonomy (`/blog/`, `/guides/`, `/features/`, `/integrations/`, `/compare/`, `/locations/`).

### Step 2: SERP-Overlap Clustering & Cannibalization Check
- Group queries into distinct **Page Clusters** by primary intent and SERP overlap.
- Flag any existing URLs competing for the same cluster: decide **Merge & 301**, **Re-target Intent**, or **Canonicalize**.

### Step 3: Intent & Buyer-Stage Tagging
Tag every planned node with:
- **Intent**: `Informational`, `Commercial Investigation`, `Transactional`, `Navigational`
- **Buyer Stage**: `Problem-Aware`, `Solution-Aware`, `Product-Aware`, `Decision`
- **Page Type**: `Pillar Hub`, `Spoke Guide`, `Comparison / Alternative`, `Glossary / Definition`, `Tool / Calculator`, `Landing Page`

### Step 4: URL Hierarchy & Hub-and-Spoke Blueprint
Design logical, future-proof URL paths:
- Good: `/geo/` (Hub) → `/geo/citability/`, `/geo/llms-txt/`, `/geo/ai-crawlers/` (Spokes)
- Avoid: Date-stamped URLs (`/2024/03/12/post-slug/`) on evergreen content, or overly deep 6-level folders.

### Step 5: Internal Link Matrix
Specify exact contextual internal links:
- **Source URL** → **Target URL** → **Recommended Anchor Text (varied, natural, descriptive)** → **Placement Context**
- Audit navigation, breadcrumbs (`BreadcrumbList` schema), and footer links so authority flows toward highest-value hubs without footer link spam.
- Eliminate orphan pages (0 incoming internal links) and fix internal links pointing to redirected (`301`) or broken (`404`) URLs.

### Step 6: Topical Authority & Execution Order
Prioritize build order by **Commercial Relevance × Topical Foundation × Winnability**:
1. Ship the **Hub + 4–6 core Commercial/High-Intent Spokes** first (complete one cluster thoroughly before scattering random posts across 10 unrelated topics).
2. Publish **Original Data / Link-Earning Assets** that point internal links into commercial spokes.

## Output Format

```markdown
# Site Architecture & Topic Cluster Plan: <Site / Niche>

## Architecture Diagnosis (Current vs Target)
- Click depth issues, cannibalization pairs, orphan pages (if auditing existing site)

## Hub-and-Spoke Cluster Map
### Cluster 1: <Pillar Topic> (`/<hub-slug>/`)
| Role | Target URL | Primary Keyword | Secondary Keywords | Intent | Page Type | Priority |

## Internal Linking Matrix
| From Page | To Page | Natural Anchor Text | Reason / Placement |

## Cannibalization & Consolidation Actions (Merge / 301 / Retarget)
## Recommended Build Sequence (Sprint 1 → Sprint 3)
```
