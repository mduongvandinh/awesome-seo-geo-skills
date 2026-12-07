---
name: humanizer-ai-cleanup
description: >
  Remove signs of AI-generated writing from prose so it reads like a natural,
  specific human writer without altering facts or meaning. Targets AI staging
  patterns ("not X, but Y", dramatic one-line closers, staged run-ups), rhythmic
  tells (forced triads, em-dash abuse, stacked qualifiers), inflated AI buzzwords,
  chatbot residue, invisible Unicode watermarks, and applies Seven Sweeps copy
  tightening. Use when editing drafts, blog posts, landing pages, or docs that
  sound AI-written. Not for technical SEO audits or schema generation.
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: content
  upstream_sources: "blader/humanizer, coreyhaines31/marketingskills, AgriciDaniel/claude-seo"
---

# Humanizer & AI-Tell Cleanup

Rewrite AI-sounding prose so it reads like an authentic human expert — preserving every fact, number, link, code block, and intent while removing structural, rhythmic, and lexical AI tells.

## Core Rules Before Editing

1. **Match the Writer's Voice First**: If the user provides a writing sample, mirror its sentence length, punctuation, register, and transitions. A user sample overrides stylistic rules below.
2. **Respect Register**: Technical docs, legal text, and reference specs stay plain and neutral; essays and blogs keep personality, concrete opinions, and natural cadence. Leave genuinely human informal text alone if it has no AI tells.
3. **Never Alter Facts or Structure**: In file mode, modify prose ONLY — keep code blocks, inline code, CLI commands, YAML frontmatter, URLs, and verified numbers untouched.
4. **Rewrite Around the Point**: Do not merely swap synonyms word-for-word; state each point directly and vary sentence length naturally.

## Taxonomy of AI Writing Tells to Eliminate

### A. Staging Instead of Stating (Highest-Frequency Tells — Act on 1 Sighting)
1. **"Not X, but Y" Contrasts**: *"It's not just about speed; it's about trust."* / *"This isn't a tool—it's a movement."* / *"This does not mean X. It means Y."* / Clipped negative tails (*"..., no guesswork."*).
   - **Fix**: State the actual claim directly. Keep a contrast ONLY when the negative half corrects a real misconception the reader holds.
2. **Dramatic One-Line Closers & Fragments**: *"That is the real win."* / *"Read that again."* / *"Let that sink in."* / *"No fluff. No filler. Just results."* / Summary sentences that merely explain the example the reader just saw.
   - **Fix**: Cut repeating closers; merge choppy fragment chains into one concrete sentence.
3. **Staged Run-Ups & Throat-Clearing**: *"In today's rapidly evolving landscape..."* / *"Here's the uncomfortable truth:"* / *"Let's dive in."* / *"When it comes to..."*
   - **Fix**: Delete the opener and start directly with the fact or argument.
4. **Arguing With No One**: Inventing straw-man skepticism (*"Many people think X is dead..."*) just to knock it down.

### B. Rhythm by Rule
5. **Forced Triads (Rule of Three Everywhere)**: Packing every sentence with three parallel nouns/adjectives (*"fast, scalable, and resilient"* / *"clarity, velocity, and precision"*). Use 2 items when there are 2, or 4 when there are 4.
6. **Em-Dash Abuse (`—`)**: Using em-dashes as a universal connector in every paragraph. Replace most with periods, commas, or parentheses.
7. **Repeated Sentence Openings & Mechanical Transitions**: Starting consecutive sentences with *"Moreover,"*, *"Furthermore,"*, *"Additionally,"*, *"Ultimately,"*, *"Crucially,"*.
8. **Stacked Qualifiers & Passive Vagueness**: *"arguably"*, *"inherently"*, *"fundamentally"*, *"it is worth noting that"*, missing grammatical subjects (*"Mistakes were made"* → name who did what).
9. **Over-Formatted Bold Lead-In Bullets**: Turn mechanical `- **Speed**: Faster load times.` lists into clean prose or real tables when every section uses the exact same bullet template.

### C. Inflation, Borrowed Authority & Lexical Tells
10. **Stock AI Vocabulary**: Replace or delete inflated fillers — *delve, tapestry, landscape, realm, testament, beacon, pivotal, crucial, underscore, showcase, foster, garner, elevate, streamline, leverage (as filler), empower, game-changer, double-edged sword, navigate the complexities, holistic, seamless, robust, cutting-edge, unlock, supercharge*.
11. **Promotional Puffery**: Replace empty hype (*"industry-leading"*, *"revolutionary"*, *"world-class"*) with verifiable specifics or cut it entirely.
12. **Chatbot Residue**: Strip *"Great question!"*, *"Certainly!"*, *"Here is a breakdown:"*, *"I hope this helps!"*, *"Feel free to..."*.

### D. Invisible Watermark & Character Hygiene
13. **Invisible Unicode Characters**: Detect and strip zero-width spaces (`U+200B`), zero-width non-joiners (`U+200C`), zero-width joiners (`U+200D`), soft hyphens (`U+00AD`), word joiners (`U+2060`), BOMs (`U+FEFF`), and unnecessary non-breaking spaces (`U+00A0`) pasted from LLM UIs.

## Quick Seven-Sweeps Tightening Pass

After removing AI tells, do one fast pass across the **Seven Sweeps**:
1. **Clarity**: Can every sentence be understood on first read?
2. **Voice**: Does it sound like one consistent human author?
3. **So What**: Does every claim explain why it matters to the reader?
4. **Prove It**: Are unsupported claims backed by specifics or flagged for data?
5. **Specificity**: Replace vague nouns (*"solutions"*, *"insights"*) with concrete ones.
6. **Natural Rhythm**: Mix short punchy sentences (6–10 words) with longer explanatory ones (18–26 words).
7. **Zero Friction**: Cut redundant paragraphs by 10–20% without losing meaning.

## Two-Pass Execution & Output Modes

1. **Pass 1**: Rewrite the draft to state every point directly and cleanly.
2. **Audit Pass**: Re-read Pass 1 specifically hunting for **survivor tells** — *"not X but Y"*, one-line closers, forced triads, leftover em-dashes, and bold-label lists — then polish into the final version.

- **Pasted Text Mode (Default)**: Return the final polished version + a concise bullet list of the main AI tells removed (and any survivor tells caught on pass 2).
- **File Mode**: Read the file from disk, update prose only while preserving code/YAML/links, and report sections reviewed.
- **Embedded Mode** (called inside another workflow): Return ONLY the clean final prose.
