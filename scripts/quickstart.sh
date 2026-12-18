#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="287"
SKILL_SLUG="uxd-complex-dashboard-density"
REPO_URL="https://github.com/vbc-official/uxd-complex-dashboard-density.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "User Decisions & Cadence" "What decisions the user makes on this screen and how often (real-time ops vs. weekly review)."
  printf '  - %s: %s\n' "KPI & Widget Inventory" "Metrics, charts, tables, and filters required on the dashboard."
  printf '  - %s: %s\n' "Comparison Context" "Baselines needed (vs. previous period, vs. target, vs. SLA threshold)."
  printf '  - %s: %s\n' "Viewport & Export Needs" "Target screen sizes (1280px laptop to 1920px monitor) and whether drill-down/CSV export is required."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar."
  printf '%s\n' "2. [ ] KPI card anatomy spec with tabular-nums, delta formatting, and empty/loading states."
  printf '%s\n' "3. [ ] Chart selection and color-restraint guide ensuring high data-ink ratio."
  printf '%s\n' "4. [ ] Drill-down interaction spec connecting summary widgets to filtered detail views."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
