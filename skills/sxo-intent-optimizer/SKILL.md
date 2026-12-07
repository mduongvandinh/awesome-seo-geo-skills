---
name: sxo-intent-optimizer
description: >
  Diagnose Search Experience Optimization (SXO) and search-intent mismatches
  using SERP backwards analysis, page-type alignment, user story derivation,
  above-the-fold friction checks, and persona-based scoring. Use when a page is
  technically healthy and well-written yet fails to rank or convert because its
  format, layout, or intent does not match what searchers expect. Not for raw
  technical crawl checks (use seo-technical-audit).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: content
  upstream_sources: "AgriciDaniel/claude-seo, boringmarketer/boring-marketing-skills, coreyhaines31/marketingskills"
---

# Search Experience Optimization (SXO) & Intent Alignment

Diagnose why technically sound pages fail to crack the top 5 — usually because the page delivers the wrong **format**, **intent**, or **above-the-fold experience** for the query.

## Core Insight

Google and AI search engines increasingly rank pages by **post-click satisfaction and format-intent fit**, not just keyword density. A 3,000-word blog essay will almost never outrank interactive calculators or comparison tables if 8 of the top 10 SERP results are tools or comparison matrices.

## 7-Step SXO Pipeline

### Step 1: Target Acquisition
Identify the target URL, target keyword(s), current ranking/CTR (if known), and conversion goal.

### Step 2: SERP Backwards Analysis
Inspect the top 10 organic results + SERP features (AI Overview, PAA, Local Pack, Shopping, Video carousel, Reddit/Forum block):
- Tally the dominant **Page Types**:
  - `Interactive Tool / Calculator`
  - `Comparison / Listicle ("Best X")`
  - `Product / Landing / Pricing Page`
  - `Category / E-commerce Grid`
  - `How-To / Step-by-Step Guide`
  - `Definition / Reference Doc`
  - `Community Thread / Discussion`
- Note shared **functional elements** present on `>= 60%` of winners (e.g., pricing table, filterable list, live demo, video walkthrough, downloadable template, jump-links TOC).

### Step 3: Page-Type Mismatch Detection
Classify alignment:
- **MATCH**: Target URL matches dominant SERP page type (`>= 60%` consensus).
- **MIXED SERP**: Split intent (e.g., 50% guides, 50% tools) — differentiate with hybrid utility.
- **MISMATCH (Critical)**: Target URL is the wrong page type (e.g., sending a generic blog post to a transactional/tool query). **Do not tweak meta tags — change the page format or build the right URL.**

### Step 4: First-Screen / Above-the-Fold Check
Evaluate the first viewport (desktop + mobile) within 5 seconds:
- Does the visitor immediately confirm *"I am in the right place for my exact query"*?
- Is the primary answer, utility, or offer visible without scrolling past huge stock banners, cookie walls, or 4-paragraph intros?
- Is the next step (CTA, TOC jump, filter, comparison) unmistakable?

### Step 5: User Story & Micro-Intent Derivation
Write 3–5 concrete user stories representing who searches this keyword:
- *"As a [persona], searching '[keyword]', I need to [immediate job] so I can [decision/outcome], and my biggest blocker is [fear/objection]."*
- Audit whether the page actually resolves every job and objection — or leaves the user pogo-sticking back to Google.

### Step 6: Persona-Based SXO Scoring (0–100)
Score the page across 5 weighted dimensions:
1. **Page-Type & Intent Alignment (30%)**
2. **Time-to-Value / First-Screen Clarity (20%)**
3. **Functional Completeness vs. Top SERP Winners (20%)**
4. **Trust, Proof & Objection Resolution (15%)**
5. **Visual Scannability, Mobile UX & Next-Step Conversion Path (15%)**

### Step 7: Structural Wireframe Prescription
When gaps exist, output a concrete **section-by-section wireframe** showing exactly what belongs in Viewport 1, Viewport 2, interactive modules, proof blocks, and conversion handoffs.

## Output Format

```markdown
# SXO Analysis: <URL>
- Target Keyword: <keyword>
- SXO Score: <XX/100> | Page-Type Verdict: <MATCH / MIXED / MISMATCH>

## 1. SERP Landscape & Winner DNA
## 2. Page-Type & First-Screen Diagnosis
## 3. User Stories & Unresolved Jobs (Why Users Pogo-Stick)
## 4. Missing Functional Elements vs. Top Competitors
## 5. Recommended Page Wireframe (Above-the-Fold → Conversion)
## 6. Prioritized SXO Fixes (Quick Wins vs. Redesign)
```
