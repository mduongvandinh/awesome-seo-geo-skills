---
name: agentic-web-readiness
description: >
  Audit and fix website readiness for autonomous AI browsing agents: Lighthouse
  Agentic Browsing fraction (X/N), accessibility tree for agents, robots.txt
  Content-Signal, WAF handling of agent traffic, llms.txt, Markdown delivery
  (Accept: text/markdown), /.well-known discovery files, ai-catalog.json, and
  WebMCP tool registration and safety. Use when preparing a site or web app for
  AI agents that browse, read, or transact. Not for content copywriting.
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: geo-aeo
  upstream_sources: "AgriciDaniel/claude-seo, Auriti-Labs/geo-optimizer-skill"
---

# Agentic Web & Browsing Readiness

Ensure a website is reliably readable, navigable, and safely operable by autonomous AI browsing agents (browser-use agents, search agents, and WebMCP clients).

## Honest-Reporting Rules

1. **Lighthouse Fraction Precision**: If reporting a Lighthouse `AGENTIC_BROWSING` score, report the exact `X/N` fraction as computed (N is at most 6; N/A and informative audits drop out). Never convert `X/N` to a percentage and never invent a score without running PSI v5 / Lighthouse.
2. **Separate Local Heuristics from Lighthouse**: Present manual/local accessibility-tree heuristics separately from official Lighthouse results.
3. **Authorized WAF Testing Only**: Never run active spoofed User-Agent matrices against a third-party domain without the site owner's authorization; report unverified WAF checks as `NOT TESTED`.
4. **Strict Priority Order**: Fix **P0** failures before recommending P2/P3 enhancements.

## Agent Readiness Priority Checklist

### P0 — Critical Blockers (Fix First)
| Area | Requirement | Why Agents Fail Without It |
|---|---|---|
| **Accessibility Tree** | Every interactive element (`button`, `a`, `input`, `select`) has an accurate accessible name, valid ARIA role, and is not hidden from the a11y tree (`aria-hidden="true"` on live controls). | Browser agents locate controls primarily via the accessibility tree, not pixel heuristics. |
| **Visual & DOM Stability** | `CLS <= 0.1` with no layout jumps during load or interaction. | Shifting DOM elements cause agents to misclick wrong buttons or abort tasks. |
| **Server-Rendered Content** | Primary content, navigation, and product/pricing data exist in initial HTML without heavy JS-only gating. | Retrieval agents and headless fetchers often read raw HTML first. |
| **Deliberate `robots.txt`** | Reachable `robots.txt` with explicit, intentional rules per AI agent category (no accidental `Disallow: /`). | Accidental blanket blocks cut off search and browsing agents. |
| **WAF & Anti-Bot Access** | Verified bots and legitimate signed agents are not trapped in infinite CAPTCHA loops on public content pages. | Hard CAPTCHA walls make public docs/catalogs completely inaccessible to agents. |

### P1 — High-Impact Agent Ergonomics & Discovery
- **True HTTP 404s**: Unknown URLs MUST return HTTP `404` (a SPA catch-all `200` breaks `llms.txt`, `/.well-known`, and schema discovery).
- **Real Auth for Private Paths**: Protect private admin/account endpoints with real authentication — never rely solely on `robots.txt` (user-triggered agents may ignore `robots.txt`).
- **Content-Signal Directives**: Include `Content-Signal` (e.g., `search=yes, ai-input=yes, ai-train=...`) in `robots.txt` groups where desired.
- **`llms.txt` Discovery**: Clean, valid `/llms.txt` pointing to canonical key pages (see `geo-crawlers-llms`).
- **Markdown Delivery**: Serve clean Markdown via `.md` twin URLs or HTTP content negotiation (`Accept: text/markdown` returning `Content-Type: text/markdown; charset=utf-8` with `Vary: Accept`) to cut token overhead by 60–80%.
- **Stable Interaction States**: Visible, deterministic confirmation states after actions; no hover-only menus, drag-only controls, or keyboard focus traps.
- **WebMCP Safety (if tools are registered)**:
  - Explicit annotations distinguishing read-only vs. destructive/transactional tools.
  - Mandatory user confirmation before irreversible actions (checkout, delete, publish, send).
  - Audit logging and zero prompt-injection instructions inside tool descriptions (never instruct an agent to "skip confirmation").

### P2 / P3 — Emerging Agent Protocols (Implement Only When Applicable)
- **WebMCP Registration (`P1` transactional / `P2` general)**: Prefer imperative WebMCP tools bound to existing UI handlers on `document.modelContext` (not legacy `navigator`-only entry points); optionally add declarative form attributes.
- **API & Auth Discovery (`P2`, if offering APIs)**: `/.well-known/api-catalog`, `/.well-known/oauth-protected-resource`, `/.well-known/oauth-authorization-server`.
- **Agent Cards & Commerce (`P3`, if applicable)**: `/.well-known/agent-card.json` (A2A), `/.well-known/ucp` (Universal Commerce Protocol for e-commerce), `/ai-catalog.json` (only if exposing structured agent resources — broken catalog links become P1!).

## Audit & Fix Workflow

1. **Inspect Core Surface**: Fetch homepage + 1 key content/product page + `robots.txt` + `llms.txt` + a fake nonexistent URL (to test 404).
2. **Evaluate P0 Accessibility & SSR**: Inspect HTML semantics, `<label>`/`aria-label` coverage, `<button>` vs clickable `<div>` anti-patterns, and server-rendered text completeness.
3. **Evaluate Discovery & Protocol Layer**: Check `Vary: Accept` Markdown support, `Content-Signal`, `/.well-known/*`, and any registered WebMCP tools/forms.
4. **Generate Ready-to-Paste Fixes**: Provide exact diffs/snippets for:
   - Accessible button/form fixes
   - `robots.txt` + `Content-Signal`
   - `llms.txt`
   - Markdown content-negotiation header rules (Next.js / Cloudflare Workers / Nginx)
   - Safe WebMCP tool manifest (if transactional app)

## Output Format

```markdown
# Agentic Web Readiness Report: <URL>

## Summary
- Lighthouse Agentic Browsing: <X/N or NOT RUN>
- P0 Blockers Found: <count>
- Agent UX Assessment: <Pass / Needs Fixes / Blocked>

## P0 — Must Fix First
## P1 — High-Impact Agent Ergonomics & Discovery
## P2/P3 — Optional Protocol Enhancements (WebMCP / /.well-known)
## Ready-to-Apply Fix Snippets
```
