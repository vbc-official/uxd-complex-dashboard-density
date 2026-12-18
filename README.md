# Designing High-Density B2B Dashboards Without Visual Clutter (Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt)

> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-complex-dashboard-density` | **License:** MIT

- **EN:** Architects information-dense B2B analytics and operational dashboards using visual hierarchy, scannable KPI cards, progressive drill-down, and restrained chrome.
- **VI:** **Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt** - Kiến trúc bảng điều khiển phân tích và vận hành B2B giàu dữ liệu bằng phân cấp thị giác rõ nét, thẻ KPI dễ quét, cơ chế drill-down từng lớp và khung viền tối giản.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Designing High-Density B2B Dashboards Without Visual Clutter** (**Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Designing executive, operations, fintech, or observability dashboards packed with metrics, tables, and charts.
- Cleaning up cluttered dashboards where every card shouts for attention with heavy borders, shadows, and rainbow colors.
- Improving scan speed and decision-making for power users who monitor data daily.

**Sample Prompts (EN / VI):**
- *"Use `uxd-complex-dashboard-density` to execute Designing High-Density B2B Dashboards Without Visual Clutter for my current project."*
- *"Áp dụng skill `uxd-complex-dashboard-density` (Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Designing High-Density B2B Dashboards Without Visual Clutter."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Follow the inverted pyramid of information: Summary KPIs at top, diagnostic trends/charts in the middle, granular tables at the bottom.
- Maximize the data-ink ratio: remove heavy card drop shadows, redundant gridlines, and decorative icons that compete with numbers.
- Use color purposefully for status exceptions and comparisons, keeping 80-90% of the canvas calm neutral surfaces.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **User Decisions & Cadence** | What decisions the user makes on this screen and how often (real-time ops vs. weekly review). |
| **KPI & Widget Inventory** | Metrics, charts, tables, and filters required on the dashboard. |
| **Comparison Context** | Baselines needed (vs. previous period, vs. target, vs. SLA threshold). |
| **Viewport & Export Needs** | Target screen sizes (1280px laptop to 1920px monitor) and whether drill-down/CSV export is required. |

**Sample JSON Payload (`input.json`):**
```json
{
  "User Decisions & Cadence": "<What decisions the user makes on this screen and>",
  "KPI & Widget Inventory": "<Metrics, charts, tables, and filters required on>",
  "Comparison Context": "<Baselines needed (vs. previous period, vs. targe>",
  "Viewport & Export Needs": "<Target screen sizes (1280px laptop to 1920px mon>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Prioritize Metrics by Decision Value
  - Limit top-row hero KPIs to 3-5 primary metrics; demote secondary stats to expandable drawers or detail tabs.
  - Pair every KPI number with context (delta %, trend direction, or target status) so numbers are interpretable at a glance.

### Step 2: Structure the Layout Grid & Scannable Zones
  - Place global controls (date range, environment, search) in a single sticky top filter bar rather than repeating filters inside every widget.
  - Arrange widgets along a 12-column grid following F-pattern / Z-pattern reading order from highest-level summary to detailed breakdown.

### Step 3: Refine Typography, Alignment, and Data-Ink Ratio
  - Apply tabular-nums to all KPIs and table columns; right-align numbers and left-align text labels.
  - Replace heavy 2px borders and dark shadows with subtle 1px hairline borders or soft surface-tint shifts.

### Step 4: Choose Appropriate Visualizations & Exception Highlighting
  - Match chart type to question (line for trends, bar for comparisons, compact sparklines inside KPI cards; avoid 3D charts or multi-slice pie charts).
  - Highlight anomalies and SLA breaches in semantic warning/danger colors while keeping healthy baseline series muted.

### Step 5: Design Drill-Down & Responsive Density
  - Enable click-through from summary charts/KPIs to pre-filtered detail tables or slide-over drawers.
  - Define how multi-column widget rows stack cleanly on smaller laptops without truncating axis labels.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Top KPI Cap: 3-5 primary KPI cards per viewport row; max 3 data points per KPI card (Label, Primary Value, Delta/Context).
- Color Restraint: Max 1-2 accent hues for primary series + semantic red/amber/green reserved strictly for alerts and deltas.
- Chart Label Rule: Direct data labels or clean hover tooltips; never force users to twist their heads for 90-degree rotated axis labels.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Cramming 12+ equal-sized cards onto one screen with identical visual weight, creating cognitive overload.
- [!] Using pie or donut charts with 7+ categories instead of a sorted horizontal bar chart.
- [!] Omitting time-period context on KPI numbers, leaving users unsure whether a metric is daily, monthly, or all-time.

### Verification Checklist
- [ ] Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar.
- [ ] KPI card anatomy spec with tabular-nums, delta formatting, and empty/loading states.
- [ ] Chart selection and color-restraint guide ensuring high data-ink ratio.
- [ ] Drill-down interaction spec connecting summary widgets to filtered detail views.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/uxd-complex-dashboard-density.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\uxd-complex-dashboard-density` (Windows) or `~/.gemini/config/plugins/uxd-complex-dashboard-density` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/uxd-complex-dashboard-density/` into `.agents/skills/uxd-complex-dashboard-density` or `.claude/skills/uxd-complex-dashboard-density`.

### Repository Layout / Cấu trúc tệp
```text
uxd-complex-dashboard-density/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/uxd-complex-dashboard-density/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
