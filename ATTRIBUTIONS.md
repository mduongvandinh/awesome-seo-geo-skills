# Upstream Attributions & Credit Matrix

`awesome-seo-geo-skills` exists to unify, deduplicate, and make cross-agent portable the best open-source SEO, GEO/AEO, Agentic Web, Content, Humanizer, and Search Research methodologies published by the community.

Full credit belongs to the authors and maintainers of the **11 upstream repositories** below. Please star and support their original work!

## Upstream Repositories (11 Sources)

| # | Repository | License | Core Contributions Synthesized | Mapped Super-Skills |
|---|---|---|---|---|
| 1 | [AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) | MIT | 2026 Schema deprecation matrix, Agentic Browsing & WebMCP readiness, SXO backwards analysis, SERP-overlap topic clustering, SEO Drift Monitor, Technical/E-commerce/Hreflang/Backlinks | `seo-geo-orchestrator`, `geo-audit`, `agentic-web-readiness`, `seo-technical-audit`, `schema-structured-data`, `site-architecture-clusters`, `programmatic-seo`, `seo-drift-monitor`, `content-quality-eeat`, `sxo-intent-optimizer`, `local-seo-gbp`, `ecommerce-intl-seo`, `backlinks-link-building`, `seo-live-data-mcp` |
| 2 | [zubair-trabzada/geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude) | MIT | Passage Citability Rubric (0–100), 3-Tier AI Crawler Access Reference, `llms.txt` spec, 5-Platform GEO Optimizer, Brand Authority Score (YouTube/Reddit/Wikipedia/LinkedIn) | `seo-geo-orchestrator`, `geo-audit`, `geo-citability`, `geo-crawlers-llms`, `geo-platform-optimizer`, `geo-brand-authority`, `schema-structured-data`, `seo-technical-audit` |
| 3 | [Auriti-Labs/geo-optimizer-skill](https://github.com/Auriti-Labs/geo-optimizer-skill) | MIT | Princeton GEO visibility levers (+30–40% via citations, statistics, quotations, fluency) & GeoReady audit-to-fix workflow | `geo-audit`, `geo-citability`, `geo-crawlers-llms`, `schema-structured-data` |
| 4 | [aaron-he-zhu/aaron-marketing-skills](https://github.com/aaron-he-zhu/aaron-marketing-skills) | Apache-2.0 | CORE-EEAT 8-dimension Content Quality Auditor Gate, CITE Domain Credibility Gate, Impact × Confidence keyword prioritization & skill handoff contracts | `seo-geo-orchestrator`, `geo-citability`, `geo-brand-authority`, `seo-technical-audit`, `schema-structured-data`, `content-quality-eeat`, `keyword-competitor-intel` |
| 5 | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | MIT | 12 Programmatic SEO playbooks, AI SEO Query Fan-Out, Searchable vs. Shareable strategy, Seven Sweeps copy editing, Site Architecture & Link Building loop | `geo-citability`, `seo-technical-audit`, `schema-structured-data`, `site-architecture-clusters`, `programmatic-seo`, `seo-geo-content-writer`, `humanizer-ai-cleanup`, `backlinks-link-building`, `keyword-competitor-intel` |
| 6 | [blader/humanizer](https://github.com/blader/humanizer) | MIT | Clinical AI-writing pattern taxonomy (Staging, Rhythm, Inflation, Chatbot residue) & 2-pass voice-preserving prose humanization | `humanizer-ai-cleanup`, `seo-geo-content-writer` |
| 7 | [boringmarketer/boring-marketing-skills](https://github.com/boringmarketer/boring-marketing-skills) | MIT | Two-track SEO+GEO content pipeline, Observed Share-of-Model AI search audit, 90-day Local SEO Plan, GBP Top-3 Audit & anti-doorway Service Area Pages | `geo-audit`, `seo-geo-content-writer`, `local-seo-gbp`, `programmatic-seo`, `keyword-competitor-intel` |
| 8 | [Ryze-AI-Adgent/open-seo-mcp-claude-skills](https://github.com/Ryze-AI-Adgent/open-seo-mcp-claude-skills) | MIT | Live-data GA4 AI-engine referral tracking, GSC rank-mover tracking, CTR anomalies, decaying pages, striking-distance keywords & SEO vs. Ads check | `seo-live-data-mcp`, `geo-audit`, `keyword-competitor-intel`, `backlinks-link-building` |
| 9 | [ericosiu/ai-marketing-skills](https://github.com/ericosiu/ai-marketing-skills) | MIT | SEO Ops closed loop (Content Attack Briefs, GSC Optimizer, Trend Scout) & Auto-Assembled Expert Panel recursive 90+ scoring loop | `content-quality-eeat`, `keyword-competitor-intel`, `seo-live-data-mcp`, `seo-geo-content-writer` |
| 10 | [ScrapeCreators/social-media-research-skills](https://github.com/ScrapeCreators/social-media-research-skills) | MIT | Voice-of-Customer comment mining, Social Listening Briefs, Trend Discovery, Transcript Intelligence & Audience Research for SEO/GEO | `social-audience-intel`, `geo-brand-authority`, `keyword-competitor-intel` |
| 11 | [zubair-trabzada/ai-marketing-claude](https://github.com/zubair-trabzada/ai-marketing-claude) | MIT | Competitive intelligence (SWOT, steal-worthy tactics, Alternative Page strategy) & comprehensive SEO content audit templates | `keyword-competitor-intel`, `seo-technical-audit`, `content-quality-eeat` |

## Inspecting or Pulling Original Upstream Skills

Exact pinned commit SHAs and all 121 curated upstream `SKILL.md` paths are tracked in [registry/sources.json](registry/sources.json). You can inspect or download any original upstream skill on demand:

```bash
node scripts/sync-upstream.mjs list
node scripts/sync-upstream.mjs status
node scripts/sync-upstream.mjs pull claude-seo skills/seo-agentic/SKILL.md
```
