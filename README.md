# 猪蛋记账 🐷

一个纯前端、零依赖的本地记账 PWA。数据只保存在本机浏览器（`localStorage`），支持离线使用、安装到手机桌面。

## 功能

- **记账**：支出 / 收入、自定义分类、多账户（含花呗 / 信用卡「先用后付 · 下月待还」）、金额支持表达式（`12+5.5`）、自定义数字键盘
- **账本**：多账本，独立统计与预算，可切换 / 新建 / 改名 / 删除
- **日历**：月视图热力、按天明细、日均预算超支标记
- **统计**：分类环形图、笔数 / 日均 / 最大单笔、近 6 个月收支趋势与环比
- **计划**：周期账单（每月 / 每周，到期提醒一键入账）、常用模板、按分类的月度预算
- **智能识别**：粘贴支付短信 / 账单文本，自动识别类型、金额、分类、备注
- **外观**：40 个皮肤系列 · 231 款皮肤（液态玻璃 / 国风 / 科幻 / 材质 / 纹样 / 艺术画派…），支持搜索、筛选、收藏、自定义主色、三档圆角、隐私模式
- **隐私账本（黑箱 · 加密）**：长按首页小眼睛 → 6 位密码 / 指纹·面容解锁 → 整页切纯黑（独立账本、不上账本列表），密码派生密钥（PBKDF2→AES-GCM）加密后落盘，主库永不含它；左下角黑水泡一点就退，无操作可自动退出
- **数据**：导出 JSON / CSV、导入恢复、复制备份、自动快照（最近 3 版，可一键回退）
- **PWA**：安装到桌面、Service Worker 离线缓存

## 文件

```
index.html               单文件应用（HTML + CSS + JS 全内联）
manifest.json            PWA 清单
sw.js                    Service Worker（离线缓存，网络优先 + 缓存兜底）
icon.svg                 应用图标（矢量源文件）
icon-192.png             PWA 图标 192
icon-512.png             PWA 图标 512
icon-maskable-512.png    maskable 图标（满幅底 + 图形缩到 78%）
patterns.js              手绘图案资源（现为空壳，兼容旧引用；可删）
art2.js                  主题手绘场景资源（129KB，首屏后动态加载）
shell-version.json       安卓壳版本清单（壳内检查更新用）
tools/build-icons.ps1    由 icon.svg 生成上面三个 PNG
tools/run-test.ps1       本机无头跑一遍 ?test=1（不需要 Node）
tools/shot.ps1           无头注入一段 JS + 截图（视觉回归用）
tools/visual-check.ps1   批量出图：tools/shots/*.js → %TEMP%\zd-visual
tools/shots/*.js         每张图的注入脚本（home / stats / settings / rename-book / privacy-lock / privacy-black）
TODO.md                  欠账清单（待办，做完打勾）
tools/test-runner.mjs    CI 用：headless 跑 ?test=1
CHANGELOG.md             完整更新日志
PRIVACY.md               数据与隐私说明
AGENTS.md                改这个仓库的约定（给人和 AI 看）
LICENSE                  MIT
twa/                     安卓壳工程（可选）
```

## 本地运行

直接双击 `index.html` 即可使用。要体验 PWA 安装 / 离线能力，需要在 http(s) 下打开，例如：

```powershell
# 任选其一
npx serve .
python -m http.server 5173
```

然后访问 `http://localhost:5173/`。

## 部署

仓库根目录就是站点根目录，开启 GitHub Pages（Settings → Pages → Branch: main / root）即可在线访问并安装为 PWA。

## 安卓壳（可选，WebView 内核）

仓库里带一个安卓壳工程 `twa/`，由 GitHub Actions 自动构建签名 APK 并发布到 Releases：

- 下载安装（固定地址，永远是最新壳）：`zhudan-ledger-twa.apk`
  <https://github.com/zhudan112/ledger/releases/latest/download/zhudan-ledger-twa.apk>
