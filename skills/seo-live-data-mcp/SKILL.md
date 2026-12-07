---
name: seo-live-data-mcp
description: >
  Run real-data SEO and GEO diagnostics using live analytics and search
  connectors (Google Search Console, GA4, Bing Webmaster, DataForSEO, Ahrefs,
  SE Ranking, Firecrawl, PostHog, Matomo, or Ryze AI SEO MCP). Measures actual
  AI-engine referral traffic (ChatGPT, Perplexity, Claude, Gemini) from GA4,
  GSC rank movers, striking-distance keywords, CTR anomalies, decaying pages,
  and SEO vs. Paid Ads cannibalization. Use when live telemetry/MCP tools or
  CSV exports are available. Not for static page-only reviews without data.
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: research-intel
  upstream_sources: "Ryze-AI-Adgent/open-seo-mcp-claude-skills, AgriciDaniel/claude-seo, ericosiu/ai-marketing-skills"
---

# Live-Data SEO & GEO Analytics (GSC, GA4 & MCP Workflows)

Turn real first-party search and analytics data (via connected MCP servers, APIs, CLI scripts, or exported CSVs) into concrete, zero-guesswork SEO and GEO decisions.

## Supported Data Sources (Auto-Detect First)

Before running analysis, check what live tools or files are available in the current session:
1. **Connected MCP Servers / APIs**: Google Search Console (GSC), Google Analytics 4 (GA4), Bing Webmaster, Ryze AI SEO MCP, DataForSEO, Ahrefs, SE Ranking, Firecrawl, PostHog, Matomo, Profound.
2. **User-Exported Files**: GSC Performance CSVs (Queries / Pages / Period Comparison), GA4 Traffic Acquisition CSVs, Screaming Frog / Sitebulb / Ahrefs exports.
3. **Fallback Mode**: If no live connector or export is present, state clearly what is missing and provide the exact 2-minute GSC/GA4 export steps (or MCP setup checklist) rather than inventing numbers.

## Cost & Quota Guardrail

Before invoking paid per-call APIs (e.g., DataForSEO, Ahrefs API, Firecrawl bulk crawls), estimate call volume/cost and confirm scope with the user for large batch runs (`> 50` URLs or `> 100` keywords).

## 6 Core Live-Data Workflows

### 1. Real AI-Engine Visibility Audit (GA4 Referral Data — Not Just Prompt Sampling)
Filter GA4 sessions/conversions by real AI referral sources (`sessionSource` / `pageReferrer` regex):
`chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|bing\.com/chat|meta\.ai|you\.com`
- Report: **Sessions, Engaged Sessions, Engagement Rate, Conversions, and Top Landing Pages** broken down by AI engine (MoM / QoQ trend).
- Diagnose which page formats actually earn AI clicks on this site — double down on winning templates and hand off underperforming pages to `geo-citability`.

### 2. Striking-Distance Quick Wins (GSC Positions 4–20)
Filter GSC Queries/Pages with:
- Average position `4.0 – 20.0`, high impressions, and commercial/relevant intent.
- Group by landing page so multiple striking-distance queries strengthen one page.
- Prescribe exact lifts: title/CTR improvement, missing sub-query sections, internal link boost (`site-architecture-clusters`), or intent/format fix (`sxo-intent-optimizer`).

### 3. CTR Anomaly Detection (High Rank, Underperforming Clicks)
Find queries ranking in Positions `1–5` with CTR significantly below expected curve for that position:
- Separate **SERP-induced CTR compression** (AI Overviews, heavy ads, zero-click definitions) from **fixable snippet weakness** (weak/truncated title, wrong year, missing brand hook, uncompelling meta description).

### 4. Content Decay & Rank-Mover Tracking (Period-over-Period)
Compare two equal windows (e.g., Last 28 Days vs. Previous 28 Days, or YoY to strip seasonality):
- **Top Losers (Decaying Pages)**: Pages down `>= 20%` in clicks or `>= 3` positions.
- **Top Winners**: Emerging queries/pages gaining traction (expand & interlink immediately).
- Correlate drop dates against site deployments (`seo-drift-monitor`) and known Google core/spam updates.

### 5. Indexation & Coverage Health (GSC Pages Report)
Inspect non-indexed buckets:
- `Crawled — currently not indexed` (quality/thin/duplication/pSEO signal — prioritize fixing!)
- `Discovered — currently not indexed` (crawl budget / internal linking signal)
- `Duplicate without user-selected canonical` / `Alternate page with proper canonical`
- `Soft 404` / `Blocked by robots.txt` / `Excluded by noindex`

### 6. SEO vs. Paid Ads Cannibalization Check (When Ads Data Is Connected)
Identify branded or non-branded keywords where you rank `#1` organically with high organic CTR yet spend heavily on Paid Search without incremental conversion lift — flag candidates for holdout/incrementality testing.

## Output Format

```markdown
# Live-Data SEO & GEO Performance Brief: <Property>
- Data Sources & Date Ranges: <GSC / GA4 / MCP — exact dates compared>

## Executive KPI Snapshot
| Metric | Previous Period | Current Period | Delta | Status |

## 1. Real AI Search Referral Performance (GA4 by Engine & Top Cited Pages)
## 2. Top Striking-Distance Quick Wins (Positions 4–20)
## 3. CTR Anomalies & Snippet Fixes
## 4. Decaying Pages & Rank Movers (Action Plan)
## 5. Next 5 Actions (Ranked by Revenue/Traffic Impact)
```
