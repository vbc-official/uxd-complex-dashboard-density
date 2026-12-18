import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
