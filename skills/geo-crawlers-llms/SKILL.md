---
name: geo-crawlers-llms
description: >
  Audit and configure AI crawler access (robots.txt, meta robots, X-Robots-Tag,
  Content-Signal, Cloudflare/WAF) and generate or validate llms.txt and
  llms-full.txt files. Separates search/retrieval bots from training-only
  crawlers so sites maximize AI search visibility without losing control.
  Use when asked about AI bots, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot,
  Google-Extended, robots.txt for AI, or llms.txt. Not for full Lighthouse
  WebMCP / Agentic Browsing UX audits (use agentic-web-readiness).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "zubair-trabzada/geo-seo-claude, AgriciDaniel/claude-seo, Auriti-Labs/geo-optimizer-skill"
---

# AI Crawler Access & `llms.txt` Standard

Audit, configure, and validate how AI search engines and LLM agents discover and crawl a site across `robots.txt`, HTTP headers, `Content-Signal`, and `llms.txt`.

## 3-Tier AI Crawler Reference

Always distinguish **AI Search/Retrieval crawlers** from **Model Training crawlers** — blocking search bots makes a site invisible in AI answers even when the user wanted only to block training.

### Tier 1: AI Search & User-Triggered Retrieval (RECOMMEND: ALLOW for Visibility)
| User-Agent | Operator | Function | Blocking Impact |
|---|---|---|---|
| `OAI-SearchBot` | OpenAI | ChatGPT Search indexing (NOT model training) | Invisible in ChatGPT Search |
| `ChatGPT-User` | OpenAI | Live user-requested browsing in ChatGPT | Users cannot ask ChatGPT to read your URLs |
| `PerplexityBot` | Perplexity | Perplexity search index & citations | Invisible in Perplexity (high-CTR referral source) |
| `Perplexity-User` | Perplexity | User-triggered live fetches | Breaks on-demand Perplexity reading |
| `Claude-SearchBot` | Anthropic | Claude web search indexing | Invisible in Claude Search |
| `Claude-User` | Anthropic | User-triggered browsing in Claude | Users cannot ask Claude to inspect your page |
| `Googlebot` | Google | Google Search + AI Overviews + AI Mode | Removes site from Google Search & AIO |
| `Bingbot` | Microsoft | Bing Search + Copilot + ChatGPT fallback index | Hurts Copilot & secondary AI search indices |

### Tier 2: Dual-Purpose / Ecosystem Crawlers (ALLOW for Max Visibility, or Policy-Controlled)
| User-Agent | Operator | Function | Notes |
|---|---|---|---|
| `GPTBot` | OpenAI | Model training + broader OpenAI crawl | Blocking does NOT block `OAI-SearchBot`, but reduces pre-training brand knowledge |
| `ClaudeBot` | Anthropic | Model training & ecosystem retrieval | Blocking reduces Claude model knowledge |
| `Google-Extended` | Google | Gemini training & grounding data | Does NOT affect classic Google Search rankings |
| `Applebot-Extended` | Apple | Apple Intelligence training | Does NOT block standard `Applebot` search |
| `Amazonbot` | Amazon | Alexa / Amazon Q & Rufus answers | Important for e-commerce & product discovery |
| `DuckAssistBot` | DuckDuckGo | Duck.ai instant answers | Search-aligned |

### Tier 3: Training-Only / Scraper Crawlers (Strategic Choice: ALLOW or BLOCK)
- `CCBot` (Common Crawl — widely used in open-source LLM pretraining; blocking reduces open-model awareness, allowing increases scrape load)
- `Bytespider` (ByteDance — aggressive crawl rate; often blocked if causing server load)
- `meta-externalagent` (Meta AI training/features)
- `Diffbot`, `cohere-ai`, `anthropic-ai` (legacy)

## Audit Procedure

