param(
  [string]$Dir = "web/dist",
  [switch]$Build
)
# Re-deploys ANY static output folder (web/dist, site/, dist/, out/, build/, etc.)
# to the exact same live URL: https://interactup-open-stage.pages.dev
$ErrorActionPreference = "Stop"
if ($Build -or ($Dir -eq "web/dist" -and (Test-Path "web/package.json"))) {
  Write-Host "Building React + Vite + Three.js app..." -ForegroundColor Yellow
  Push-Location "web"
  npm run build
  Pop-Location
}
if (-not (Test-Path $Dir)) {
  throw "Folder '$Dir' not found. Build your app first or pass -Dir <output-folder>."
}
Write-Host "Deploying '$Dir' to https://interactup-open-stage.pages.dev ..." -ForegroundColor Cyan
npx.cmd -y wrangler pages deploy $Dir --project-name=interactup-open-stage --branch=main --commit-dirty=true
