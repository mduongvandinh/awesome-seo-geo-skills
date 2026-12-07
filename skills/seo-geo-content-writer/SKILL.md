---
name: seo-geo-content-writer
description: >
  Research, outline, and draft publication-ready SEO and GEO articles, guides,
  and comparison pages engineered to rank in classic search AND get cited by
  ChatGPT, Perplexity, Gemini, and Google AI Overviews while reading like a
  human expert. Runs a structured two-track workflow: SERP & AI surface analysis,
  brief, human-first draft, on-page SEO + GEO citation optimization, and schema.
  Use when writing or refreshing an article from a keyword or brief. Not for
  auditing an already-written draft's E-E-A-T score (use content-quality-eeat)
  or stripping AI tells alone (use humanizer-ai-cleanup).
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: content
  upstream_sources: "boringmarketer/boring-marketing-skills, coreyhaines31/marketingskills, aaron-he-zhu/aaron-marketing-skills, ericosiu/ai-marketing-skills"
---

# Two-Track SEO + GEO Content Writer

Create articles and long-form guides that earn **classic organic rankings** AND **AI answer citations** while sounding unmistakably like a knowledgeable human practitioner.

## Required Inputs (Ask or Infer Cleanly)

Before drafting, confirm:
1. **Target Keyword & Primary Intent** (informational, comparison, commercial guide, how-to)
2. **Audience & Reader Level** (beginner, practitioner, technical buyer, executive)
3. **Brand Voice & First-Hand Angle** (unique point of view, real examples, proprietary data, or product context — what makes this piece worth repeating?)
4. **Mode**: `New Draft` or `Content Refresh` (updating an existing decaying URL)

## 6-Phase Production Pipeline

### Phase 1: SERP & AI Surface Reality Check
- Analyze top-ranking pages and likely AI query fan-out sub-questions (if web search is available, inspect live SERP; otherwise build from domain knowledge and mark unverified competitor facts).
- Identify:
  - **Table-stakes subtopics** every top result covers (must cover accurately).
  - **Information Gain opportunities** everyone misses (concrete failure modes, real trade-offs, comparison matrices, updated numbers, copyable workflows).
  - **Dominant page format** (guide, checklist, comparison table, teardown, benchmark — match intent via `sxo-intent-optimizer`).

### Phase 2: Brief & Structural Outline (Settle Shape Before Writing)
Lock the outline before drafting:
- **Working Title** (clear, specific, compelling, 50–60 chars for SEO title).
- **One-Sentence Thesis**: The clear point a reader could repeat from memory.
- **Heading Tree (`H1` → `H2` → `H3`)**: Mapped directly to buyer questions and AI query fan-out.
- **Proof Plan**: Where real stats, named/dated sources, examples, tables, or `[OWNER PROOF NEEDED: ...]` placeholders go. (NEVER invent fake case studies, quotes, or statistics!)

### Phase 3: Human-Expert Draft
Write with precision, specificity, and natural rhythm:
- **Zero throat-clearing**: Start with the real problem, verdict, or core insight in the first 3 lines (no *"In today's fast-paced digital landscape..."*).
- **Concrete over abstract**: Name tools, numbers, edge cases, exact commands/steps, and when a tactic fails.
- **Self-contained sections**: Under every major H2, open with a direct 40–60 word capsule answer (or 130–170 word self-contained passage) that explicitly names the entity.

### Phase 4: Dual-Track Optimization
Apply both tracks without breaking natural flow:

**Track A — Classic On-Page SEO**:
- Primary keyword naturally in `H1`, SEO `<title>`, URL slug, opening 100 words, and 1–2 relevant H2s (zero stuffing).
- Semantic subtopic coverage matching search intent.
- 3–6 contextual internal link placeholders (`[Internal Link: anchor → /target-url/]`) and 2–5 authoritative outbound citations.
- Descriptive image/diagram briefs with concrete alt text.

**Track B — GEO Citation Engineering**:
- At least 1 clean Markdown comparison table or decision matrix where buyers weigh options.
- Explicit `Entity → Attribute → Value` factual statements with current-year dates.
- Named, dated primary sources & statistics (Princeton GEO methods).
- Short FAQ / Key Takeaways section answering remaining fan-out sub-queries cleanly.

### Phase 5: Humanize & Quality Gate
Before outputting the final piece, run a rapid pass using:
- **`humanizer-ai-cleanup` rules**: Eliminate *"not X, but Y"* staging, forced triads, em-dash overuse, dramatic one-line closers, stock AI buzzwords (*delve, tapestry, landscape, leverage, game-changer, pivotal, underscores*), and invisible Unicode characters.
- **`content-quality-eeat` self-check**: Verify Google's *Who / How / Why* test and ensure zero fabricated claims.

### Phase 6: Metadata & Schema Package
Deliver alongside the article:
- Suggested URL slug, SEO Title (<= 60 chars), Meta Description (<= 155 chars)
- Ready-to-use `Article`/`BlogPosting` JSON-LD skeleton (conforming to `schema-structured-data` — no deprecated `HowTo` or retired `FAQPage` rich-result promises).

## Content Refresh Mode (Updating Existing Pages)

When refreshing an existing URL:
1. Preserve the canonical URL and top-performing keyword anchors unless cannibalizing.
2. Audit what decayed: outdated year/stats, missing AI fan-out sub-questions, buried direct answers, bloated intros, or weak structure.
3. Output a **Delta Refresh Plan** + revised sections rather than gratuitously rewriting strong paragraphs that already rank.

## Output Format

```markdown
# Content Package: <Topic>

## SEO & GEO Metadata
- Slug: /...
- Title Tag (XX chars): ...
- Meta Description (XX chars): ...
- Target Intent & Thesis: ...

## Full Article Draft
<Publication-ready Markdown with tables, citations, and explicit [INSERT DATA] flags where owner proof is needed>

## Internal Linking & Visual Asset Brief
## JSON-LD Schema Snippet
## Recommended Post-Draft Gate
- Run `humanizer-ai-cleanup` for deep voice polish
- Run `content-quality-eeat` for 90+ publish scoring
```
