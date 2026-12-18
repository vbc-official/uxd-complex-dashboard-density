<#
.SYNOPSIS
PowerShell runner for standalone skill repository uxd-complex-dashboard-density.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/uxd-complex-dashboard-density'
)

$ErrorActionPreference = 'Stop'
$SkillId = '287'
$SkillSlug = 'uxd-complex-dashboard-density'
$RepoUrl = 'https://github.com/vbc-official/uxd-complex-dashboard-density.git'

$RequiredInputs = @(
    @{ Field = 'User Decisions & Cadence'; Detail = 'What decisions the user makes on this screen and how often (real-time ops vs. weekly review).' },
    @{ Field = 'KPI & Widget Inventory'; Detail = 'Metrics, charts, tables, and filters required on the dashboard.' },
    @{ Field = 'Comparison Context'; Detail = 'Baselines needed (vs. previous period, vs. target, vs. SLA threshold).' },
    @{ Field = 'Viewport & Export Needs'; Detail = 'Target screen sizes (1280px laptop to 1920px monitor) and whether drill-down/CSV export is required.' }
)
$Checklist = @(
    'Dashboard wireframe/layout spec showing inverted-pyramid zones and global filter bar.',
    'KPI card anatomy spec with tabular-nums, delta formatting, and empty/loading states.',
    'Chart selection and color-restraint guide ensuring high data-ink ratio.',
    'Drill-down interaction spec connecting summary widgets to filtered detail views.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Designing High-Density B2B Dashboards Without Visual Clutter'
            Category = 'UI/UX & Design Systems'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
