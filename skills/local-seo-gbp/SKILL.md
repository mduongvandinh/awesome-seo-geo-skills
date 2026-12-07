---
name: local-seo-gbp
description: >
  Build a 90-day Local SEO plan, audit Google Business Profile (GBP) against
  the top 3 map-pack competitors, design authentic non-doorway Service Area
  Pages (town/city pages backed by real operational proof), and optimize local
  reviews, citations, and LocalBusiness schema. Use for local service businesses,
  clinics, restaurants, agencies, and multi-location brands. Not for national
  SaaS programmatic SEO (use programmatic-seo).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: specialty-seo
  upstream_sources: "boringmarketer/boring-marketing-skills, AgriciDaniel/claude-seo"
---

# Local SEO, Google Business Profile & Service Area Pages

Drive measurable local calls, map-pack visibility, and local AI search recommendations by pairing operational proof with disciplined Google Business Profile and town-page execution.

## Core Operational-Truth Principle

Never fabricate local presence or spin 50 identical city doorway pages. Local SEO and local AI answers (Google Maps, Gemini, ChatGPT local search) increasingly reward **verifiable operational proof**: real jobs completed in that area, accurate NAP consistency, genuine recent reviews mentioning specific services/cities, and real job photos.

## Module 1: Google Business Profile (GBP) Top-3 Competitive Audit

Compare the business's GBP field-by-field against the **top 3 Map Pack competitors** for `[Primary Service] + [Primary City]`:
1. **Primary & Secondary Categories**: Exact primary category match is the #1 GBP ranking lever; add only legitimately offered secondary categories.
2. **Suspension & Call-Loss Risks (Check First)**: Keyword-stuffed business name (suspension risk), mismatched address/service-area setup, broken website/booking link, wrong hours, unanswered Q&A, or unverified edits.
3. **Services & Products Catalog**: Structured service entries with transparent descriptions and price ranges where applicable.
4. **Review Velocity, Recency & Keywords**: Compare review count, rating, recency (reviews in last 90 days matter heavily), owner response rate, and whether real customers mention services & neighborhoods.
5. **Visual & Activity Proof**: Real team/job/before-after photos (not stock photos), weekly Google Posts tied to real recent work, updated attributes.
6. **4-Week GBP Post Calendar**: Draft 4 concrete weekly Google Posts based on real jobs, seasonal offers, or customer FAQs.

## Module 2: Authentic Service Area Pages (Anti-Doorway Rules)

### Step 1: Qualify Every Town Before Writing a Page
A town deserves its own dedicated indexable URL (`/services/<service>-<town>/` or `/locations/<town>/`) ONLY if you can supply **real town-specific proof**:
- Real jobs/projects completed there (with photos, neighborhood names, or case notes)
- Local constraints (local permits, climate/building codes, response time, landmarks, parking/dispatch details)
- Local customer reviews or testimonials from that town
- **Disqualified Towns**: Towns where you serve customers but have zero town-specific proof yet → fold into ONE clean, honest `/areas-we-serve/` hub page until real proof exists.

### Step 2: Required Page Anatomy
- Clear local H1 & Title (`[Service] in [Town, State] — [Brand]`)
- Above-the-fold proof: service availability, realistic response window, direct call/booking CTA, trust badges/reviews
- Real local project examples, pricing/scope clarity, local FAQs, embedded map/service radius
- Valid `LocalBusiness` (or specific subtype like `Plumber`, `Dentist`, `HVACBusiness`, `RoofingContractor`) JSON-LD with `areaServed`, `telephone`, `openingHoursSpecification`, and `sameAs`

### Step 3: Duplicate-Set Gate (Before Publishing)
Check across the entire town-page set:
- No boilerplate copy-paste with only city tokens swapped (`< 40%` shared prose between sibling town pages).
- Every town page linked cleanly from the Locations hub and relevant Service pages.

## Module 3: 90-Day Local SEO Plan

Build a concrete, sequenced 90-day calendar rather than an overwhelming wishlist:
- **Weeks 1–2 (Fix-First & Foundation)**: Resolve GBP suspension/category gaps, fix core NAP citations (Apple Business Connect, Bing Places, Yelp, Facebook, top vertical directories), fix site mobile speed & click-to-call CTAs, deploy `LocalBusiness` schema.
- **Weeks 3–6 (Core Service Pages + Review System)**: Upgrade primary service money pages + install a compliant, repeatable post-job review request workflow (SMS/email link — zero review gating or incentives that violate Google policy).
- **Weeks 7–12 (Qualified Service Area Pages + Local Authority)**: Ship qualified town pages in batches, publish weekly GBP posts + real job photos, earn local sponsorships/chamber/partner mentions (which also feed local AI search!).

## Output Format

```markdown
# Local SEO & GBP Action Plan: <Business Name — Primary City>

## The One Fix-First Move (Highest Immediate Call Impact)
## GBP Competitive Gap Matrix (Target vs. Top 3 Map Pack)
## Qualified Service Area Page List (Dedicated URL vs. Fold into Areas-We-Serve)
## 90-Day Week-by-Week Execution Calendar
## 4-Week GBP Post Drafts (Ready to Publish)
## Measurement KPIs (GBP Calls, Direction Requests, Local Pack Grid, Local AI Mentions)
```
