# 视觉回归探针：用本机 Edge / Chrome 无头打开 index.html + 一段注入脚本，截图存盘。
# 用法： powershell -ExecutionPolicy Bypass -File tools\shot.ps1 -Inj tools\shots\home.js -Out home.png
# 说明： 无头下的两个坑（都在 shots\*.js 里处理了）：
#          1) CSS 动画 / WAAPI 在虚拟时间里会冻在 0% —— 注入脚本先设 data-motion=off，
#             需要动画结果时再对 document.getAnimations() 逐个 .finish()；
#          2) --virtual-time-budget 会把时钟快进，真实异步（WebCrypto / IndexedDB）可能来不及，
#             要用「轮询 + 充足预算」而不是固定 setTimeout 去断言。
param(
  [Parameter(Mandatory=$true)][string]$Inj,
  [Parameter(Mandatory=$true)][string]$Out,
  [int]$Budget = 4000,
  [string]$Size = '390,844',
  [int]$TimeoutSec = 90,
  [string]$Page = ''
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
if (-not $Page) { $Page = Join-Path $root 'index.html' }
$tmp = Join-Path $env:TEMP 'zd-shot'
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

$html = [System.IO.File]::ReadAllText($Page)
$js = [System.IO.File]::ReadAllText((Resolve-Path $Inj))
$name = [System.IO.Path]::GetFileNameWithoutExtension($Out)
$tmpPage = Join-Path $tmp ('page-' + $name + '.html')
[System.IO.File]::WriteAllText($tmpPage, $html.Replace('</body>', '<script>' + $js + '</script></body>'), (New-Object System.Text.UTF8Encoding($false)))
$pageUri = 'file:///' + ($tmpPage -replace '\\', '/')
$absOut = if ([System.IO.Path]::IsPathRooted($Out)) { $Out } else { (Join-Path $root $Out) }
Remove-Item -LiteralPath $absOut -ErrorAction SilentlyContinue

$a = @('--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--hide-scrollbars', ('--window-size=' + $Size),
  ('--user-data-dir=' + (Join-Path $tmp ('prof-' + [Guid]::NewGuid().ToString('N')))),
  ('--virtual-time-budget=' + $Budget), ('--screenshot=' + $absOut), $pageUri)
$p = Start-Process -FilePath $browser -ArgumentList $a -PassThru -WindowStyle Hidden
$ok = $p.WaitForExit($TimeoutSec * 1000)
if (-not $ok) { try { $p.Kill() } catch { } }
if (-not (Test-Path $absOut)) { throw ('截图失败: ' + $absOut) }
Write-Host ('ok ' + (Split-Path -Leaf $absOut) + ' ' + (Get-Item $absOut).Length + ' bytes')
