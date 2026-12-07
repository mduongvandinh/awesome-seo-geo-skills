# Awesome SEO & GEO Skills (AI-Era Search Skill Hub)

> **Language:** **English** | [Tiếng Việt (Vietnamese)](README.vi.md)

A unified, deduplicated, **cross-agent skill hub** for **SEO, GEO/AEO (AI Search), Agentic Web Readiness, E-E-A-T Content, Humanizer, Local/E-commerce SEO, Social VoC & Live MCP Analytics** — synthesized from **11 leading open-source repositories** (~350+ raw skills distilled into **22 high-signal super-skills** + an upstream sync CLI).

Built on the open **[Agent Skills standard (`agentskills.io`)](https://agentskills.io)** so a single installation works seamlessly across:

- **Claude Code** (`.claude/skills/` & `.claude-plugin/`)
- **OpenAI Codex** (`.agents/skills/` & `~/.codex/skills/`)
- **Gemini CLI** (`.gemini/skills/` & `~/.gemini/skills/`)
- **Cursor** (`.cursor/skills/`)
- **Antigravity** (`.agent/skills/` & `~/.gemini/antigravity/skills/`)
- **Windsurf / OpenCode / any `npx skills`-compatible agent**

---

## Why This Repo Exists

Installing 11 separate SEO & marketing skill repos dumps **350+ overlapping skills** into your AI agent — bloating system context, causing conflicting triggers (`seo-audit` vs `site-audit` vs `market-seo`), and mixing unrelated Ads/Finance/Recruiting prompts into your SEO workflow.

`awesome-seo-geo-skills` uses a **Hybrid Architecture**:
1. **22 Deduplicated Super-Skills (`skills/`)**: Distills the strongest, 2026-current methodologies from all 11 repos (CORE-EEAT, CITE, Princeton GEO, Lighthouse Agentic Browsing & WebMCP, 3-Tier AI Crawlers, `llms.txt`, 2026 Schema Deprecation Matrix, 12 pSEO Playbooks, Humanizer AI-Tell Cleanup, SXO, SEO Drift Monitor, Local GBP/Service-Area Pages, Social Comment Mining, GA4 AI Referral Tracking) into clean, non-overlapping, agent-agnostic `SKILL.md` modules.
2. **Upstream Registry & On-Demand Sync CLI (`registry/sources.json` + `scripts/sync-upstream.mjs`)**: Pins all 11 upstream repositories, maps all 121 curated upstream skills, checks for upstream updates in one command, and lets you pull any raw upstream `SKILL.md` on demand whenever you need vendor-specific scripts.
3. **Strict Honest-Reporting Gates**: Every skill enforces anti-hallucination rules — agents must never fabricate Domain Rating, traffic numbers, search volumes, or Lighthouse scores they did not measure.

---

## Quick Start (1-Command Install)

### Option 1: Universal `npx skills` CLI (Works Across 40+ AI Agents)

```bash
# Install all 22 super-skills
npx skills add mduongvandinh/awesome-seo-geo-skills

# Or install specific super-skills
npx skills add mduongvandinh/awesome-seo-geo-skills --skill geo-audit --skill humanizer-ai-cleanup
```

### Option 2: Built-In Zero-Dependency Cross-Agent Installer (Profiles + Multi-Agent)

Clone once and install by **profile** into **Claude Code, Codex, Gemini CLI, Cursor, Antigravity, or all at once**:

```bash
git clone https://github.com/mduongvandinh/awesome-seo-geo-skills.git
cd awesome-seo-geo-skills

# Install all 22 skills globally for ALL supported agents
node scripts/install.mjs --agent all --global

# Install only the GEO / AI Search profile into Claude Code + Codex + Gemini CLI for a specific project
node scripts/install.mjs --agent claude,codex,gemini --profile geo-ai --cwd /path/to/your-website

# Install only specific skills into Antigravity globally
node scripts/install.mjs --agent antigravity --skills seo-geo-orchestrator,geo-audit,seo-geo-content-writer,humanizer-ai-cleanup --global

# Preview without writing files
node scripts/install.mjs --agent all --profile seo-core --dry-run
```

**macOS / Linux one-liner:**
```bash
curl -fsSL https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.sh | bash -s -- --agent all --global
```

**Windows PowerShell one-liner:**
```powershell
irm https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.ps1 | iex
```

### Option 3: Claude Code Plugin Marketplace

```bash
/plugin marketplace add mduongvandinh/awesome-seo-geo-skills
/plugin install awesome-seo-geo-skills@awesome-seo-geo-skills
```

---

## Install Profiles (`registry/profiles.json`)

| Profile | Skills | Best For |
|---|---|---|
| `all` | 22 | Complete AI-era SEO + GEO + Content + Local/Ecom + Research suite |
| `geo-ai` | 8 | ChatGPT, Perplexity, Gemini, Google AI Overviews, `llms.txt`, WebMCP & Agentic Web |
| `seo-core` | 8 | Technical SEO, 2026 Schema, Topic Clusters, Programmatic SEO, Drift Monitor & Backlinks |
| `content-humanizer` | 6 | SEO+GEO writing, CORE-EEAT 90+ gate, AI-tell humanizer & SXO intent optimization |
| `local-ecom` | 5 | Google Business Profile, Service Area Pages, E-commerce catalogs & Hreflang i18n |
| `research-intel` | 5 | Keyword/competitor gaps, Social VoC comment mining & live GSC/GA4/MCP analytics |

---

## Complete Catalog of 22 Super-Skills

### 0. Master Orchestrator
| Skill | What It Does |
|---|---|
| [`seo-geo-orchestrator`](skills/seo-geo-orchestrator/SKILL.md) | Master router & workflow planner that classifies business type, picks the right 1–4 sub-skills, and synthesizes unified SEO + GEO executive plans |

### 1. GEO / AEO / AI Search & Agentic Web
| Skill | What It Does |
|---|---|
| [`geo-audit`](skills/geo-audit/SKILL.md) | Full GEO/AEO audit: observed Share of Model, wrong-facts detection, Princeton GEO signals, entity schema & competitor citation analysis |
| [`geo-citability`](skills/geo-citability/SKILL.md) | Passage-level AI citability scoring (0–100), Princeton GEO tactics (+30–40% lift), query fan-out gap checks & before/after rewrites |
| [`geo-crawlers-llms`](skills/geo-crawlers-llms/SKILL.md) | 3-Tier AI crawler reference (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `Google-Extended`), `robots.txt` & `Content-Signal` policies, `llms.txt` / `llms-full.txt` generator & validator |
| [`geo-platform-optimizer`](skills/geo-platform-optimizer/SKILL.md) | Platform-specific optimization rubrics for Google AI Overviews/AI Mode, ChatGPT Web Search, Perplexity AI, Google Gemini & Bing Copilot |
| [`geo-brand-authority`](skills/geo-brand-authority/SKILL.md) | Off-site AI Brand Authority Score (YouTube, Reddit, Wikipedia/Wikidata, LinkedIn, reviews) + peer-relative **CITE** domain credibility & manipulation veto checks |
| [`agentic-web-readiness`](skills/agentic-web-readiness/SKILL.md) | Lighthouse Agentic Browsing (`X/N`), accessibility tree for agents, Markdown content negotiation (`Accept: text/markdown`), `/.well-known` discovery, `ai-catalog.json` & safe **WebMCP** tool registration |

### 2. Core Technical, Architecture & Schema SEO
| Skill | What It Does |
|---|---|
| [`seo-technical-audit`](skills/seo-technical-audit/SKILL.md) | 9-category technical SEO audit: crawlability, indexability, CWV (LCP/INP/CLS), JS SSR parity, redirects, sitemaps, IndexNow & migration gates |
| [`schema-structured-data`](skills/schema-structured-data/SKILL.md) | 2026-current JSON-LD generator & validator (enforces retired types like May 2026 `FAQPage` rich results & `HowTo`, `@graph` inheritance, SSR `Product`/`Offer` rules) + OG/Twitter metadata |
| [`site-architecture-clusters`](skills/site-architecture-clusters/SKILL.md) | SERP-overlap semantic topic clustering, hub-and-spoke pillar hierarchy, internal link matrices & cannibalization resolution |
| [`programmatic-seo`](skills/programmatic-seo/SKILL.md) | 12 Programmatic SEO playbooks, anti-doorway unique-value gates (`>= 35–40%` unique data), modular templates & staged pilot indexation |
| [`seo-drift-monitor`](skills/seo-drift-monitor/SKILL.md) | "Git for SEO": capture HTML/meta/robots/schema baselines, diff deployments by severity (P0–P2) & triage traffic drops |

### 3. Content, E-E-A-T, Humanizer & SXO
| Skill | What It Does |
|---|---|
| [`seo-geo-content-writer`](skills/seo-geo-content-writer/SKILL.md) | Two-track article engine: SERP + AI fan-out brief → human-expert draft → classic on-page SEO + GEO citation blocks + schema |
| [`content-quality-eeat`](skills/content-quality-eeat/SKILL.md) | Google Who/How/Why heuristic, **CORE-EEAT** 8-dimension auditor with publish veto gates & **Expert Panel** recursive scoring loop (target 90+/100) |
| [`humanizer-ai-cleanup`](skills/humanizer-ai-cleanup/SKILL.md) | Clinical removal of AI writing tells (staging contrasts, one-line closers, forced triads, em-dash abuse, stock AI buzzwords, invisible Unicode watermarks) + Seven Sweeps copy tightening |
| [`sxo-intent-optimizer`](skills/sxo-intent-optimizer/SKILL.md) | Search Experience Optimization: SERP backwards analysis, page-type mismatch detection, first-screen check, user stories & wireframe prescriptions |

### 4. Specialty SEO (Local, E-Commerce, International & Off-Page)
| Skill | What It Does |
|---|---|
| [`local-seo-gbp`](skills/local-seo-gbp/SKILL.md) | 90-day Local SEO plan, Google Business Profile Top-3 competitive gap audit, authentic anti-doorway Service Area Pages & 4-week GBP post calendar |
| [`ecommerce-intl-seo`](skills/ecommerce-intl-seo/SKILL.md) | E-commerce collection/PDP/faceted-nav/OOS/SSR Product schema + strict 8-point International **Hreflang** validator & generator |
| [`backlinks-link-building`](skills/backlinks-link-building/SKILL.md) | Backlink Health Score (strict honest-data gate), anchor/toxic/disavow discipline & 7-step link + AI-citation acquisition loop |

### 5. Research, Social VoC & Live Data (GSC / GA4 / MCP)
| Skill | What It Does |
|---|---|
| [`keyword-competitor-intel`](skills/keyword-competitor-intel/SKILL.md) | Impact × Confidence buyer-stage keyword research, competitor teardown/SWOT, Alternative/Comparison strategy & executable Content Attack Briefs |
| [`social-audience-intel`](skills/social-audience-intel/SKILL.md) | Reddit/YouTube/TikTok/X/LinkedIn comment mining, social listening briefs, trend discovery & video transcript intelligence feeding SEO/GEO |
| [`seo-live-data-mcp`](skills/seo-live-data-mcp/SKILL.md) | Real-data SEO & GEO via GSC/GA4/MCP connectors: real GA4 AI-engine referral tracking, striking-distance wins (pos 4–20), CTR anomalies, content decay & SEO vs. Ads check |

---

## Upstream Sync & On-Demand Raw Skill Retrieval

All **11 source repositories** are tracked in [`registry/sources.json`](registry/sources.json) with exact pinned commits and curated skill maps:

```bash
# Check if any of the 11 upstream repos has newer commits
npm run sync:status

# Browse all 121 curated upstream skills (optionally filter by repo or keyword)
npm run sync:list
node scripts/sync-upstream.mjs list --query geo
node scripts/sync-upstream.mjs list --repo claude-seo

# Pull any specific original upstream SKILL.md on demand into upstream-cache/
node scripts/sync-upstream.mjs pull claude-seo skills/seo-agentic/SKILL.md
```

---

## Synthesized From 11 Open-Source Repositories

Full attributions, licenses, and exact skill mappings live in [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) and [`NOTICE`](NOTICE):

1. [`AgriciDaniel/claude-seo`](https://github.com/AgriciDaniel/claude-seo) *(MIT)*
2. [`zubair-trabzada/geo-seo-claude`](https://github.com/zubair-trabzada/geo-seo-claude) *(MIT)*
3. [`Auriti-Labs/geo-optimizer-skill`](https://github.com/Auriti-Labs/geo-optimizer-skill) *(MIT)*
4. [`aaron-he-zhu/aaron-marketing-skills`](https://github.com/aaron-he-zhu/aaron-marketing-skills) *(Apache-2.0)*
5. [`coreyhaines31/marketingskills`](https://github.com/coreyhaines31/marketingskills) *(MIT)*
6. [`blader/humanizer`](https://github.com/blader/humanizer) *(MIT)*
7. [`boringmarketer/boring-marketing-skills`](https://github.com/boringmarketer/boring-marketing-skills) *(MIT)*
8. [`Ryze-AI-Adgent/open-seo-mcp-claude-skills`](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) *(MIT)*
9. [`ericosiu/ai-marketing-skills`](https://github.com/ericosiu/ai-marketing-skills) *(MIT)*
10. [`ScrapeCreators/social-media-research-skills`](https://github.com/ScrapeCreators/social-media-research-skills) *(MIT)*
11. [`zubair-trabzada/ai-marketing-claude`](https://github.com/zubair-trabzada/ai-marketing-claude) *(MIT)*

---

## Validation & Contributing

```bash
npm run validate
```

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`AGENTS.md`](AGENTS.md) for authoring rules.

## License

Original synthesis, installer, validator, and sync tooling are licensed under the **MIT License** ([`LICENSE`](LICENSE)). Derivative concepts from `aaron-he-zhu/aaron-marketing-skills` are attributed under **Apache-2.0** ([`NOTICE`](NOTICE)).
