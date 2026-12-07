---
name: social-audience-intel
description: >
  Mine Voice-of-Customer (VoC) intelligence from social platforms (Reddit,
  YouTube, TikTok, X, LinkedIn, Instagram, forums) — comment mining, social
  listening briefs, emerging trend discovery, transcript intelligence, and
  audience research — to feed SEO keyword discovery, PAA/AI query fan-out,
  E-E-A-T angles, and off-site GEO brand authority. Use when researching real
  customer phrasing, objections, viral topics, or brand sentiment on social
  channels. Not for paid social ad buying.
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: research-intel
  upstream_sources: "ScrapeCreators/social-media-research-skills, boringmarketer/boring-marketing-skills"
---

# Social, Audience & Voice-of-Customer Intelligence for SEO & GEO

Extract authentic buyer language, unaddressed questions, recurring objections, and emerging trends from public social discussions and video transcripts — turning raw social signals into search rankings and AI citations.

## Why Social Intelligence Supercharges SEO & GEO

1. **Zero-Volume Goldmine Keywords**: Keyword tools lag behind real human problems by 6–12 months. Reddit threads, YouTube comments, and TikTok replies reveal the exact multi-word questions buyers ask AI engines *today*.
2. **Exact Language for CTR & AI Query Fan-Out**: Using customers' exact phrasing in H2s, FAQs, and meta titles boosts CTR and matches conversational prompts in ChatGPT/Perplexity.
3. **GEO Brand Signal Discovery**: YouTube and Reddit are two of the strongest off-site citation feeders for AI models — listening reveals where competitors win consensus and where your brand is misunderstood.

## 4 Core Research Workflows

### 1. Comment Mining (Voice-of-Customer Extraction)
From public comment threads (Reddit posts, YouTube tutorials/reviews, TikTok/IG/LinkedIn discussions, or user-pasted transcripts/exports):
- **Recurring Questions**: Unanswered *"how do I..."* and *"does X work with Y?"* questions → direct H2/FAQ/article candidates.
- **Objections & Switching Triggers**: Why buyers hesitate, cancel competitors, or distrust vendor claims → direct Comparison/Alternative page sections.
- **Exact Verbatim Phrases**: Quote natural buyer phrasing (with source links/context) instead of rewriting into corporate jargon.
- **Demand / Buying Intent Signals**: Explicit requests for recommendations, templates, pricing, or alternatives.

### 2. Social Listening Brief (Brand / Category Pulse)
Audit what people actually say about a brand, product, or niche across platforms:
- **Top Themes** (grouped with approximate frequency & sample citations — never extrapolate tiny sample sizes as statistical market truth!).
- **Sentiment Caveats**: Note platform skew (e.g., Reddit skews skeptical/technical; LinkedIn skews polished/B2B; support threads skew negative).
- **Notable High-Engagement Posts / Videos**: Identify outlier threads currently ranking in Google SERPs (`Discussions & Forums`, YouTube carousels) or cited by AI engines.
- **Misconceptions / Wrong Facts**: Flag recurring inaccuracies that need a canonical clarifying page on your site.

### 3. Trend Discovery & Early Topic Capture
Spot rising topics, workflows, tools, and pain points before keyword tools report volume:
- Identify breakout creator topics, recurring comment patterns, and sudden question spikes.
- Separate **durable search trends** (build evergreen hub/guide) from **short-lived news spikes** (ship fast reactive commentary/comparison).
- Translate top trends into **SEO/GEO Content Angles** + suggested publishing format.

### 4. Transcript Intelligence (Video & Podcast Atomization)
From YouTube videos, podcasts, webinars, or interviews:
- Extract core theses, quotable expert claims (with timestamps), counter-intuitive insights, and recurring frameworks.
- Map each transcript into **Searchable Assets** (SEO/GEO guide, comparison table, glossary entry) + **Shareable Atoms** (short summaries, social threads) while maintaining entity consistency across YouTube and the website.

## Quality Guardrails

- **Cite Observed Evidence**: Always link or reference the specific post, thread, video, or dataset examined; clearly state sample size and limitations.
- **No Fabricated Quotes**: Never invent fake Reddit comments or customer testimonials. If live social scraping/search tools (e.g., ScrapeCreators API, web search) are unavailable, ask the user for raw threads/URLs/transcripts or state what requires live collection.
- **Respect Privacy**: Analyze public content only; anonymize personal handles when summarizing private/consumer comments unless quoting public creators/brands.

## Output Format

```markdown
# Social & VoC Intelligence Brief: <Topic / Brand>
- Sources & Sample Scope: <platforms / threads / transcripts analyzed>
- Sentiment & Platform Caveats: ...

## Top Voice-of-Customer Themes
## High-Intent Audience Questions (→ SEO H2s & AI Fan-Out Sub-Queries)
## Objections, Complaints & Competitor Weaknesses
## Exact Buyer Language to Reuse (Verbatim Phrases)
## Prioritized SEO / GEO Content & Brand-Authority Actions
| Opportunity | Source Signal | Recommended Target Page / Format | Next Skill |
```
