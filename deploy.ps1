param(
  [string]$Dir = "r3f/dist",
  [switch]$Build
)
# Re-deploys ANY static output folder (r3f/dist, web/dist, site/, dist/, etc.)
# to the exact same live URL: https://interactup-open-stage.pages.dev
$ErrorActionPreference = "Stop"
if ($Build -or ($Dir -eq "r3f/dist" -and (Test-Path "r3f/package.json"))) {
  Write-Host "Building full React Three Fiber app..." -ForegroundColor Yellow
  Push-Location "r3f"
  npm run build
  Pop-Location
}
if (-not (Test-Path $Dir)) {
  throw "Folder '$Dir' not found. Build your app first or pass -Dir <output-folder>."
}
Write-Host "Deploying '$Dir' to https://interactup-open-stage.pages.dev ..." -ForegroundColor Cyan
npx.cmd -y wrangler pages deploy $Dir --project-name=interactup-open-stage --branch=main --commit-dirty=true
