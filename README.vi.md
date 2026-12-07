# Awesome SEO & GEO Skills (Kho Skill SEO & GEO Thời AI)

> **Ngôn ngữ:** [English](README.md) | **Tiếng Việt**

Kho skill **đồng bộ, tinh gọn và tương thích đa nền tảng AI Agent** phục vụ **SEO, GEO/AEO (Tối ưu tìm kiếm AI), Agentic Web, Content & E-E-A-T, Humanizer, Local/E-commerce SEO, Nghiên cứu Social VoC & Phân tích dữ liệu thực GSC/GA4/MCP** — được tổng hợp tinh hoa từ **11 repository mã nguồn mở hàng đầu** (~350+ skill gốc chắt lọc còn **22 Super-Skills không trùng lặp** + công cụ đồng bộ upstream).

Tuân thủ chuẩn mở **[Agent Skills (`agentskills.io`)](https://agentskills.io)** nên chỉ cần cài 1 lần là dùng được ngay cho:

- **Claude Code** (`.claude/skills/` & `.claude-plugin/`)
- **OpenAI Codex** (`.agents/skills/` & `~/.codex/skills/`)
- **Gemini CLI** (`.gemini/skills/` & `~/.gemini/skills/`)
- **Cursor** (`.cursor/skills/`)
- **Antigravity** (`.agent/skills/` & `~/.gemini/antigravity/skills/`)
- **Windsurf / OpenCode / mọi AI agent hỗ trợ `npx skills`**

---

## Tại sao nên dùng kiến trúc Hybrid này thay vì cài rời 11 repo?

Nếu cài trực tiếp cả 11 repo rời rạc, agent của bạn sẽ bị nhồi **hơn 350 skill chồng chéo** (ví dụ 5 bản `seo-audit` đụng trigger nhau, lẫn thêm hàng chục skill Paid Ads, Finance, Recruiting không liên quan), làm nặng context window và giảm độ chính xác khi chọn skill.

`awesome-seo-geo-skills` giải quyết triệt để bằng mô hình **Hybrid**:
1. **22 Super-Skills chuẩn hóa (`skills/`)**: Chắt lọc các framework mạnh nhất và cập nhật chuẩn 2026 từ cả 11 repo (CORE-EEAT, CITE, Princeton GEO, Lighthouse Agentic Browsing & WebMCP, 3-Tier AI Crawlers, `llms.txt`, bảng Schema cập nhật 2026, 12 Playbook Programmatic SEO, Humanizer xóa văn phong AI, SXO, SEO Drift Monitor, Local GBP & Service Area Pages, Social Comment Mining, đo AI Referral thực từ GA4).
2. **Registry & Công cụ đồng bộ Upstream (`registry/sources.json` + `scripts/sync-upstream.mjs`)**: Ghim commit của cả 11 repo gốc, lập chỉ mục 121 skill SEO/GEO gốc, kiểm tra cập nhật mới chỉ bằng 1 lệnh và cho phép kéo bất kỳ `SKILL.md` gốc nào về khi cần.
3. **Chống bịa số liệu (Honest Measurement Gates)**: Mọi skill đều có ràng buộc bắt buộc AI không bao giờ tự bịa traffic, DR/DA, volume hay điểm Lighthouse nếu chưa có dữ liệu đo thực tế.

---

## Cài đặt nhanh (Chỉ 1 lệnh)

### Cách 1: Dùng `npx skills` (Chuẩn chung cho 40+ AI Agent)

```bash
# Cài toàn bộ 22 super-skills
npx skills add mduongvandinh/awesome-seo-geo-skills

# Hoặc chỉ cài lẻ vài skill cần dùng
npx skills add mduongvandinh/awesome-seo-geo-skills --skill geo-audit --skill humanizer-ai-cleanup
```

### Cách 2: Dùng trình cài đặt đa-agent tích hợp sẵn (Không cần cài thêm package)

Hỗ trợ cài theo **Profile** hoặc chọn đích danh **Claude Code, Codex, Gemini CLI, Cursor, Antigravity** (cài toàn máy `--global` hoặc chỉ cho 1 dự án `--cwd`):

```bash
git clone https://github.com/mduongvandinh/awesome-seo-geo-skills.git
cd awesome-seo-geo-skills

# Cài toàn bộ 22 skill (global) cho TẤT CẢ AI agent trên máy
node scripts/install.mjs --agent all --global

# Chỉ cài bộ GEO / AI Search cho Claude Code + Codex + Gemini CLI vào thư mục dự án web của bạn
node scripts/install.mjs --agent claude,codex,gemini --profile geo-ai --cwd /duong-dan/toi/du-an-web

# Cài lẻ vài skill cho Antigravity
node scripts/install.mjs --agent antigravity --skills seo-geo-orchestrator,geo-audit,seo-geo-content-writer,humanizer-ai-cleanup --global

# Xem trước đường dẫn cài đặt mà chưa ghi file
node scripts/install.mjs --agent all --profile seo-core --dry-run
```

**Windows PowerShell (1 lệnh):**
```powershell
irm https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.ps1 | iex
```

**macOS / Linux (1 lệnh):**
```bash
curl -fsSL https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.sh | bash -s -- --agent all --global
```

### Cách 3: Cài dạng Plugin cho Claude Code

```bash
/plugin marketplace add mduongvandinh/awesome-seo-geo-skills
/plugin install awesome-seo-geo-skills@awesome-seo-geo-skills
```

---

## Các gói cài đặt sẵn (Profiles)

| Profile | Số skill | Phù hợp cho |
|---|---|---|
| `all` | 22 | Trọn bộ SEO + GEO/AEO + Agentic Web + Content + Local/Ecom + Research |
| `geo-ai` | 8 | Tối ưu hiển thị & trích dẫn trên ChatGPT, Perplexity, Gemini, Google AI Overviews, `llms.txt`, WebMCP |
| `seo-core` | 8 | Technical SEO, Schema 2026, Topic Clusters, Programmatic SEO, Drift Monitor & Backlinks |
| `content-humanizer` | 6 | Viết bài SEO+GEO, chấm điểm CORE-EEAT 90+, Humanizer xóa văn phong AI & SXO |
| `local-ecom` | 5 | Local SEO, Google Business Profile, Service Area Pages, E-commerce & Hreflang đa ngôn ngữ |
| `research-intel` | 5 | Nghiên cứu từ khóa/đối thủ, đào comment Social VoC & đọc số liệu thật từ GSC/GA4/MCP |

---

## Danh mục 22 Super-Skills

### 0. Điều phối tổng (Master Orchestrator)
- **`seo-geo-orchestrator`**: Skill điều phối trung tâm — nhận yêu cầu rộng (*"audit SEO & GEO toàn site"*, *"tụt traffic do đâu"*), tự chọn đúng 1–4 skill chuyên sâu và tổng hợp báo cáo P0/P1/P2.

### 1. GEO / AEO / AI Search & Agentic Web
- **`geo-audit`**: Audit tổng thể GEO/AEO (Share of Model trên câu trả lời thực, phát hiện AI nói sai thông tin thương hiệu, Princeton GEO, phân tích vì sao đối thủ được trích dẫn).
- **`geo-citability`**: Chấm điểm khả năng trích dẫn từng đoạn văn (0–100), áp dụng nghiên cứu Princeton GEO (+30–40% visibility), phủ Query Fan-Out và viết lại đoạn văn mẫu trước/sau.
- **`geo-crawlers-llms`**: Phân loại 3 tầng bot AI (`OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, `Google-Extended`...), mẫu `robots.txt` + `Content-Signal` (cho phép AI Search nhưng vẫn chặn Training nếu muốn), tạo & kiểm tra `llms.txt` / `llms-full.txt`.
- **`geo-platform-optimizer`**: Chiến lược tối ưu riêng cho từng nền tảng: Google AI Overviews/AI Mode, ChatGPT Search, Perplexity AI, Google Gemini và Bing Copilot.
- **`geo-brand-authority`**: Chấm điểm uy tín thương hiệu ngoài site cho AI (YouTube, Reddit, Wikipedia/Wikidata, LinkedIn, Reviews) kết hợp khung thẩm định tên miền **CITE**.
- **`agentic-web-readiness`**: Chuẩn bị website cho AI browsing agents (Lighthouse Agentic Browsing `X/N`, Accessibility Tree, trả về Markdown qua `Accept: text/markdown`, `/.well-known`, `ai-catalog.json` và **WebMCP** an toàn).

### 2. Technical SEO, Kiến trúc & Schema
- **`seo-technical-audit`**: Audit Technical SEO 9 hạng mục (Crawlability, Indexability, CWV gồm LCP/INP/CLS, SSR/JS rendering, Redirects, Sitemap, IndexNow & checklist Migration).
- **`schema-structured-data`**: Tạo & kiểm tra JSON-LD chuẩn 2026 (cập nhật các schema đã ngừng hỗ trợ rich result như `FAQPage` từ 5/2026 & `HowTo`, xử lý đúng `@graph`, bắt buộc SSR cho `Product`/`Offer`).
- **`site-architecture-clusters`**: Gom cụm từ khóa theo độ trùng SERP (SERP overlap), thiết kế kiến trúc Hub-and-Spoke, ma trận Internal Link và xử lý ăn thịt từ khóa.
- **`programmatic-seo`**: 12 Playbook làm Programmatic SEO quy mô lớn kèm bộ lọc chống doorway/thin-content (`>= 35–40%` dữ liệu độc nhất mỗi trang) và quy trình mở index theo đợt pilot.
- **`seo-drift-monitor`**: "Git cho SEO" — chụp baseline các yếu tố SEO/GEO quan trọng trước khi deploy, so sánh diff theo mức độ nghiêm trọng P0–P2 và điều tra nguyên nhân tụt traffic.

### 3. Content, E-E-A-T, Humanizer & SXO
- **`seo-geo-content-writer`**: Quy trình viết bài 2 đường ray: phân tích SERP + AI Surface → dàn ý → viết tự nhiên như chuyên gia → tối ưu đồng thời On-page SEO cổ điển và khối trích dẫn GEO + Schema.
- **`content-quality-eeat`**: Kiểm định chất lượng bài viết theo bài test *Who / How / Why* của Google, khung **CORE-EEAT** 8 tiêu chí có cổng chặn (Veto) và hội đồng chuyên gia chấm điểm lặp đến khi đạt `>= 90/100`.
- **`humanizer-ai-cleanup`**: Loại bỏ dấu vết văn phong AI (*"không chỉ X, mà còn Y"*, câu kết kịch tính 1 dòng, liệt kê bộ ba máy móc, lạm dụng gạch ngang `—`, từ vựng AI sáo rỗng, ký tự Unicode ẩn) kết hợp 7 lượt tinh gọn câu chữ.
- **`sxo-intent-optimizer`**: Tối ưu trải nghiệm tìm kiếm (SXO) — phân tích ngược SERP để phát hiện lệch định dạng trang (Page-Type Mismatch), kiểm tra màn hình đầu tiên và đề xuất wireframe đúng intent.

### 4. SEO Chuyên biệt (Local, E-commerce, Quốc tế & Backlinks)
- **`local-seo-gbp`**: Kế hoạch Local SEO 90 ngày, audit Google Business Profile đối chiếu top 3 Map Pack, xây dựng Service Area Pages có bằng chứng thật (không spam doorway) và lịch đăng bài GBP 4 tuần.
- **`ecommerce-intl-seo`**: SEO cho sàn/shop online (trang danh mục, bộ lọc facet, xử lý hết hàng OOS, SSR Product Schema) và bộ kiểm định 8 điểm **Hreflang** cho website đa ngôn ngữ / đa quốc gia.
- **`backlinks-link-building`**: Audit hồ sơ backlink (chống bịa điểm khi thiếu dữ liệu), kiểm soát anchor/toxic/disavow và vòng lặp xây dựng liên kết + nhắc tên thương hiệu an toàn cho cả SEO lẫn AI.

### 5. Nghiên cứu Từ khóa, Đối thủ, Social VoC & Dữ liệu thực (MCP)
- **`keyword-competitor-intel`**: Nghiên cứu từ khóa theo ma trận `Impact × Confidence` & phễu mua hàng, mổ xẻ đối thủ SWOT, chiến lược trang so sánh/Alternative và tạo Content Attack Brief.
- **`social-audience-intel`**: Khai thác ngôn ngữ thật của khách hàng từ Reddit, YouTube, TikTok, X, LinkedIn (Comment Mining, Social Listening, Trend Discovery, Transcript Intelligence) để nuôi ý tưởng SEO/GEO.
- **`seo-live-data-mcp`**: Làm việc với dữ liệu thật qua GSC, GA4 và các MCP server (đo traffic thực từ ChatGPT/Perplexity/Claude/Gemini trong GA4, bắt từ khóa vị trí 4–20, phát hiện CTR bất thường và bài viết suy giảm).

---

## Kiểm tra & Đồng bộ từ 11 Repo gốc

```bash
# Kiểm tra xem 11 repo gốc có commit mới hơn bản đã ghim không
npm run sync:status

# Xem danh sách 121 skill gốc đã chọn lọc (có thể lọc theo từ khóa hoặc repo)
npm run sync:list
node scripts/sync-upstream.mjs list --query geo
node scripts/sync-upstream.mjs list --repo claude-seo

# Tải 1 file SKILL.md gốc bất kỳ về thư mục upstream-cache/ khi cần tham khảo sâu
node scripts/sync-upstream.mjs pull claude-seo skills/seo-agentic/SKILL.md
```

---

## Nguồn tổng hợp & Ghi công (11 Repositories)

Xem bảng ghi công và bản quyền đầy đủ tại [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) và [`NOTICE`](NOTICE):
1. `AgriciDaniel/claude-seo` *(MIT)*
2. `zubair-trabzada/geo-seo-claude` *(MIT)*
3. `Auriti-Labs/geo-optimizer-skill` *(MIT)*
4. `aaron-he-zhu/aaron-marketing-skills` *(Apache-2.0)*
5. `coreyhaines31/marketingskills` *(MIT)*
6. `blader/humanizer` *(MIT)*
7. `boringmarketer/boring-marketing-skills` *(MIT)*
8. `Ryze-AI-Adgent/open-seo-mcp-claude-skills` *(MIT)*
9. `ericosiu/ai-marketing-skills` *(MIT)*
10. `ScrapeCreators/social-media-research-skills` *(MIT)*
11. `zubair-trabzada/ai-marketing-claude` *(MIT)*

---

## Kiểm thử repo

```bash
npm run validate
```

Mọi script đều viết bằng Node.js thuần (>= 18), không phụ thuộc thư viện ngoài.
