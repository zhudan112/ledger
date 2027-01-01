# 一键跑页面自检（?test=1）：用本机 Edge / Chrome 无头打开 index.html?test=1，
# 读回 <title>（形如 "TEST ALL PASS (24)"）与 PASS/FAIL 列表。
# 用法： powershell -ExecutionPolicy Bypass -File tools\run-test.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$page = Join-Path $root 'index.html'
$tmp = Join-Path $env:TEMP 'zd-selftest'
New-Item -ItemType Directory -Force -Path $tmp | Out-Null

function Find-Browser {
  $cands = @(
    $env:CHROME_PATH,
    'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
    'C:\Program Files\Google\Chrome\Application\chrome.exe',
    'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
  )
  foreach ($c in $cands) { if ($c -and (Test-Path $c)) { return $c } }
  throw '找不到 Chrome / Edge，请设置环境变量 CHROME_PATH'
}
$browser = Find-Browser
$dump = Join-Path $tmp 'dom.txt'
Remove-Item -LiteralPath $dump -ErrorAction SilentlyContinue
$url = 'file:///' + ($page -replace '\\', '/') + '?test=1'
$a = @('--headless=new', '--disable-gpu', '--no-first-run', '--virtual-time-budget=12000',
  ('--user-data-dir=' + (Join-Path $tmp ('prof-' + [Guid]::NewGuid().ToString('N')))), '--dump-dom', $url)
$p = Start-Process -FilePath $browser -ArgumentList $a -RedirectStandardOutput $dump -PassThru -WindowStyle Hidden
$p.WaitForExit(120000) | Out-Null
$dom = ''
for ($i = 0; $i -lt 20; $i++) {
  Start-Sleep -Milliseconds 300
  if (-not (Test-Path $dump)) { continue }
  try { $dom = [System.IO.File]::ReadAllText($dump); if ($dom.Length) { break } } catch { }
}
$m = [regex]::Match($dom, '<title>([^<]*)</title>')
$title = $m.Groups[1].Value
Write-Host ('title: ' + $title)
$pre = [regex]::Match($dom, '<pre id="zdTestOut"[^>]*>([\s\S]*?)</pre>')
if ($pre.Success) { Write-Host ($pre.Groups[1].Value -replace '&lt;', '<' -replace '&gt;', '>' -replace '&amp;', '&') }
if ($title -notmatch 'ALL PASS') { throw ('自检未通过：' + $title) }
