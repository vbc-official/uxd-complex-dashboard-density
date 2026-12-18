#!/usr/bin/env python3
"""Python runner and input validator for uxd-complex-dashboard-density."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "287",
  "slug": "uxd-complex-dashboard-density",
  "title": "Designing High-Density B2B Dashboards Without Visual Clutter",
  "description": "Architects information-dense B2B analytics and operational dashboards using visual hierarchy, scannable KPI cards, progressive drill-down, and restrained chrome.",
  "category": "UI/UX & Design Systems",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "User Decisions & Cadence",
      "detail": "What decisions the user makes on this screen and how often (real-time ops vs. weekly review)."
    },
    {
      "field": "KPI & Widget Inventory",
      "detail": "Metrics, charts, tables, and filters required on the dashboard."
    },
    {
      "field": "Comparison Context",
      "detail": "Baselines needed (vs. previous period, vs. target, vs. SLA threshold)."
    },
    {
      "field": "Viewport & Export Needs",
      "detail": "Target screen sizes (1280px laptop to 1920px monitor) and whether drill-down/CSV export is required."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Prioritize Metrics by Decision Value",
      "actions": [
        "Limit top-row hero KPIs to 3-5 primary metrics; demote secondary stats to expandable drawers or detail tabs.",
        "Pair every KPI number with context (delta %, trend direction, or target status) so numbers are interpretable at a glance."
      ]
    },
    {
      "stepTitle": "Structure the Layout Grid & Scannable Zones",
      "actions": [
        "Place global controls (date range, environment, search) in a single sticky top filter bar rather than repeating filters inside every widget.",
        "Arrange widgets along a 12-column grid following F-pattern / Z-pattern reading order from highest-level summary to detailed breakdown."
      ]
    },
    {
      "stepTitle": "Refine Typography, Alignment, and Data-Ink Ratio",
      "actions": [
        "Apply tabular-nums to all KPIs and table columns; right-align numbers and left-align text labels.",
        "Replace heavy 2px borders and dark shadows with subtle 1px hairline borders or soft surface-tint shifts."
      ]
    },
    {
      "stepTitle": "Choose Appropriate Visualizations & Exception Highlighting",
      "actions": [
        "Match chart type to question (line for trends, bar for comparisons, compact sparklines inside KPI cards; avoid 3D charts or multi-slice pie charts).",
        "Highlight anomalies and SLA breaches in semantic warning/danger colors while keeping healthy baseline series muted."
      ]
    },
    {
      "stepTitle": "Design Drill-Down & Responsive Density",
      "actions": [
        "Enable click-through from summary charts/KPIs to pre-filtered detail tables or slide-over drawers.",
        "Define how multi-column widget rows stack cleanly on smaller laptops without truncating axis labels."
      ]
    }
  ],
  "rules": [
    "Top KPI Cap: 3-5 primary KPI cards per viewport row; max 3 data points per KPI card (Label, Primary Value, Delta/Context).",
    "Color Restraint: Max 1-2 accent hues for primary series + semantic red/amber/green reserved strictly for alerts and deltas.",
    "Chart Label Rule: Direct data labels or clean hover tooltips; never force users to twist their heads for 90-degree rotated axis labels."
  ],
  "pitfalls": [
    "Cramming 12+ equal-sized cards onto one screen with identical visual weight, creating cognitive overload.",
    "Using pie or donut charts with 7+ categories instead of a sorted horizontal bar chart.",
    "Omitting time-period context on KPI numbers, leaving users unsure whether a metric is daily, monthly, or all-time."
  ],
  "checklist": [
    "Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar.",
    "KPI card anatomy spec with tabular-nums, delta formatting, and empty/loading states.",
    "Chart selection and color-restraint guide ensuring high data-ink ratio.",
    "Drill-down interaction spec connecting summary widgets to filtered detail views."
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