- 壳内：「我的」页底部会对比 `shell-version.json`，发现新壳会显示「壳新版 vX ↓」按钮并 Toast 提示（新窗口下载 APK 覆盖安装即可）
- **v1.3.0 起是自建 WebView 壳**（`MainActivity` + `android.webkit.WebView`，不再依赖 Chrome TWA / Custom Tabs）：
  - 状态栏 / 导航栏**透明**：`WindowCompat.setDecorFitsSystemWindows(false)` + 透明色，网页背景（含 `.ambient` 渐变）直接铺到屏幕最顶与最底，不再有黑条
  - 系统栏图标深浅跟随皮肤：换肤时网页调 `window.ZDShell.setTheme(dark, bg)` → `WindowInsetsControllerCompat.setAppearanceLightStatusBars/NavigationBars`
  - 安全区：壳量出 `statusBars | displayCutout` 与 `navigationBars | displayCutout`，除以 density 后调 `window.ZD_SET_INSETS(topCss, bottomCss)` 写入 `--zd-sat/--zd-sab`；IME 用 `Type.ime()` 给 WebView 加底部 padding（等同 adjustResize）
  - 桥：`ZDShell.saveFile(name, mime, base64)` → 存到「下载」（API 29+ 走 `MediaStore.Downloads`，导出 JSON/CSV/月报图都走它）；`ZDShell.copy(text)` / `ZDShell.getClipboard()` → 复制备份 / 智能识别读剪贴板；`ZDShell.setTheme`
  - 返回键走 `WebView.goBack()`（网页的 pushState 面板/二级页可逐级返回）；外链交给系统浏览器；`onShowFileChooser` 支持导入 JSON / CSV
  - 崩溃落盘 `last_crash.txt`，下次启动弹窗可复制，摘要经 `?crash=` 显示在「我的」页
  - **数据迁移**：WebView 的 localStorage / IndexedDB 与 Chrome 相互独立，升级 v1.3.0 后请先在旧版「我的 → 数据与备份 → 导出 JSON」，再到新壳「数据与备份 → 导入恢复」一次
- v1.0–v1.2 是 TWA 版（Chrome 内核、与 Chrome 共用数据）；v1.3.0 同包名同签名，可直接覆盖安装
- 工作流：`.github/workflows/twa.yml`，`twa/**` 或 `icon-512.png` 变更时自动跑，也可以在 Actions 页手动 `Run workflow`
  - 首次运行用 `keytool` 生成签名密钥 `twa/app/keystore.jks` 并自动提交（口令 / 别名写在 `twa/app/build.gradle`，仅供私人发布；要分发给别人请改存仓库 Secret）
  - 同时把证书 SHA-256 写入 `twa/fingerprint.txt`
  - 工具链：AGP 8.5.2 + Gradle 8.7 + compileSdk 34 + JDK 17 + `androidbrowserhelper:2.5.0`，并用 `kotlin-bom:1.9.24` 对齐 kotlin-stdlib
- 数字资产链接：<https://zhudan112.github.io/.well-known/assetlinks.json>
  - TWA 只认**域名根目录**的 `/.well-known/assetlinks.json`，所以单独建了用户主页仓库 `zhudan112/zhudan112.github.io` 放这个文件（并把根路径跳转到 `/ledger/`）
  - 该仓库带 `.nojekyll` 与 `_config.yml`（`include: [.well-known]`），否则 Pages 的 Jekyll 会把点开头的目录过滤掉（404）
  - 换了签名密钥必须同步更新指纹，否则会退化成带地址栏的 Custom Tab
- 包名 `io.github.zhudan112.ledger`，入口 `io.github.zhudan112.ledger.MainActivity`（v1.3.0 起是纯 WebView 壳：透明系统栏 + 安全区注入 + JS 桥 + 崩溃日志；竖屏、启动背景用 `icon-512.png`、`autoVerify` 接管 `/ledger` 链接、`<queries>` 声明包可见性；`assetlinks` 仍保留，用来接住 https 链接）

## 数据与隐私

所有账目保存在浏览器 `localStorage`（键名 `ledger_db_v9`），不会上传到任何服务器。换设备或清理浏览器数据前，请先在「我的 → 数据与备份」导出 JSON。详见 [PRIVACY.md](PRIVACY.md)。

## 调试

默认关闭调试探针。需要查看返回键 / `pushState` 事件日志时，在地址栏加 `?debug=1`（或执行 `localStorage.setItem('zd_debug','1')`），再连点左上角品牌区 5 次即可调出日志框。

