---
name: ecommerce-intl-seo
description: >
  Audit and optimize E-commerce SEO (product pages, category/collection grids,
  faceted navigation, Product/ProductGroup/Offer SSR schema, Google Shopping &
  marketplace visibility) and International/Multi-Language SEO (hreflang
  validation, reciprocal return tags, x-default, ISO codes, canonical alignment,
  and locale URL strategy). Use for online stores, catalogs, Shopify/WooCommerce,
  or multi-region/multi-language websites. Not for local brick-and-mortar GBP
  audits (use local-seo-gbp).
license: MIT
metadata:
  author: awesome-seo-geo-skills
  version: "1.0.0"
  category: specialty-seo
  upstream_sources: "AgriciDaniel/claude-seo, coreyhaines31/marketingskills"
---

# E-Commerce & International (Hreflang) SEO

Solve the two highest-leverage technical & catalog scaling challenges: turning product/category catalogs into revenue-driving organic assets and structuring multi-region/multi-language sites cleanly without duplicate-content traps.

## Part 1: E-Commerce SEO Audit & Playbook

### 1. Category & Collection Pages (Biggest Non-Brand Revenue Lever)
- Target commercial head/modifier terms on category pages (`/mens-trail-running-shoes/`), not on individual SKUs.
- Include concise, genuinely helpful buyer-guidance copy (above or below the grid) without pushing products below the fold.
- **Faceted Navigation & Crawl Budget Control**:
  - Index ONLY high-demand, distinct facet combinations (e.g., `brand + category`, `color/use-case + category`) via clean static URLs with unique H1/title/canonical.
  - Block or `noindex, follow` low-value multi-filter permutations (`?sort=price_asc&size=m&in_stock=1`) and keep them out of XML sitemaps.

### 2. Product Detail Pages (PDPs)
- **Unique descriptions**: Never copy manufacturer boilerplate verbatim; add real specs, sizing/fit notes, use cases, compatibility tables, and honest pros/cons (critical for both SEO and AI shopping assistants like Rufus/ChatGPT Shopping).
- **Variant handling**: Decide whether color/size variants share one canonical URL (`ProductGroup` + `hasVariant`) or merit separate indexable URLs (only when search demand exists per variant).
- **Out-of-stock & discontinued SKUs**:
  - Temporarily OOS → Keep `200 OK`, update `Offer.availability` to `OutOfStock`, offer restock alert & in-stock alternatives.
  - Permanently discontinued with a clear successor → `301` redirect to the successor or parent category.
  - Permanently discontinued with zero backlinks/traffic/successor → Return `410 Gone` so crawl budget recovers.
- **Server-Rendered Product Schema (Critical)**: Always render `Product` / `ProductGroup`, `Offer` (`price`, `priceCurrency`, `availability`, `shippingDetails`, `hasMerchantReturnPolicy`), `AggregateRating`, and `Certification` (or `hasAdultConsideration` if applicable) in **initial SSR HTML** — never rely solely on client-side JS injection for fast-changing price/stock data.
- **Merchant & Marketplace Alignment**: Keep Google Merchant Center feed prices/stock/GTINs 100% synchronized with on-page HTML and JSON-LD to avoid disapprovals and boost Google Shopping + AI shopping surfaces.

---

## Part 2: International & Hreflang SEO Audit & Generator

### 1. URL Structure Strategy
| Pattern | Example | Trade-Off |
|---|---|---|
| **Subdirectories (Recommended for most)** | `example.com/vi/`, `example.com/en-us/` | Consolidates domain authority; easiest to operate |
| **ccTLDs** | `example.vn`, `example.de` | Strongest local geo-signal, highest cost & split authority |
| **Subdomains** | `vi.example.com` | Separates infra easily, requires extra authority building |
| **Query Parameters (`?lang=vi`)** | Avoid | Poor geo-targeting & crawl hygiene |

*Never auto-redirect users or Googlebot solely based on IP address (Googlebot crawls mostly from the US and will never see non-US locales if forced by IP). Show a non-intrusive locale suggestion banner instead.*

### 2. Strict 8-Point Hreflang Validation Checklist
1. **Self-Referencing Tag**: Every localized page MUST include an `hreflang` entry pointing to itself.
2. **Bidirectional Return Tags**: If Page A references Page B, Page B MUST reference Page A (missing return tags invalidate the pair).
3. **`x-default` Fallback**: Include `hreflang="x-default"` pointing to the global/default selector or primary English fallback URL.
4. **Valid ISO Codes**: Language = ISO 639-1 (`en`, `vi`, `ja`, `zh`); Optional Region = ISO 3166-1 Alpha-2 (`en-US`, `en-GB`, `zh-Hans`, `pt-BR`). Never use invalid codes like `en-UK` (must be `en-GB`) or region-only (`us`).
5. **Canonical Alignment**: Every URL listed in `hreflang` MUST be a `200 OK` self-canonicalized URL — NEVER combine `hreflang` with a cross-locale canonical pointing to another language!
6. **Absolute HTTPS URLs**: Consistent protocol, host, and trailing slashes across every alternate tag.
7. **Implementation Method**:
   - Small sites (`< 500` URLs, `<= 3` locales): HTML `<link rel="alternate" hreflang="..." href="...">` in `<head>`.
   - Large / e-commerce sites (`> 500` URLs or `4+` locales): **XML Sitemap `xhtml:link` implementation** (keeps HTML fast and prevents template drift).
   - Non-HTML files (PDFs): HTTP `Link:` headers.
8. **True Localization**: Translate navigation, currency, units, legal copy, metadata, and structured data — do not leave half-translated templates or machine-translated gibberish.

## Output Format

```markdown
# E-Commerce / International SEO Audit: <Domain>

## Priority Issues (P0 Crawl/Index/Hreflang Breaks → P1 Schema/Facet Fixes → P2 Catalog Growth)
## Facet & Indexation Policy Table (Index vs. Noindex vs. Disallow)
## Hreflang Validation Matrix (Self-Ref / Return Tags / Codes / Canonical Parity)
## Ready-to-Use Templates (SSR Product JSON-LD / XML Sitemap Hreflang Snippet)
```
