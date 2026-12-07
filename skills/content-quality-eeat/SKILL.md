---
name: content-quality-eeat
description: >
  Audit content quality, E-E-A-T (Experience, Expertise, Authoritativeness,
  Trustworthiness), Information Gain, and publish readiness using Google's
  Who/How/Why test, the CORE-EEAT 8-dimension framework with veto gates, and
  an auto-assembled Expert Panel recursive scoring loop (target 90+/100). Use
  when reviewing a draft or live page before publishing or diagnosing helpful-
  content drops. Not for stripping AI prose tells (use humanizer-ai-cleanup).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: content
  upstream_sources: "aaron-he-zhu/aaron-marketing-skills, AgriciDaniel/claude-seo, ericosiu/ai-marketing-skills, zubair-trabzada/ai-marketing-claude"
---

# Content Quality, CORE-EEAT & Expert Panel Gate

Evaluate any article, landing page, or draft against Google's Search Quality Rater Guidelines (E-E-A-T + Who/How/Why), the **CORE-EEAT** structured audit framework, and an iterative **Expert Panel** review until it clears publish quality.

## Step 1: Classify Content Risk & Page Type

Identify the page type (`Editorial Guide`, `Comparison / Review`, `Product / Commercial`, `Technical Docs`, `YMYL — Health / Finance / Legal / Safety`).
- **YMYL Escalation Rule**: YMYL pages require strict credentialed authorship, primary peer-reviewed or official regulatory citations, explicit disclaimers, and zero unverified claims.

## Step 2: Google's "Who / How / Why" Canonical Heuristic

Every piece must visibly answer:
- **WHO created it?** Named author with real bio, relevant credentials, author page, and `Person` schema.
- **HOW was it created?** Transparent methodology, testing steps, tools used, data sources, dates, and honest disclosure if AI assisted research/editing.
- **WHY was it created?** Clearly built to solve the reader's problem first — NOT thinly padded to chase a keyword or cram affiliate links.

## Step 3: CORE-EEAT 8-Dimension Audit (0–100)

Score each dimension (with explicit evidence quoted from the text):

### C-O-R-E (Content Craft & Utility — 50%)
1. **C — Clarity & Intent Fit (15%)**: Direct answer upfront, clean heading hierarchy, zero padding, matches SERP/buyer intent.
2. **O — Originality & Information Gain (15%)**: Adds non-obvious value beyond top-10 clones (first-hand results, worked examples, benchmarks, clear trade-offs, decision frameworks).
3. **R — Rigor & Verifiability (10%)**: Claims backed by named/dated primary sources; concrete numbers over vague hype; accurate technical details.
4. **E — Extractability & UX (10%)**: Scannable tables, concise paragraphs, visuals/diagrams with purpose, zero hidden text or deceptive layout.

### E-E-A-T (Trust & Authority Signals — 50%)
5. **Experience (15%)**: First-hand proof — real screenshots, observed failure modes, exact steps tested, lessons learned, "what went wrong".
6. **Expertise (12%)**: Depth of domain mastery, accurate terminology, nuanced caveats, credentialed author/reviewer byline.
7. **Authoritativeness (10%)**: Alignment with site topical authority, outbound links to canonical authorities, citations to own primary research.
8. **Trustworthiness (13% — Most Important Pillar)**: Fact accuracy, current dates (`datePublished`/`dateModified`), honest limitations/cons, transparent affiliate/commercial disclosures, zero hallucinated stats.

### Automatic Publish-Veto Checks (Hard Fails)
Flag a **VETO — DO NOT PUBLISH** regardless of prose quality if any of these occur:
- Fabricated statistics, invented case studies, or fake/broken citations
- Dangerous/inaccurate YMYL advice without qualified review
- Severe plagiarism or near-duplicate thin spin of another page
- Undisclosed paid/affiliate bias masquerading as an objective review
- Hidden text, keyword stuffing, or invisible AI watermark characters

## Step 4: Auto-Assembled Expert Panel Scoring (Iterative Loop)

When the user wants to elevate a draft to **90+/100** before publishing, assemble a **3-persona panel** tailored to the topic:
1. **Skeptical Target Reader** (asks: *"Does this actually solve my problem or waste my time?"*)
2. **Domain Practitioner / Subject-Matter Expert** (checks: *"Are there subtle inaccuracies, missing edge cases, or shallow generic advice?"*)
3. **Search & AI Citability Editor** (checks: *"Will Google rank this and will Perplexity/ChatGPT quote it?"*)

### Scoring Integrity Rules
- Grade honestly on first pass (average drafts score 60–78, NOT 92).
- Each panelist must give **1 specific line/section quote** and **1 concrete fix** (never vague praise like *"great flow"*).
- If revising interactively, run up to **3 refinement rounds** until average score `>= 90/100` (or stop early if owner-supplied first-hand data is required and list exact questions for the owner).

## Output Format

```markdown
# Content Quality & CORE-EEAT Audit: <Title / URL>

## Verdict: <SCORE/100> — <PUBLISH READY ✅ | REVISE ⚠️ | VETO ❌>
- Content Risk Tier: <Standard / Commercial / YMYL>
- Veto Gate: <PASS / FAILED: reason>
- Who / How / Why Check: <Pass / Gaps>

## CORE-EEAT Breakdown
| Dimension | Weight | Score | Evidence & Specific Gap |

## Expert Panel Review
- **Skeptical Reader (<X>/100):** ...
- **Domain Expert (<X>/100):** ...
- **Search/GEO Editor (<X>/100):** ...

## Prioritized Fix Plan (Exact Edits Needed to Reach 90+)
## First-Hand Proof Needed From Author (Cannot Be Fabricated)
```
