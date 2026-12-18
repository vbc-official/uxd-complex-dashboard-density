---
name: uxd-complex-dashboard-density
description: >-
  Use when: Designing executive, operations, fintech, or observability dashboards packed with metrics, tables, and charts. Architects information-dense B2B analytics and operational dashboards using visual hierarchy, scannable KPI cards, progressive drill-down, and restrained chrome. Produces: Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar. | Kích hoạt khi cần: Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt - Kiến trúc bảng điều khiển phân tích và vận hành B2B giàu dữ liệu bằng phân cấp thị giác rõ nét, thẻ KPI dễ quét, cơ chế drill-down từng lớp và khung viền tối giản..
---

# Designing High-Density B2B Dashboards Without Visual Clutter (Thiết kế Dashboard B2B mật độ thông tin cao nhưng không rối mắt)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** UI/UX & Design Systems | **Repository:** `vbc-official/uxd-complex-dashboard-density`
> **VI Summary:** Kiến trúc bảng điều khiển phân tích và vận hành B2B giàu dữ liệu bằng phân cấp thị giác rõ nét, thẻ KPI dễ quét, cơ chế drill-down từng lớp và khung viền tối giản.

## 1. When to Use / Khi nào kích hoạt
- Designing executive, operations, fintech, or observability dashboards packed with metrics, tables, and charts.
- Cleaning up cluttered dashboards where every card shouts for attention with heavy borders, shadows, and rainbow colors.
- Improving scan speed and decision-making for power users who monitor data daily.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Follow the inverted pyramid of information: Summary KPIs at top, diagnostic trends/charts in the middle, granular tables at the bottom.
- Maximize the data-ink ratio: remove heavy card drop shadows, redundant gridlines, and decorative icons that compete with numbers.
- Use color purposefully for status exceptions and comparisons, keeping 80-90% of the canvas calm neutral surfaces.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **User Decisions & Cadence** | What decisions the user makes on this screen and how often (real-time ops vs. weekly review). |
| **KPI & Widget Inventory** | Metrics, charts, tables, and filters required on the dashboard. |
| **Comparison Context** | Baselines needed (vs. previous period, vs. target, vs. SLA threshold). |
| **Viewport & Export Needs** | Target screen sizes (1280px laptop to 1920px monitor) and whether drill-down/CSV export is required. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Top KPI Cap: 3-5 primary KPI cards per viewport row; max 3 data points per KPI card (Label, Primary Value, Delta/Context).
- Color Restraint: Max 1-2 accent hues for primary series + semantic red/amber/green reserved strictly for alerts and deltas.
- Chart Label Rule: Direct data labels or clean hover tooltips; never force users to twist their heads for 90-degree rotated axis labels.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Cramming 12+ equal-sized cards onto one screen with identical visual weight, creating cognitive overload.
- [!] Using pie or donut charts with 7+ categories instead of a sorted horizontal bar chart.
- [!] Omitting time-period context on KPI numbers, leaving users unsure whether a metric is daily, monthly, or all-time.

### Verification Checklist
- [ ] Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar.
- [ ] KPI card anatomy spec with tabular-nums, delta formatting, and empty/loading states.
- [ ] Chart selection and color-restraint guide ensuring high data-ink ratio.
- [ ] Drill-down interaction spec connecting summary widgets to filtered detail views.
