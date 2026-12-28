$ErrorActionPreference = 'Stop'
Push-Location (Split-Path $PSScriptRoot)
try {
  $version = (Get-Content package.json -Raw -Encoding utf8 | ConvertFrom-Json).version
  foreach ($kind in 'vue','uni') {
    Push-Location "apps/$kind"
    try {
      npm.cmd ci --no-audit --no-fund
      if ($LASTEXITCODE) { throw "npm ci $kind" }
      npm.cmd install --no-save --no-audit --no-fund "../../artifacts/vunojs-ui-$kind-$version.tgz"
      if ($LASTEXITCODE) { throw "install $kind" }
      npm.cmd run build
      if ($LASTEXITCODE) { throw "build $kind" }
    } finally { Pop-Location }
  }
} finally { Pop-Location }