## 自检

页面自带运行时自检，当前 **34 项**（金额表达式 / 日期校验 / 智能识别 / 数据迁移 / 返回栈 / 隐私打码 / 动效 token / 换 tab 无残影 / 节奏图不糊柱子 / 隐私账本 & 加密接口 / 指纹可用性原因 / 表单弹窗 & 震动 & v67 样式块）：

- 浏览器：打开 `index.html?test=1`，黑色面板列出 PASS / FAIL，`document.title` 变成 `TEST ALL PASS (34)`
- 命令行（Windows）：`powershell -ExecutionPolicy Bypass -File tools\run-test.ps1`（用本机 Edge / Chrome 无头跑一遍）
- CI：`.github/workflows/ci.yml`，每次 push 用 `tools/test-runner.mjs`（Playwright）断言标题含 `ALL PASS`

## 视觉回归（截图）

改完 UI 跑一遍，把图丢进 `%TEMP%\zd-visual` 肉眼 diff：

```powershell
powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1
powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1 -Only privacy-black   # 只出一张
```

无头（`--headless=new` + `--virtual-time-budget`）有三个坑，`tools\shots\*.js` 里都处理了：

1. **CSS 动画 / WAAPI 会冻在 0%** —— 先 `document.documentElement.dataset.motion='off'`，需要终态时再对 `document.getAnimations()` 逐个 `.finish()`；
2. **虚拟时间会快进，真实异步（WebCrypto / IndexedDB）回调来不及回来** —— 要么用轮询等状态，要么像 `privacy-black.js` 那样走 `ZD_PRIVACY.visualEnter()`（只摆界面、不碰密钥，必须先置 `window.__ZD_VISUAL=true`）；
3. **60 秒的自动退出也会被快进触发** —— 截图前把 `ZD_PRIVACY.config().idle` 设成 0，否则拍到的是「已退出隐私账本」。

## 图标

源文件是 `icon.svg`：**纯黑底** + 一块几乎全黑的方板（只有一圈极细亮边），板里是一个**白色抛光玻璃 Z**，外面套一圈**银色星环**（环的后半段在 Z 后面、前半段压在 Z 前面）。改完跑一次：

```powershell
powershell -ExecutionPolicy Bypass -File tools\build-icons.ps1
```

会重新生成 `icon-192.png` / `icon-512.png` / `icon-maskable-512.png`（用本机 Edge / Chrome 无头光栅化，不需要 Node / ImageMagick）。PNG 是产物，直接提交。

`icon.svg` 里的 `<!-- ZD:ART-START -->` / `<!-- ZD:ART-END -->` 两行标记是给脚本看的：生成 maskable 版时，这两行之间的画面会被整体缩到 78% 居中、背景保持满幅。**改图标时务必保留这两行标记**，否则脚本会直接报错（避免悄悄生成一张被裁掉一角的 maskable 图）。

## 版本号

「我的」页底部会显示当前版本（例如 `v2026.12.25.4`），旁边有「检查更新」按钮：清掉旧的 Service Worker 缓存、拉一次 `sw.js` 更新并重新加载页面。

发版时两处一起改：

- `index.html` 里的 `const APP_VERSION='…'`
- `sw.js` 里的 `CACHE_NAME = 'zhudan-pwa-vNN'`


## 更新日志

完整记录见 [CHANGELOG.md](CHANGELOG.md)，最近一条：

### 2027-01-01 新版（六十七）：Q 弹按压 + 统计页改版 + 设置页优化 + 全站震动 + 改名弹窗

- 分类图标 / chip 按下 `scale(.88)`、松手过度回弹（`cubic-bezier(.34,1.56,.64,1)` + `zdCatPop`），不再「按着发死」
- 统计页：圆环加粗圆头、指标改玻璃卡、分类明细改成「图标 + 名称 + 金额 + 百分比胶囊 / 铺满进度条」的卡片
- 设置页三组折叠改成圆角卡片 + 箭头回弹，行距和 chip 布局收紧
- 全站 `pointerdown` 委托 + 45ms 节流：所有按钮都震（设置里的开关照旧有效）
- 账本改名换成应用内 `showForm()` 弹窗（名称 + 图标表情快选），原生 `prompt` 彻底没了
- 新增 `TODO.md` 记录欠账；自检 `?test=1` **ALL PASS (34)**；`APP_VERSION` → `2027.01.01.67`，`sw.js` → `zhudan-pwa-v80`

