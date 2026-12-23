param([string]$CompilerDir)
$ErrorActionPreference = 'Stop'
node (Join-Path $PSScriptRoot 'registry.mjs') --weixin
if ($LASTEXITCODE) { throw "WeChat component registry validation failed" }
if (-not $CompilerDir) {
  $CompilerDir = Join-Path (Split-Path (Get-Command cli.bat).Source) 'resources/app.asar.unpacked/node_modules/wcc-exec'
}
$CompilerDir = (Resolve-Path -LiteralPath $CompilerDir).Path
Push-Location (Join-Path $PSScriptRoot '../apps/uni/dist/build/mp-weixin')
try {
  $refs = (Get-Content pages/index/index.json -Raw -Encoding utf8 | ConvertFrom-Json).usingComponents
  foreach ($tag in $refs.PSObject.Properties.Name) {
    if (!$refs.$tag) { throw "Missing $tag" }
    foreach ($extension in 'wxml','json','js') {
      $file = Join-Path 'pages/index' ($refs.$tag + '.' + $extension)
      if (!(Test-Path -LiteralPath $file)) { throw "Missing $file" }
    }
  }
  foreach ($page in 'Editor','Media') {
    $style = Get-Content -LiteralPath "pages/content/$page.wxss" -Raw -Encoding utf8
    if (!$style.Contains('.content-shell') -or !$style.Contains('.content-actions')) {
      throw "Missing shared content styles in $page"
    }
  }
  foreach ($kind in 'wxml','wxss') {
    $files = @(Get-ChildItem -Recurse -File -Filter "*.$kind" | ForEach-Object {
      (Resolve-Path $_.FullName -Relative).Replace('\','/')
    })
    if (!$files.Count) { throw "Missing $kind" }
    if ($kind -eq 'wxml') { & "$CompilerDir/wcc.exe" -d @files | Out-Null }
    else { & "$CompilerDir/wcsc.exe" @files | Out-Null }
    if ($LASTEXITCODE) { throw "Compilation of $kind failed" }
    Write-Output "$kind $($files.Count) passed"
  }
} finally { Pop-Location }
