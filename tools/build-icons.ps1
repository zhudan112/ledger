# 由 icon.svg 生成 PWA 图标（icon-192.png / icon-512.png / icon-maskable-512.png）
# 用法： powershell -ExecutionPolicy Bypass -File tools\build-icons.ps1
# 说明： 用本机 Edge / Chrome 的无头模式把 SVG 光栅化，不需要装 Node / ImageMagick。
#       改了 icon.svg 之后跑一次即可；PNG 是产物，直接提交进仓库。
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$svgPath = Join-Path $root 'icon.svg'
$tmp = Join-Path $env:TEMP 'zd-icon-build'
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

function Render-SvgFile([string]$svgFile, [int]$size, [string]$outPath) {
  $html = Join-Path $tmp ("page-" + [Guid]::NewGuid().ToString('N') + ".html")
  $uri = 'file:///' + ($svgFile -replace '\\', '/')
  $page = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:transparent}img{display:block;width:100vw;height:100vh}</style><img src="' + $uri + '">'
  Set-Content -LiteralPath $html -Value $page -Encoding UTF8
  $shot = Join-Path $tmp 'shot.png'
  Remove-Item -LiteralPath $shot -ErrorAction SilentlyContinue
  $pageUri = 'file:///' + ($html -replace '\\', '/')
  $a = @('--headless=new', '--disable-gpu', '--no-first-run', '--hide-scrollbars',
    ('--user-data-dir=' + (Join-Path $tmp 'prof')), ('--window-size=' + $size + ',' + $size),
    '--default-background-color=00000000', ('--screenshot=' + $shot), $pageUri)
  $p = Start-Process -FilePath $browser -ArgumentList $a -PassThru -WindowStyle Hidden
  $p.WaitForExit(30000) | Out-Null
  Start-Sleep -Milliseconds 500
  if (-not (Test-Path $shot)) { throw ('渲染失败: ' + $outPath) }
  Copy-Item -LiteralPath $shot -Destination $outPath -Force
  Write-Host ('ok ' + (Split-Path -Leaf $outPath) + ' ' + $size + 'px')
}

# ---- maskable 版：背景保持满幅，`<!-- ZD:ART-START -->` 到 `<!-- ZD:ART-END -->` 之间的画面缩到 78% 居中 ----
# icon.svg 里必须保留这两行标记；标记行本身会被换成 <g> 包裹，其余内容原样保留。
$src = Get-Content -LiteralPath $svgPath -Raw -Encoding UTF8
$lines = $src -split "`r?`n"
$maskable = New-Object System.Collections.Generic.List[string]
$marked = 0
foreach ($ln in $lines) {
  if ($ln -match 'ZD:ART-START') { $maskable.Add('  <g transform="translate(256 256) scale(0.78) translate(-256 -256)">'); $marked++; continue }
  if ($ln -match 'ZD:ART-END') { $maskable.Add('  </g>'); $marked++; continue }
  $maskable.Add($ln)
}
if ($marked -lt 2) { throw 'icon.svg 缺少 ZD:ART-START / ZD:ART-END 标记，无法生成 maskable 版' }
$maskableSvg = Join-Path $tmp 'icon-maskable.svg'
Set-Content -LiteralPath $maskableSvg -Value ($maskable -join "`n") -Encoding UTF8

Render-SvgFile $svgPath 192 (Join-Path $root 'icon-192.png')
Render-SvgFile $svgPath 512 (Join-Path $root 'icon-512.png')
Render-SvgFile $maskableSvg 512 (Join-Path $root 'icon-maskable-512.png')
Write-Host 'done'