1. **Fetch & Parse `/robots.txt`**:
   - Check wildcard `User-agent: *` rules first — remember an explicit `User-agent: <Bot>` block overrides `*`, it does NOT inherit `*` rules.
   - Check for Cloudflare Managed `robots.txt` blocks or accidental `Disallow: /` on docs/blog/products.
   - Verify `Sitemap:` directive is present and uses canonical HTTPS URLs.
   - Inspect `Content-Signal` directives (e.g., `Content-Signal: ai-train=no, search=yes, ai-input=yes`) where supported.
2. **Check Page-Level & HTTP Header Signals**:
   - `<meta name="robots" content="noindex, noai, noimageai, nosnippet">`
   - `X-Robots-Tag` HTTP response headers (especially on PDFs, Markdown, and API docs).
   - Remember: `nosnippet` or overly restrictive `max-snippet` directly prevents AI Overviews and answer engines from quoting passages.
3. **Check SSR vs Client-Side Rendering**:
   - Fetch raw HTML without executing JS; verify main copy, headings, tables, and links exist in initial HTML.
4. **Verify True HTTP 404 Behavior**:
   - Request a nonexistent path (e.g., `/this-page-should-404-check`); confirm status `404` (not a SPA catch-all `200`, which breaks `llms.txt` and discovery validators).
5. **Audit `/llms.txt` and `/llms-full.txt`**:
   - Confirm HTTP `200`, `text/plain` or `text/markdown` content-type, UTF-8 encoding.
   - Validate spec compliance (see below).

## Ready-to-Use `robots.txt` Policy Templates

### Policy A: Maximum AI Search Visibility (Allow Search + Training)
```txt
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/private/

# Tier 1 AI Search & User Agents
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Claude-SearchBot
User-agent: Claude-User
Allow: /

Sitemap: https://example.com/sitemap.xml
```

### Policy B: Search-Only (Allow AI Citations, Opt Out of Model Training)
```txt
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

# Allow live AI search & user-triggered citations
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: PerplexityBot
User-agent: Perplexity-User
User-agent: Claude-SearchBot
User-agent: Claude-User
Allow: /

# Opt out of training-focused crawlers
User-agent: GPTBot
User-agent: ClaudeBot
User-agent: Google-Extended
User-agent: CCBot
User-agent: Bytespider
Disallow: /

Sitemap: https://example.com/sitemap.xml
```

*Security Rule: Never rely on `robots.txt` to protect private data — user-triggered agents and non-compliant scrapers may ignore it. Protect private routes with real authentication.*

## `llms.txt` Specification & Generation

Place at `https://<domain>/llms.txt` (curated index, ideally < 15 KB) and optionally `/llms-full.txt` (concatenated full Markdown documentation for single-fetch ingestion).

```markdown
# <Brand or Site Name>

> <1-2 sentence authoritative entity summary: what it is, who it serves, core differentiator.>

Key facts:
- Founded / Operator: <Entity>
- Primary Category: <Category>
- Pricing / Model: <Concise factual summary>

## Core Documentation
- [Page Title](https://example.com/path): Concise 1-line description of what facts this page answers.
- [Pricing & Plans](https://example.com/pricing): Current tiers, limits, and enterprise options.

## Guides & Reference
- [Guide Title](https://example.com/guides/topic): Key benchmark or workflow covered.

## Optional
- [Changelog](https://example.com/changelog): Release history and dated updates.
```

### `llms.txt` Quality Gate
- Single H1 (`# Site Name`) followed immediately by a `>` blockquote summary.
- Every URL is absolute HTTPS, returns `200`, and matches canonical URLs (no redirect chains, no UTM parameters).
- Links are grouped under clean H2 sections with factual descriptions (not marketing slogans).
- Keep under ~50–100 high-signal links; move secondary archive pages under `## Optional`.
- Note honestly: `llms.txt` is an emerging discovery standard adopted by developer tools, agents, and some AI crawlers — treat it as a high-clarity complement to (not a replacement for) `sitemap.xml`, clean HTML, and schema.
