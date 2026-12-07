<#
.SYNOPSIS
  One-command installer wrapper for awesome-seo-geo-skills (Windows PowerShell).
.EXAMPLE
  .\install.ps1 --agent all --global
.EXAMPLE
  .\install.ps1 --agent claude,codex,gemini,antigravity --profile geo-ai
.EXAMPLE
  irm https://raw.githubusercontent.com/mduongvandinh/awesome-seo-geo-skills/main/install.ps1 | iex
#>

param(
  [Parameter(ValueFromRemainingArguments = $true)]
  [string[]]$InstallerArgs
)

$ErrorActionPreference = 'Stop'
$RepoUrl = 'https://github.com/mduongvandinh/awesome-seo-geo-skills.git'

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Error 'Node.js (>= 18) is required. Install from https://nodejs.org/'
  exit 1
}

$LocalScript = if ($PSScriptRoot) { Join-Path $PSScriptRoot 'scripts\install.mjs' } else { '' }

if ($LocalScript -and (Test-Path $LocalScript)) {
  & node $LocalScript @InstallerArgs
  exit $LASTEXITCODE
}

$TmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("awesome-seo-geo-skills-" + [guid]::NewGuid().ToString('N'))
try {
  Write-Host 'Cloning awesome-seo-geo-skills into temporary directory...'
  git clone --depth 1 $RepoUrl $TmpDir | Out-Null
  if (-not $InstallerArgs -or $InstallerArgs.Count -eq 0) {
    $InstallerArgs = @('--agent', 'all', '--global')
  }
  & node (Join-Path $TmpDir 'scripts\install.mjs') @InstallerArgs
  exit $LASTEXITCODE
} finally {
  if (Test-Path $TmpDir) {
    Remove-Item -Recurse -Force $TmpDir -ErrorAction SilentlyContinue
  }
}
