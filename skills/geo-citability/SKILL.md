---
name: geo-citability
description: >
  Score and optimize web pages and drafts for AI citation likelihood (0-100)
  across ChatGPT, Perplexity, Claude, Gemini, and Google AI Overviews. Applies
  passage-level citability rubrics, Princeton GEO research methods (statistics,
  quotations, citations, fluency), and Google query fan-out coverage. Use when
  rewriting or auditing content to get quoted and linked by AI answer engines.
  Not for robots.txt or crawler blocking (use geo-crawlers-llms).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "zubair-trabzada/geo-seo-claude, Auriti-Labs/geo-optimizer-skill, aaron-he-zhu/aaron-marketing-skills, coreyhaines31/marketingskills"
---

# AI Citability & Passage Optimization

Transform pages from vague narrative prose into self-contained, verifiable, citation-ready passages that retrieval-augmented AI systems extract and attribute accurately.

## Why Passages Win Citations

AI answer engines do not cite whole pages as blobs; they chunk pages by heading and paragraph boundaries, rank passages against decomposed **query fan-out** sub-queries, and prefer passages that:
1. Directly answer the implied question in the first 1–2 sentences.
2. Stand alone without unresolved pronouns ("it", "they", "this approach", "as mentioned above").
3. Anchor claims with concrete numbers, dates, named entities, or primary citations.

## Passage Citability Rubric (0–100)

Score each major section (and average across the page):

### 1. Answer Block Quality (30%)
- **Optimal length**: 130–170 words (or a crisp 40–60 word capsule definition followed by structured detail).
- **Direct answer first**: Opens with a clear declarative definition, verdict, or quantitative answer — zero throat-clearing preamble.
- **Question-aligned heading**: H2/H3 matches real buyer/researcher phrasing.

### 2. Passage Self-Containment (25%)
- Names the subject entity explicitly in the first sentence of the section.
- Makes full sense when lifted out of context into an AI summary card.
- Avoids dangling references ("the method above", "our earlier chart").

### 3. Structural Readability & Extractability (20%)
- Uses comparison tables (`<table>`), numbered steps, or concise bullet lists for multi-attribute comparisons.
- Clear `Entity -> Attribute -> Value` phrasing (e.g., *"Product X costs $49/month for up to 5 seats as of 2026"*).
- Short paragraphs (2–4 sentences max); no walls of text.

### 4. Statistical Density & Attribution — Princeton GEO (15%)
Apply the highest-lift **Princeton GEO** tactics:
- **Cite Sources (+30–40% lift)**: Name primary studies, standards, official docs, and publication years.
- **Statistics Addition (+30–40% lift)**: Replace vague adjectives ("fast", "popular", "significant") with exact metrics, ranges, or benchmarks.
- **Quotation Addition**: Include short, attributed expert or documentation quotes where relevant.
- **Domain Fluency**: Use precise domain terminology alongside plain-language explanation.

### 5. Uniqueness & Information Gain (10%)
- Contributes something not repeated verbatim on the top 10 SERP pages: original benchmarks, decision trees, failure modes, exact trade-offs, worked examples, or first-hand observations.

## Query Fan-Out Coverage Audit

For the page's primary topic, list 6–8 sub-queries an AI engine generates during fan-out and verify whether the page answers them explicitly:
1. **Definition**: What is [X] in plain terms?
2. **Mechanism**: How does [X] work step-by-step?
3. **Comparison**: How does [X] compare to [Y] and [Z]? (Use a table)
4. **Criteria / Trade-offs**: When should you choose [X] vs. avoid [X]?
5. **Cost / Effort / Limits**: What does [X] cost or require?
6. **Freshness / Current State**: What changed recently (current year)?
7. **Proof / Evidence**: What numbers or real examples prove it?

## Execution Procedure

1. **Segment the Page**: Split content by H2/H3 sections.
2. **Score Each Block (0–100)** across the 5 rubric categories.
3. **Identify Citation Leaks**:
   - Buried leads (answer hidden in paragraph 4)
   - Unresolved pronouns
   - Unsupported claims ("industry-leading", "saves hours")
   - Missing comparison tables or summary capsules
4. **Produce Before/After Rewrites**: Rewrite the weakest 3–5 high-value blocks directly, showing:
   - What failed in the original
   - The upgraded citation-ready passage (preserving accurate facts — NEVER invent statistics; insert `[INSERT VERIFIED STAT: ...]` placeholders if data is missing!)
5. **Run Humanizer Check**: Ensure upgraded passages sound authoritative and natural, not robotic (hand off to `humanizer-ai-cleanup` if needed).

## Output Format

```markdown
# AI Citability Analysis: <Page Title / URL>

## Overall Citability Score: <XX/100>
- Answer Block Quality: <X/30>
- Self-Containment: <X/25>
- Structural Readability: <X/20>
- Statistical & Citation Density: <X/15>
- Information Gain: <X/10>

## Section-by-Section Scorecard
| Section (H2/H3) | Words | Score | Primary Weakness |

## Query Fan-Out Coverage Gaps
- [Covered / Missing] Sub-query 1...

## Priority Before → After Rewrites
### Block 1: "<Heading>" (Score: X → Projected: Y)
**Original:** ...
**Rewritten (Citation-Ready):** ...
**Data Needed from Owner (if any):** ...
```
