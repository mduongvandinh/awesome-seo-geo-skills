---
name: schema-structured-data
description: >
  Detect, validate, and generate 2026-current Schema.org JSON-LD structured data
  and meta/social tags (Open Graph, Twitter Cards) for Google Search rich results
  and AI knowledge graphs. Enforces current Google schema deprecation status
  (FAQPage rich results retired May 2026, HowTo/CourseInfo/ClaimReview retired),
  @graph context inheritance, and SSR rules for Product/Offer markup. Use when
  auditing, fixing, or writing JSON-LD or meta tags. Not for full site audits.
license: MIT AND Apache-2.0
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: technical-seo
  upstream_sources: "AgriciDaniel/claude-seo, coreyhaines31/marketingskills, aaron-he-zhu/aaron-marketing-skills, zubair-trabzada/geo-seo-claude"
---

# Schema.org JSON-LD & SERP Markup Builder

Detect, validate, and generate accurate, up-to-date JSON-LD structured data and SERP metadata that satisfy Google's current rich-result rules and build clean entity graphs for AI engines.

## Schema Type Status (Current 2026 Reference)

### ACTIVE — Recommend Freely
- **Core Entities**: `Organization`, `LocalBusiness`, `Person`, `WebSite`, `WebPage`, `ProfilePage`, `ContactPage`, `BreadcrumbList`
- **Content & Editorial**: `Article`, `BlogPosting`, `NewsArticle`, `DiscussionForumPosting`, `QAPage` (expanded comment-thread support), `VideoObject`, `ImageObject`, `BroadcastEvent`, `Clip`, `SeekToAction`
- **Commerce & Offerings**: `Product` (including `Certification` markup and `hasAdultConsideration` where legally required; `Product.category` accepts `Text`, `CategoryCode`, or mixed arrays), `ProductGroup`, `Offer`, `Service`, `Review`, `AggregateRating`
- **Apps, Code, Events & Jobs**: `SoftwareApplication`, `WebApplication`, `SoftwareSourceCode`, `Event`, `JobPosting`, `Course`

### NO GOOGLE RICH RESULTS — Keep Only If Useful for Entities/GEO
- **`FAQPage`**: Google retired FAQ rich results for **all** sites (May 2026). Do NOT promise Google SERP rich results for `FAQPage`; flag existing `FAQPage` as `Info` (not an error) since it can still clarify Q&A structure for AI parsers. For real user-submitted Q&A threads, use `QAPage`.
- **`Dataset`**: Supported for Google Dataset Search (no standard Web Search rich result — never advise removing valid `Dataset` markup).
- **`Book Actions`**: Still supported (do NOT flag as deprecated).

### DEPRECATED — Never Recommend for SERP Rich Results
- `HowTo` (rich results removed Sept 2023)
- `SpecialAnnouncement` (deprecated July 2025)
- `CourseInfo`, `EstimatedSalary`, `LearningVideo`, `VehicleListing` (retired June 2025)
- `ClaimReview` (retired from Search rich results June 2025; only fact-checking publishers using Fact Check Explorer should retain it)
- `Practice Problem` (removed Jan 2026)

## Critical Validation Rules

1. **JSON-LD First**: Always prefer `<script type="application/ld+json">` over Microdata/RDFa.
2. **`@graph` Context Inheritance**: A `@graph` container is NOT an entity — it needs no `@type`, and its top-level `"@context": "https://schema.org"` is inherited by all child nodes. Never falsely flag `@graph` child nodes for missing `@context` or the container for missing `@type`.
3. **Entity Linking via `@id`**: Connect `WebSite`, `Organization`, `WebPage`, `Article`, `Person` (author), and `Product` using stable `@id` URIs (e.g., `https://example.com/#organization`) and complete `sameAs` arrays (Wikipedia, Wikidata, LinkedIn, GitHub, YouTube).
4. **Visible-Content Parity**: Never mark up facts, reviews, prices, or FAQs that are hidden from visible page text (violates Google spam policies).
5. **Server-Render Time-Sensitive Schema**: Always output `Product` and `Offer` JSON-LD in initial server-rendered HTML (client-side JS injection degrades Shopping crawl reliability for price/stock changes).
6. **Zero Placeholders**: Every URL must be absolute HTTPS; every date ISO 8601 (`YYYY-MM-DD` or full timestamp with timezone); no `"TODO"` or fake ratings.

## Connected `@graph` Template (Article + Organization + Author + Breadcrumb)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Brand",
      "url": "https://example.com/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://example.com/logo.png"
      },
      "sameAs": [
        "https://www.wikidata.org/wiki/Q000000",
        "https://www.linkedin.com/company/example",
        "https://www.youtube.com/@example"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://example.com/authors/jane-doe/#person",
      "name": "Jane Doe",
      "url": "https://example.com/authors/jane-doe/",
      "jobTitle": "Principal SEO Engineer",
      "worksFor": { "@id": "https://example.com/#organization" },
      "sameAs": ["https://www.linkedin.com/in/janedoe"]
    },
    {
      "@type": "Article",
      "@id": "https://example.com/guides/example/#article",
      "headline": "Exact Page Headline",
      "datePublished": "2026-03-10T09:00:00Z",
      "dateModified": "2026-10-15T14:00:00Z",
      "author": { "@id": "https://example.com/authors/jane-doe/#person" },
      "publisher": { "@id": "https://example.com/#organization" },
      "mainEntityOfPage": "https://example.com/guides/example/"
    }
  ]
}
```

## Meta & Social Tag Mode (`<head>` Quick Checklist)

When the user also asks for SERP metadata:
- **Title tag**: 50–60 characters (~580px), primary keyword naturally near front, distinct value proposition, unique per URL.
- **Meta description**: 140–155 characters, concrete benefit + entity clarity (no keyword stuffing).
- **Canonical**: `<link rel="canonical" href="https://...">` (exact self-reference).
- **Open Graph & Twitter**: `og:title`, `og:description`, `og:type`, `og:url`, `og:image` (1200×630), `twitter:card` (`summary_large_image`).

## Output Format

1. **Detected Schema Inventory** (type, validity, `@id` linkage, deprecated/info flags).
2. **Validation Errors & Warnings** (exact property paths + why they fail).
3. **Production-Ready JSON-LD** (valid JSON, zero placeholders, ready to drop into `<head>`).
4. **Verification Steps**: Remind user to verify with Google Rich Results Test and Schema.org Validator.