### 2027-01-01 修复版（六十六）：水泡挪到左下 / 去掉「长按眼睛退出」/ 隐私里不换皮肤 / 图标纯黑更简约

- 退出水泡从左上（压状态栏）挪到左下、tab 栏上方；退场黑幕改为从水泡当前位置起爆；顶栏不再下移
- 顶部黑条只剩「隐私账本模式 · 仅本机可见」
- 隐私账本里隐藏「外观与皮肤」入口并挡住 `openSeries()`，进去前若开着皮肤子页会自动关掉
- 图标：满幅底纯黑、去掉光晕与顶缘亮线、Z 笔画收细、星环收细
- 自检 `?test=1` **ALL PASS (31)**；`APP_VERSION` → `2027.01.01.66`，`sw.js` → `zhudan-pwa-v79`

### 2027-01-01 修复版（六十五）：指纹「不支持」提示改成说人话

- 以前只判断 WebAuthn API 在不在，把「http 打开 / 内置浏览器 / 设备没录指纹」都糊成一句「这台设备或浏览器不支持指纹 / 面容」
- 现在分三种原因说清楚（`bioEnv()`），并用 `isUserVerifyingPlatformAuthenticatorAvailable()` 判断设备有没有录过指纹；不支持时设置里的「指纹」按钮变淡且带 `title` 说明
- 自检 `?test=1` **ALL PASS (31)**；`APP_VERSION` → `2027.01.01.65`，`sw.js` → `zhudan-pwa-v78`

### 2027-01-01 新版（六十四）：隐私账本真上锁（PBKDF2→AES-GCM）+ 自动退出 + 导出守门 + 视觉回归脚本

- 隐私账本改成「密码派生密钥 + AES-GCM 加密后落盘」，主库 `ledger_db_v9` 里永远没有它；密文放 localStorage（`file://` 下 IDB 不可用），IDB 只做镜像
- 水泡点 / 长按 / 侧滑都能退；无操作 1 分钟（可关 / 可调 5 分钟）自动退出
- 隐私账本里导出会先提醒「文件是明文」，整库备份默认不含隐私账本
- 新增 `tools\shot.ps1` + `tools\visual-check.ps1` + `tools\shots\*.js`
- 自检 `?test=1` **ALL PASS (30)**；`APP_VERSION` → `2027.01.01.64`，`sw.js` → `zhudan-pwa-v77`

### 2027-01-01 新版（六十三）：隐私账本（黑箱）+ 图标改黑底玻璃 Z + 星环

- 长按首页小眼睛 → 6 位密码 / 指纹·面容解锁 → 整页纯黑（独立账本，不出现在账本列表），左上角黑色半透明水泡退出
- 进入是墨滴从眼睛炸开，退出是黑幕像瞳孔一样收进水泡，都丝滑
- 图标去掉小猪：黑色哑光玻璃板 + 白色抛光玻璃 Z + 铬合金星环
- 自检 `?test=1` **ALL PASS (29)**；`APP_VERSION` → `2027.01.01.63`，`sw.js` → `zhudan-pwa-v76`

### 2027-01-01 修复版（六十二）：统计 tab 图标 + 折线图修好 + 水球不那么透 + 图标收尾

- 「支出节奏」折线图：去掉会铺满整格的面积填充，只留细线 + 一条「理想节奏」虚线；y 不再被裁、x 对齐柱子中心
- 统计 tab 图标换成三根圆头小柱子 + 小圆球，和其他四个图标一个画风，激活时果冻弹
- 悬浮返回钮 / 账本切换水球：中心改成 50% / 46% 白，边缘更实，不再透出底下的字
- 图标：Z 的凹槽白边收窄、墨色压到纯黑；左右玫瑰金卡箍加斜向拉丝高光
- 自检 `?test=1` **ALL PASS (25)**；`APP_VERSION` → `2027.01.01.62`，`sw.js` → `zhudan-pwa-v75`
