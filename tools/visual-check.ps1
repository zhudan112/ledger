# 视觉回归：把 tools\shots\*.js 逐个截图到 %TEMP%\zd-visual，肉眼 diff 用。
# 用法： powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1
#        powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1 -Only privacy-black
# 说明： 每张图都是「全新的临时 profile + 关掉动效 + 把动画推到底」，所以结果可复现；
#        唯一例外是 privacy-black.js，它要真跑一遍 PBKDF2（预算给到 40000）。
param(
  [string]$Only = '',
  [string]$OutDir = ''
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$shotPs1 = Join-Path $root 'tools\shot.ps1'
if (-not $OutDir) { $OutDir = Join-Path $env:TEMP 'zd-visual' }
New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

$jobs = @(
  @{ name = 'home';          inj = 'home.js';          budget = 3000 },
  @{ name = 'stats';         inj = 'stats.js';         budget = 4000 },
  @{ name = 'settings';      inj = 'settings.js';      budget = 4000 },
  @{ name = 'rename-book';   inj = 'rename-book.js';   budget = 4000 },
  @{ name = 'privacy-lock';  inj = 'privacy-lock.js';  budget = 3000 },
  @{ name = 'privacy-black'; inj = 'privacy-black.js'; budget = 4000 }
)

$failed = 0
foreach ($j in $jobs) {
  if ($Only -and $Only -ne $j.name) { continue }
  $injPath = Join-Path $root ('tools\shots\' + $j.inj)
  $outPath = Join-Path $OutDir ($j.name + '.png')
  try {
    & $shotPs1 -Inj $injPath -Out $outPath -Budget $j.budget | Out-Null
    Write-Host ('ok   ' + $j.name + ' -> ' + $outPath)
  } catch {
    $failed++
    Write-Host ('FAIL ' + $j.name + ' : ' + $_.Exception.Message)
  }
}
if ($failed -gt 0) { throw ($failed.ToString() + ' 张截图失败') }
Write-Host ('截图都出来了：' + $OutDir)
