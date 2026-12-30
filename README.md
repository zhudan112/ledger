# 猪蛋记账 🐷

一个纯前端、零依赖的本地记账 PWA。数据只保存在本机浏览器（`localStorage`），支持离线使用、安装到手机桌面。

## 功能

- **记账**：支出 / 收入、自定义分类、多账户（含花呗 / 信用卡「先用后付 · 下月待还」）、金额支持表达式（`12+5.5`）、自定义数字键盘
- **账本**：多账本，独立统计与预算，可切换 / 新建 / 改名 / 删除
- **日历**：月视图热力、按天明细、日均预算超支标记
- **统计**：分类环形图、笔数 / 日均 / 最大单笔、近 6 个月收支趋势与环比
- **计划**：周期账单（每月 / 每周，到期提醒一键入账）、常用模板、按分类的月度预算
- **智能识别**：粘贴支付短信 / 账单文本，自动识别类型、金额、分类、备注
- **外观**：23 个皮肤系列 · 116 款皮肤（液态玻璃 / 国风 / 科幻 / 材质 / 纹样 / 艺术画派…），支持搜索、筛选、收藏、自定义主色、三档圆角、隐私模式
- **数据**：导出 JSON / CSV、导入恢复、复制备份、自动快照（最近 3 版，可一键回退）
- **PWA**：安装到桌面、Service Worker 离线缓存

## 文件

```
index.html      单文件应用（HTML + CSS + JS 全内联）
manifest.json   PWA 清单
sw.js           Service Worker（离线缓存，网络优先 + 缓存兜底）
icon.svg        应用图标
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

所有账目保存在浏览器 `localStorage`（键名 `ledger_db_v9`），不会上传到任何服务器。换设备或清理浏览器数据前，请先在「我的 → 数据与备份」导出 JSON。

## 调试

默认关闭调试探针。需要查看返回键 / `pushState` 事件日志时，在地址栏加 `?debug=1`（或执行 `localStorage.setItem('zd_debug','1')`），再连点左上角品牌区 5 次即可调出日志框。

## 版本号

「我的」页底部会显示当前版本（例如 `v2026.12.25.4`），旁边有「检查更新」按钮：清掉旧的 Service Worker 缓存、拉一次 `sw.js` 更新并重新加载页面。

发版时两处一起改：

- `index.html` 里的 `const APP_VERSION='…'`
- `sw.js` 里的 `CACHE_NAME = 'zhudan-pwa-vNN'`

## 更新日志

## 更新日志

### 2026-12-30 修复版（五十八）：返回按钮 & 换账本水球改成通透玻璃球（不再像塑料）

- 两个球之前都是**不透明实色**（主体是 `var(--accent2) → var(--accent)` 的实心渐变），所以像塑料。现在统一换成通透玻璃配方：
  - **中间几乎透明**（中心 40% 半径内完全透明），只留一层很淡的主题色染色（22–34%）
  - **边缘折射**：越靠边才越吃主题色（accent 62% → accent2 80%），轮廓由边缘而不是实色来定
  - **锐利高光 + 底部焦散**：左上一颗紧凑主高光、右上一颗小副高光、球底一道亮弧（水球特征）
  - **1.5px 白色亮边 + 内阴影**压出体积；外发光/外阴影统一用 `--accent-soft`
  - `background-image` / `box-shadow` 每条都写了**两遍**：先纯 `rgba`/`--accent-soft` 兜底，再 `color-mix` 加强版 —— 老 WebView 不支持 `color-mix` 时自动退回兜底版，不会整条样式失效
- 换账本水球新增一颗**会晃的高光** `.zh-ball-spec`：跟着水球的挤压一起游走（`translate`+`scale` 由 WAAPI 驱动），破开瞬间甩出去淡出，像水在球里滚
- 返回按钮同步换成通透版，箭头投影加深一点保证可读性；按压/涟漪/浮动动画不变
- 自检 `?test=1` ALL PASS (19)
- `APP_VERSION` → `2026.12.30.58`，`sw.js` → `zhudan-pwa-v71`

### 2026-12-30 修复版（五十七）：当日明细 / 统计分析彻底换掉全屏遮罩（点开就卡死的真正原因）

- **卡死原因定位**：这两页（点当日卡 / 点统计可视化卡 / 之前长按「＋」进当天明细）用的是同一套 `.zh-dpmask` 全屏遮罩：`touch-action:none` 盖满整屏 + `.zh-dppage` 从屏幕下方 transform 滑出 + 遮罩 `opacity/visibility` 过渡 + `body.zh-dp-open` 锁滚动。安卓 WebView 里只要这个遮罩一出现，整页就再也不响应（v55 去掉模糊、v55 去掉整树动画暂停之后依然卡死，说明问题就在遮罩本身，不在渲染量）。
- **改法**：把 `#zhDayMask` / `#zhVizMask` 直接改成标准二级页 `.sub-page`（`.zh-dpsub`）——和「账本管理」「外观与皮肤」「账目明细」完全同一套滑入页面：
  - 不再有全屏遮罩 / `touch-action:none` / 虚化 / `body.zh-dp-open` 锁滚动 / 遮罩显隐过渡
  - 顶部标准栏：‹ 返回 + 标题 + 副标题（当日明细右边保留「＋ 这天记一笔」）
  - 系统返回键、右边缘左滑、悬浮水球返回钮都能退（ZDNav 把 `.sub-page.open` 当一层，`_zdClose` 负责复位 `dpOpen`/`vizOpen`）
  - 在分析页点某一天 → 直接切到那天的明细页（30ms 内换页，像下钻）
- 顺带清理：废弃 `.zh-dpmask` / `.zh-dppage` / `.zh-dp-head` / `.zh-dp-close` 样式与 `body.zh-dp-open` 那一套规则、两个遮罩的 MutationObserver 和点遮罩关闭逻辑
- 自检 `?test=1` ALL PASS (19)
- `APP_VERSION` → `2026.12.30.57`，`sw.js` → `zhudan-pwa-v70`

### 2026-12-30 修复版（五十六）：删掉右下角「＋」+ 返回钮改回悬空水球 + 换账本动画重做（修掉方形贴图痕迹）

- **删掉右下角悬浮「＋」**：`#zdFab` 整段脚本移除（`zd-ready`、右边缘左滑返回、品牌区 5 连击调试开关保留）；悬浮返回钮下移到原来「＋」的位置（`bottom:92px`）
- **返回钮改成悬空水球**：正圆 + 三点高光 + 底部反光 + 内阴影；浮动改成 `scale(x,y)` 挤压 + 轻微旋转（不再改 `border-radius`，所以不再发尖，也不用逐帧重绘）
- **换账本动画重做**：
  - 修掉「方形的贴图痕迹」：`.zh-ball` 上的 `contain:paint` 会把放大到 2 倍多的水球裁在 104px 方框里 —— 已去掉
  - 所有关键帧不再动 `border-radius` / `box-shadow`（逐帧重绘 + 容易抖成尖角），只动 `transform` / `opacity`
  - 水球改成正圆：弹出时 `scale` 挤压回弹（1.16×0.86 → 0.92×1.1 → 1.05×0.96），接一段悬空呼吸（上下 4px + 左右挤压 + 微旋转），外层再叠一层 `--accent-soft` 光晕一起呼吸
  - 卡片吸入改成越靠近中心越快，水珠 7 → 9 颗、扩散更远
- 自检 `?test=1` ALL PASS (19)
- `APP_VERSION` → `2026.12.30.56`，`sw.js` → `zhudan-pwa-v69`

### 2026-12-30 修复版（五十五）：修进统计分析页卡死 + 刻度尺「回到今天」+ 外观与皮肤页瘦身

- **修复点开「统计分析」二级页整页卡死**（和之前长按「＋」卡死同一类问题，这次是渲染层）：
  - `.zh-dpmask` 去掉全屏 `backdrop-filter: blur(14px)`，改用纯半透明渐变遮罩；`html[data-shell="1"]` 里强制 blur 的规则一并删掉 —— 安卓 WebView 上全屏模糊叠在长页面上会把整页拖死
  - `body.zh-dp-open` 不再给 `#zdFx *` / `#zdGf *` / `.ambient *` **所有后代**逐个 `animation-play-state:paused`（成百上千个节点 → 整树样式重算），改成把 `#zdFx` / `#zdGf` 两层特效整块 `display:none`
  - `body.zh-dp-open{overflow:hidden}` 去掉，改由遮罩 `touch-action:none` + `overscroll-behavior:contain` 锁背景滚动，开合遮罩不再触发整页重排
  - 打开当日明细 / 统计分析页不再用 `offsetWidth` 强制同步回流，改用双 `requestAnimationFrame` 触发进场动画
- **刻度尺下方新增「回到今天」**（`#zhTodayBtn`）：点一下刻度尺滚回今天、选中今天，当日卡 + 记账日期跟着更新；已经在今天时按钮是静默态，离开今天才亮起主题色
- **外观与皮肤页瘦身**：
  - 皮肤系列默认只显示 6 个，底部「展开全部 N 个系列」可展开／收起
  - 12 项设置按语义收成 3 个折叠分组（颜色与形状 / 隐私与提醒 / 手感与性能），每组标题右侧显示当前取值摘要，点标题展开
  - 「我的收藏」为空时整卡隐藏
- 自检 `?test=1` ALL PASS (19)
- `APP_VERSION` → `2026.12.30.55`，`sw.js` → `zhudan-pwa-v68`

### 2026-12-30 修复版（五十四）：返回按钮回归（悬浮水滴）+ 返回栈重写 + 性能 HUD 黑点修复 + 长按「＋」不再卡死 + 换账本水珠动画

- **修复「帧率」HUD 黑点 / 性能模式切换失灵**：`updateHud()` 里用了未定义的 `doc`（只有其它 IIFE 内才有 `var doc=document`），抛错打断 `apply()` → HUD 只剩黑点、点性能按钮毫无反应。改用 `document.documentElement` 并 `try/catch` 包住；性能按钮的 `apply()` 也加了 `try/catch`
- **修复长按「＋」整页卡死**：按下 480ms 蓄力（震动 + 涟漪）后**松手**才打开今日明细；按下过程中不再把整屏换成 `touch-action:none` 的遮罩（安卓 WebView 手势识别器会被卡住）；加 10px 位移取消 + 松手后 450ms 吞掉合成 click
- **返回栈重写（ZDNav）**：`window.ZDNav = { depth(), layers(), back(), onSync() }`
  - 层 = 弹窗/面板（含账户·分类·日期·月份选择器 `.zd-sheet-mask`）→ 二级页 → 非首页 tab；层按**打开先后**排序，不再按 DOM 顺序
  - 开关一层同步 push / 退掉一条历史：程序化 `history.back()` 造成的 popstate 用 `suppress` 计数静默吃掉（落点 `replaceState` 成哨兵），不会重复关层
  - 用 ‹ / × / 选完面板关掉的层也会把历史退掉 —— 之后按系统返回不会落到旧条目上「一次关两层」或直接弹退出确认
  - `#zhDayMask` / `#zhVizMask` 与三个选择器面板注册 `_zdClose`，返回时走它们自己带清理的关闭（`body.zh-dp-open` 不会残留）
- **悬浮返回按钮回归并做成「空中小水滴」**：`#zdBackBtn` 里的 `.zd-drop` 水滴体（8 值 `border-radius` 呼吸形变 + 双径向高光 + 内外阴影，4.2s 上下浮动）、按压回弹、点按涟漪；有层可退且无弹窗时出现（在 `#zdFab` 上方），点它 = `ZDNav.back()` 退一层；`perf=low` 关掉浮动动画
- **换账本动画升级成水滴**：卡片向中心汇聚 → 水滴成型呼吸浮动（所有关键帧统一 8 值 `border-radius`，避免单值/8 值混用被画成方块）→ 爆开成水珠 → 新卡片弹回；`perf=low` 用简化时序
- 自检 `?test=1` ALL PASS (19)（新增 7 条 ZDNav 用例：叠层深度、先关后开的层、关完回原深度、空栈返回 false、返回钮已挂载）
- `APP_VERSION` → `2026.12.30.54`，`sw.js` → `zhudan-pwa-v67`

### 2026-12-30 修复版（五十三）：修复二级页按返回弹「退出确认」+ 统计图表可点进分析页 + 账本切换汇聚动画 + 悬浮按钮改「快捷记一笔」

- **修复返回键 bug**：`#zhDayMask` 与新增 `#zhVizMask` 并入应用 `.modal-mask` 体系（`class="modal-mask zh-dpmask hidden"`），删掉自建的 `history.pushState/popstate`：
  - 打开时移除 `hidden` → 应用的 `getDepth()` 自动计入一层并补历史哨兵；系统返回走应用 popstate 逻辑 `closeModalAnimated(mask)`（加 `.closing` → 我们的 CSS 淡出 + 面板下滑 → 加 `.hidden`），**不再误弹「要退出猪蛋记账吗？」**
  - MutationObserver 监听 `hidden` 复位 `dpOpen`/`body.zh-dp-open`；`html[data-shell]` 里为 `.zh-dpmask` 单独保留虚化 blur
- **统计图表可点击 → 明细分析二级页**（两张 viz 卡加 `data-viz="pace|week"`，`#zhVizMask` 同一套虚化 + 底部弹层）：
  - **节奏分析**：合计 / 日均 / 最高三格 + 按金额排序的周期排行（进度条 + 占比，月/周范围带日期，点某天 → 关闭后打开那天的当日明细）+ 洞察（几个周期有消费、最高占多少、本月按当前日均外推全月）
  - **星期分析**：合计 / 笔数 / 最多星期 + 周一~周日 7 行（进度条 + 占比 + 今天标记）+ 洞察（工作日 vs 周末占比、平均每笔）
  - 遮罩点击 / Esc / 系统返回都可关闭
- **账本切换动画**：包 `window.switchBook` —— 可见卡片逐张 `translate3d` 向屏幕中心汇聚缩小淡出（430ms 错峰）→ 中心弹出**玻璃球**（`--accent/--accent2` 主题色径向渐变 + 高光，随皮肤变色）→ 覆盖期间执行切书渲染 → 新卡片从球心向四周扩散弹入（520ms 错峰）→ 玻璃球放大淡出；`motion=off` / 减少动效直接切；全程只动 transform/opacity
- **悬浮返回按钮改造**：`#zdFab` 改为 **「＋ 快捷记一笔」**（常驻，弹窗/二级页打开时自动隐藏）：轻点 → 回首页、滚到记账区并聚焦金额；**长按 → 打开今日明细二级页**；右边缘左滑返回手势保留
- 自检 `?test=1` ALL PASS (12)；headless 验证：打开当日页 → 派发 popstate → 遮罩隐藏、body 解锁、`#exitModal` 保持 hidden；viz 卡点击 → 打开/标题/行数 → popstate 关闭；`switchBook` 期间 `.zh-ball` 出现、结束后移除且 `DB.activeBook` 已切
- `APP_VERSION` → `2026.12.30.53`，`sw.js` → `zhudan-pwa-v66`

### 2026-12-30 修复版（五十二）：刻度尺震动 + 当日卡固定尺寸可点进二级页（背景虚化）+ 统计页可视化升级

- **刻度尺震动**：拖动/点选切换日期时调用 `vibrate()`（尊重「震动反馈」开关；36ms 节流；壳内 `VIBRATE` 权限已声明）
- **当日明细卡改固定尺寸**：`#zhDayCard` 固定 `height:176px`（不随日期内容跳动）—— 头部「今天/昨天/周X · M月D日 + 共 N 笔 ›」、支出/收入大字、虚线下方 2 行明细预览（超出显示「还有 N 笔」）、空态一行提示
- **点击卡片进入二级页（背景虚化）**：
  - `#zhDayMask` 全屏遮罩 `backdrop-filter: blur(14px) saturate(130%)` + 暗色 0.30，`#zhDayPage` 底部弹出（`.4s cubic-bezier(.22,1,.36,1)`）
  - 二级页头部：返回按钮 + 「今天/昨天/周X · 日期」+ 合计副标题 + 右上 ＋（关闭后滚到记账并聚焦金额）；内容：支出/收入/笔数 三格小卡 + 当天完整明细列表（点行进编辑）
  - 关闭方式：左箭头 / 点遮罩 / Esc / 系统返回（`history.pushState` + `popstate`）；打开时锁 body 滚动，编辑弹窗与 Toast 提到遮罩之上（`body.zh-dp-open .modal-mask{z-index:400}`）；`.zh-dpmask` 也排除出横滑切 Tab 手势
- **统计页美术升级（+2 张可视化卡 `#zhStatsViz`）**：
  - 「支出/收入节奏」：按范围自动切换 —— 月=按天柱状 / 周=近 7 天 / 年=按 12 个月；柱状渐变（今日高亮）+ SVG 累计曲线与面积（`viewBox 0 0 100 40`，`preserveAspectRatio=none`）+ 日均虚线标记 + 右侧「合计 · 日均」摘要
  - 「星期分布」：周一~周日 7 根柱（今日星期高亮、柱顶显示金额）
  - 包了 `window.renderStats`，切换 支出/收入、月/周/年、换月份都会自动重绘
- 自检 `?test=1` ALL PASS (12)；headless 验证：卡片高 176、预览 2 行、点卡片开二级页（`open=true` / `bodyLock=true` / 行数=3）、关闭复原、统计 viz 2 卡 / 31 柱 / 7 柱
- `APP_VERSION` → `2026.12.30.52`，`sw.js` → `zhudan-pwa-v65`

### 2026-12-30 修复版（五十一）：首页重排 —— 当日明细提到最上面，拖刻度尺丝滑切换每天账单

- 首页顺序改为：今日 Hero → **日期刻度尺** → **当日明细卡** → 猪蛋小票（本月结余）→ 快捷记账 → 周期账单等；原来底部的「账目明细 / 查看全部明细」区块隐藏（按钮并入当日明细卡底部，搜索按钮照旧打开明细页）
- **日期刻度尺可拖动（scrubber）**：
  - 以今天为中心铺 ±30 / +14 天（共 45 格），每格 52px；`pointerdown/move/up` + `setPointerCapture` 跟手滑动，`translate3d` 位移（合成层），松手用弹性曲线 snap 到最近一天；两端带阻尼
  - 中点固定一条渐变竖线（选中标记），选中格显示渐变胶囊；拖动经过某天时**实时**切换下方当日明细；点某天也会 snap 到那天
  - 切换那天时顺带把「记一笔」的日期输入框改成那天；`ZD_DAY_SELECT(i)` / `ZD_DAY()` 暴露给调试
  - 横向滑动已排除出「左右滑切 Tab」手势（`zd-fluid` 排除 `.zh-scrub,.zh-daycard`），不会打架
- **当日明细卡**：标题「今天/昨天/周X · M月D日」+ 右侧「支出 ¥xx · 收入 ¥xx · 共 N 笔」；复用明细行样式（图标 + 分类 + 账户标签 + 备注 + 金额），点行 `openEdit` 编辑；底部「查看全部明细 ›」；切日有轻量入场动画（列表淡入 + 行错峰）；空态提示「这天还没有记账」
- 数据变更后自动刷新当日列表（包了一层 `window.renderAll`）；`APP_VERSION` → `2026.12.30.51`，`sw.js` → `zhudan-pwa-v64`；自检 `?test=1` ALL PASS (12)

### 2026-12-30 修复版（五十）：首页美术升级 v2（今日 Hero + 猪蛋小票 + 日期刻度尺）+ 修复「帧率」按钮

- **修复帧率按钮**：`#hudBtn` 之前被 `#perfGroup button` 的循环一起接管（没有 `data-pf` → 被当成「自动」写进设置且刷新丢失）。现在 性能模式 只绑定 `#perfGroup button[data-pf]`（绑定循环 + `renderUI` 高亮两处都加了过滤），点「帧率」= 切换 `localStorage.zd_hud` 并刷新，HUD 正常显示（FPS / 长帧 / 当前档 / 切页耗时）
- **首页美术升级 v2**（参考“今日 + 小票 + 日期尺”的现代记账风格，做出猪蛋自己的味道）：
  - **今日 Hero**：大号「今天」+ 星期·日期（实时生成）；右侧两个圆形玻璃按钮 —— 🔍 搜索（直达全部明细搜索）、＋ 记一笔（滚到金额框并聚焦 + 震动）
  - **猪蛋小票**：本月结余卡改造成小票 —— 两侧半圆撕口（CSS mask 打孔，透出背景）、64% 处虚线撕线；左上角**朱红印章「猪蛋/记账」**（class `zh-stamp`，骑缝章气质）；标题「本月结余 · 猪蛋小票」
  - **日期刻度尺**：以今天为中心显示 9 天（前后各 4 天），高矮刻度线 + 今天就位渐变胶囊；点任意一天跳到「日历」页；跨月自动显示「1月」
  - 全部颜色吃现有主题变量（`--accent / --surface / --expense / --border`），231 款皮肤都能沿用；`zd-shell` 静音规则同样适用
- `APP_VERSION` → `2026.12.30.50`，`sw.js` → `zhudan-pwa-v63`；自检 `?test=1` ALL PASS (12)

### 2026-12-30 修复版（四十九）：真·丝滑 —— 冻结 SVG 场景逐帧动画，改整层超慢漂移（慢而稳）

- 定位「整页一起掉帧」的主因：主题手绘场景（`#zdFx` / `#zdGf`）里每个花瓣/气泡/雨滴各自带 `animation`，而 SVG 子元素动画在 WebView 里无法独立走合成器 → 每一帧都要重绘整张全屏 SVG
- 壳内（`html[data-shell="1"]` 且非「全特效」档）：
  - `#zdFx *` / `#zdGf *` 的 `animation` 全部冻结（手绘构图完整保留）
  - 改为整层单合成层「优雅慢漂移」：`#zdFx{animation:zdSlowDrift 52s ease-in-out infinite alternate;will-change:transform}`（`translate3d(0,±1.1%) scale(1.008→1.022)`），`#zdGf` 用 `zdSlowDrift2 64s` 横纵微移 —— 全程只动 transform
  - `#zdTabPill` 只过渡 `transform/opacity`（原来 `width/height/top` 过渡每帧触发布局）
  - 图标 `drop-shadow` 滤镜关掉；`.empty::before` / `.fav-empty::before` 动画关掉
- 「性能模式」行新增 **「帧率」** 按钮（`#hudBtn`）：开关帧率 HUD（`localStorage.zd_hud`，等价 `?perf=1`），可直接看 FPS / 长帧 / 当前档位；想恢复完整场景动画把性能模式选「全特效」即可（壳内冻结规则不再生效）
- 自检 `?test=1` ALL PASS (12)；`APP_VERSION` → `2026.12.30.49`，`sw.js` → `zhudan-pwa-v62`

### 2026-12-30 修复版（四十八）：WebView 壳「丝滑包」—— 去掉每帧重算的模糊与常驻微动效

- 壳内识别（UA 带 `ZhudanShell/` 或 `window.ZDShell`）→ `html[data-shell="1"]`，新增 `<style id="zd-smooth-css">` + `<script id="zd-smooth-js">`：
  - 顶栏 / 底栏 / 二级页栏 / 弹窗 / 底部面板 / 遮罩 / Toast：`backdrop-filter:none`（WebView 里玻璃模糊每帧重算，滚动最卡），改接近不透明的 `--surface-strong` 底色；遮罩改纯半透明
  - 液态 / 全息 `.ambient::after`：不再旋转 130vmax 的大模糊层（用 `html[data-shell="1"][data-perf]` 压过原规则），改静态 `blur(22px)`
  - `.orb` 光斑只留 o1/o2 且不做无限浮动；`#zd-sheen` 触控光斑、`.ui-tap-glow` 直接隐藏
  - 卡片/顶栏/底栏/弹窗阴影简化成单层轻阴影；主按钮流光、进度条流光、玻璃系列卡片扫光、tab 图标动画关掉；`#zdFx` 里 `.tw/.fk` 闪烁静态化
  - `.day-group` 关掉 `content-visibility:auto`，避免滚动进屏重建的顿挫
- `zd-perf-js`：壳内 `auto` 默认判定为 `mid`（仍可在「外观 → 性能模式」手动调高/低）；自动降档阈值 46→52 FPS、长帧容忍 20%→16%；非 HUD 时自动档每 8s 只采样 2.5s 后暂停 rAF（不再常驻循环）；`document.getAnimations()` 只在 HUD 模式统计
- `zd-fluid-js` 横向滑动切页：`touchmove` 的 `passive:false` 监听从「常驻 document」改为「touchstart 判定候选后再挂、结束/取消立即摘除」，纵向滚动不再等主线程 JS
- `APP_VERSION` → `2026.12.30.48`，`sw.js` → `zhudan-pwa-v61`；自检 `?test=1` ALL PASS (12)

### 2026-12-30 修复版（四十七）：安卓壳换 WebView 内核 —— 状态栏/导航栏真正「融进 App」

- **安卓壳 v1.3.0**：`twa/app/.../MainActivity.java` 重写为 WebView 壳（去掉 `androidbrowserhelper` 依赖），`AndroidManifest` 简化成单个 `MainActivity`（`INTERNET` + `VIBRATE`、`configChanges`、`adjustResize`）
  - 透明系统栏：`WindowCompat.setDecorFitsSystemWindows(false)` + `statusBarColor/navigationBarColor=TRANSPARENT` + `setStatusBarContrastEnforced/setNavigationBarContrastEnforced(false)` + `layoutInDisplayCutoutMode=SHORT_EDGES`；窗口/WebView 底色 `#EEF2FF`，网页 `.ambient` 渐变一直铺到状态栏后面（黑条消失）
  - 安全区注入：`setOnApplyWindowInsetsListener` 取 `statusBars|displayCutout` 与 `navigationBars|displayCutout` → `ZD_SET_INSETS(topCss,bottomCss)`；IME 高度给 WebView 加底部 padding；`onPageFinished` 再补推一次
  - 图标深浅：`ZDShell.setTheme(dark,bg)` → `setAppearanceLightStatusBars/NavigationBars` + 窗口/WebView 底色跟随
  - 桥：`saveFile`（导出存到「下载」，API 29+ `MediaStore.Downloads`）、`copy` / `getClipboard`、`setTheme`；返回键 `WebView.goBack()`；外链交系统浏览器；`onShowFileChooser` 选 JSON/CSV；崩溃 `last_crash.txt` 弹窗 + `?crash=`
  - 安全：`setAllowFileAccess(false)`（file:// 禁止；content:// 保留，文件选择器要用）/ `MIXED_CONTENT_NEVER_ALLOW` / `setTextZoom(100)` / `setAlgorithmicDarkeningAllowed(false)`（API 33+）
- **网页适配**：`zd-shell-js` 增加 `ZD_SAVE_BLOB(name,blob)`（FileReader→base64→`ZDShell.saveFile`）与 `ZD_READ_CLIP()`；`downloadFile`、月报/画像导出、复制备份、智能识别读剪贴板、读剪贴板按钮全部优先走壳桥，浏览器里行为不变
- **数据迁移提示**：WebView 的存储与 Chrome 独立 —— 旧版「我的 → 数据与备份 → 导出 JSON」→ 新壳「导入恢复」一次；`shell-version.json` → `1.3.0`
- `APP_VERSION` → `2026.12.30.47`，`sw.js` → `zhudan-pwa-v60`；自检 `?test=1` ALL PASS (12)

### 2026-12-30 修复版（四十六）：修复「一打开就闪退」+ 壳更新提示

- **修复闪退（安卓壳 v1.2.0）**：
  - `AndroidManifest.xml` 补上 Android 11+ 必需的 `<queries>`（`VIEW https` + `CustomTabsService`）——缺它时 `TwaProviderPicker` 可能看不见任何浏览器，回退到不可用的 Custom Tabs 通道直接抛出异常闪退
  - 把写错的 `FALLBACK_BEHAVIOR` 改成库真正认识的 `FALLBACK_STRATEGY=customtabs`
  - 新增 `MainActivity extends LauncherActivity`：`shouldLaunchImmediately=false` 后自己接管启动
    - `Thread.setDefaultUncaughtExceptionHandler` 把任何未处理异常写进 `last_crash.txt`；下次启动用弹窗展示（可「复制并继续」），并把摘要经 `?crash=` 带到网页，显示在「我的」页方便截图反馈
    - `launchTwa()` 包 try/catch，抛异常 / 9 秒未唤起浏览器（看门狗）→ 自动 `ACTION_VIEW` 用系统浏览器打开站点，不再“闪一下回桌面”
- **壳更新提示**：
  - 壳启动 URL 追加 `?shell=<versionName>`；网页新增 `<script id="zd-shell-js">` 读取并记到 `localStorage.zd_shell_ver`，再对比 `shell-version.json?t=…`（`versionName` 更大时）→ 「我的」页版本行出现「壳新版 vX ↓」按钮（跳 `releases/latest/download/zhudan-ledger-twa.apk`）+ 一次性 Toast
  - 工作流输出文件名固定为 `zhudan-ledger-twa.apk`（tag 仍是 `twa-v1.2.0`），Release 说明里给出固定最新下载地址
- 网页端 `#shellUpdateBtn` / `#shellTip` 两个元素；自检 `?test=1` ALL PASS (12)；`APP_VERSION` → `2026.12.30.46`，`sw.js` → `zhudan-pwa-v59`

### 2026-12-30 修复版（四十五）：全面屏沉浸壳 + 安全区适配

- **安卓壳 v1.1.0（沉浸全屏）**：`twa/app/src/main/AndroidManifest.xml` 新增 `android.support.customtabs.trusted.DISPLAY_MODE=immersive`，TWA 以沉浸模式运行，状态栏和导航条都自动隐藏（从上/下边缘滑动可临时呼出），不再出现黑色状态栏条和底部导航色带
- 补齐深色模式配色参数 `STATUS_BAR_COLOR_DARK` / `NAVIGATION_BAR_COLOR_DARK`（`#0C0D11`），系统深色模式下不会再落回 Chrome 默认的黑色参数；`versionCode 2` / `versionName 1.1.0`，Actions 发布 `twa-v1.1.0`
- **网页安全区适配**（新 `<style id="zd-edge-css">` + `<script id="zd-edge-js">`）：
  - 定义 `--zd-top = max(env(safe-area-inset-top), var(--zd-sat))`、`--zd-bot = max(env(safe-area-inset-bottom), var(--zd-sab))`
  - `.app` 顶部内边距、`.topbar` 吸顶偏移、`.sub-page-bar` 内边距、`body` 底部留白、`.tabbar` / `.toast` / `.modal-mask` / `.zd-sheet` / 键盘工具条 / `#zdFab` / `#zdBackBtn` / `#zdPerfHud` 全部改用它；普通浏览器里变量为 0，布局完全不变
- **壳 ↔ 网页桥**：`window.ZD_SET_INSETS(top, bottom)` 供内嵌 WebView 壳注入系统栏高度；换肤时通过 `window.ZDShell.setTheme(dark, bg)` 上报当前主题深浅（为后续状态栏图标配色预留）
- 自检 `?test=1` ALL PASS (12)；`APP_VERSION` → `2026.12.30.45`，`sw.js` → `zhudan-pwa-v58`

### 2026-12-30 安卓 TWA 壳 v1.0.0（GitHub Actions 自动构建）

- 新增 `twa/`（Trusted Web Activity 安卓工程）与 `.github/workflows/twa.yml`：Actions 用 JDK 17 + Gradle 8.7 + compileSdk 34 构建签名 release APK，自动发 `twa-v1.0.0` Release（APK 约 2.6MB + `fingerprint.txt`）
- 首次运行自动用 `keytool` 生成签名密钥 `twa/app/keystore.jks`（RSA 2048 / 10000 天）并提交，证书 SHA-256 写入 `twa/fingerprint.txt`
- 新建用户主页仓库 `zhudan112/zhudan112.github.io`：`.well-known/assetlinks.json`（绑定包名 `io.github.zhudan112.ledger` 与签名指纹）+ 根路径跳 `/ledger/` + `.nojekyll` / `_config.yml` 让点目录可访问
- 入口 `com.google.androidbrowserhelper.trusted.LauncherActivity`：默认 URL `https://zhudan112.github.io/ledger/`、竖屏、闪屏图标 `icon-512.png`、`autoVerify` 接管 `/ledger` 链接；网页本体未改动（`APP_VERSION` 仍为 `2026.12.25.44`，`sw.js` 仍为 `zhudan-pwa-v57`）
- 修复构建问题：去掉失效的 `android-actions/setup-android`（其 `tools` 包已下线）改用 runner 自带 `sdkmanager`；用 `kotlin-bom:1.9.24` 解决 `kotlin-stdlib` 重复类

### 2026-12-25 修复版（四十四）：三大系列全方位升级 + 3 个新超级系列（17 款）

- **液态玻璃系列升级**（6 款）：新增专属场景（极光绸带波动 / 云影弧带 / 钛金斜向光带 / 雪峰层峦 / 冰晶雪花 / 全息彩虹弧）+ 卡片**流光扫过** + 更锐利的玻璃高光边框 + 玻璃图标包（水珠高光描边）
- **东方古风系列升级**（8 款）：宣纸内框卡片 + 水墨氛围缓慢浮动层 + **全套 SVG 水墨图标包**（圆相笔触 + 朱印点缀，替换原 emoji 图标）：Tab / 菜单 / 12 分类 / 品牌印章
- **高级质感系列升级**（12 款）：专属场景（绸缎波带 / 丝绒褶皱 / 珐琅瓷盘 / 切面宝石）+ 金属描边卡片 + 菱形双线图标包
- **3 个新超级系列（整页图标主题，同星穹/机甲/棱镜级别）**：
  - **花漾神域**（樱吹雪 / 玫瑰园 / 郁金香 / 向日葵 / 紫藤花瀑 / 蓝铃花语）：8 瓣旋转大花 + 藤蔓 + 落瓣 + 小花闪烁；花瓣图标包 + 卡片花光角饰
  - **山海神兽**（青龙 / 朱雀 / 白虎 / 玄武 / 麒麟 / 九尾）：神珠 + 蜿蜒鳞身 + 浮云 + 星点；六边神印图标包 + 金线内框卡片
  - **齿轮工坊**（黄铜齿轮 / 午夜钟楼 / 蒸汽飞艇 / 机械之心 / 蓝钢怀表）：大小齿轮反向旋转 + 蒸汽云 + 刻度；齿轮图标包 + 机械切角卡片
- 皮肤总数：**37 → 40 个系列，214 → 231 款**；`ZD_ICONPACK` 新增 `register / mapSeries / refresh` 接口，图标包可继续扩展
- `APP_VERSION` → `2026.12.25.44`，`sw.js` → `zhudan-pwa-v57`

### 2026-12-25 修复版（四十三）：流畅度优化 A+C + 3 个「整页图标」特殊系列（9 款）

- **流畅度 A 档（零视觉变化）**：
  - 外观页**懒渲染**：启动/换肤不再重建 37 张系列卡（只更新当前皮肤卡/最近）；首次打开外观页才构建，系列详情关闭后自动刷新
  - 统一滚动状态 `.zd-scrolling`（滚动中暂停所有背景装饰：光斑/氛围光/手绘场景/古风场景/进度流光），停手 140ms 恢复；切页瞬间 `.zd-switching` 暂停背景 0.46s 把帧预算让给入场动画
  - 页面不可见（切后台/息屏）`.zd-hidden` 暂停全部背景动画
  - 搜索框 / 皮肤搜索输入去抖（90/80ms）+ 中文输入法 `isComposing` 过滤
  - `contain: layout style` 隔离视图/卡片/明细列表；系列卡片与筛选小卡 `content-visibility:auto`（离屏不渲染）
  - 去掉 `#zdFab` 的 1.5s 定时轮询（改 MutationObserver 事件驱动）
  - `#zdFx/#zdGf` 加 `contain: layout paint`，重绘不外溢
- **流畅度 C 档（测量）**：`?perf=1` HUD 新增「耗时 切页/明细/换肤 ms」与「暂停 滚动/后台」状态；每 2.5s 记录帧率到 `zhudan_perf_hist`（最近 12 条）
- **3 个「整页图标主题」特殊系列（9 款，全套自绘 SVG 图标）**：
  - **星穹圣殿**（鎏金星穹 / 玫瑰圣殿 / 碧玉圣殿）：旋转星轨玫窗 + 鎏金粒子 + 浮光；图标包为星徽/圣杯/月桂风格
  - **机甲核心**（极光核心 / 猩红核心 / 酸绿核心）：双层旋转 HUD 环 + 能量核心呼吸 + 扫描线 + 六边网格 + 取景角标；图标包为六边/准星/HUD 风格
  - **棱镜幻界**（粉晶棱镜 / 海蓝棱镜 / 夜光棱镜）：巨型切面水晶 + 彩虹弧光 + 漂浮碎晶 + 光斑；图标包为切面水晶风格
  - 选中这些皮肤时**整页图标一起换**：底部 5 个 Tab 图标、首页/我的菜单 5 个图标、全部 12 个分类图标（含记账/明细/预算/模板）、顶部品牌徽章 🐷 → 主题徽记；切回普通皮肤自动还原
- 皮肤总数：**34 → 37 个系列，205 → 214 款**
- `APP_VERSION` → `2026.12.25.43`，`sw.js` → `zhudan-pwa-v56`

### 2026-12-25 修复版（四十二）：+4 个系列 24 款主题图案皮肤（延续手绘场景风格）

- **新增系列（每个主题都有专属 SVG 场景 + 图案动效，延续 art2 手绘风格）**：
  - **咖啡甜点**（6）：拿铁拉花（旋涡拉花呼吸、热气上升、咖啡豆）、珍珠奶茶（珍珠浮动 + 吸管）、柠檬汽水（气泡上升、柠檬片）、草莓蛋糕（分层蛋糕 + 糖针飘落）、冰淇淋球（三球 + 樱桃）、薄荷巧克力（巧克力碎飘落）
  - **城市灯火**（6）：东京夜 / 上海霓虹（高楼天际线 + 窗灯闪烁 + 霓虹线）、巴黎黄昏（铁塔剪影 + 落日 + 浮光）、京都雨夜（五重塔 + 灯笼 + 雨丝）、港口灯塔（旋转光束 + 海浪 + 船灯）、地铁末班（隧道光束飞驰 + 车厢灯）
  - **山野露营**（6）：松林营地（松树 + 帐篷 + 飞鸟）、篝火夜（火焰摇曳 + 火星上升 + 星空）、湖畔帐篷（湖面波纹 + 倒影）、秋日营地（落叶飘落 + 帐篷）、星空露营（银河 + 繁星 + 篝火）、晨雾山谷（层峦 + 雾带漂移）
  - **音乐现场**（6）：黑胶唱片（唱片慢转 + 纹路）、声波均衡（12 根频谱柱脉冲 + 波形线）、舞台追光（三束追光摇摆 + 彩纸）、黑白琴键（琴键 + 跳动音符）、木吉他（琴身 + 琴弦 + 音符）、合成器复古（网格地平线 + 条纹太阳 + 霓虹）
- 皮肤总数：**30 → 34 个系列，181 → 205 款**；新系列卡片带 `NEW` 徽标
- `APP_VERSION` → `2026.12.25.42`，`sw.js` → `zhudan-pwa-v55`

### 2026-12-25 修复版（四十一）：皮肤选择界面 2.0 + 14 款新皮肤 + 东方古风重绘

- **皮肤选择界面 2.0**：
  - 顶部新增 **当前皮肤卡**（活预览 + 系列名 + 收藏状态 + 🎲 随机换肤）+ **最近使用**横向胶囊（记住最近 8 款）
  - 系列卡片重做：顶部渐变预览条（取该系列主色）+ 三色小圆点 + 数量角标；下方 名称 + 徽标（使用中 / NEW）+ 两行描述；当前系列带描边高亮
  - 筛选结果从零散小胶囊升级为 **双列迷你皮肤卡**（带预览、收藏星标、使用中），筛选条新增 **「特效」** 分类（梦幻 / 果冻 / 科幻 / 氛围光 / 霓虹 / 暗夜）
  - 系列详情：新增 **🎲 随机（本系列）**，当前皮肤卡外边描边高亮 + 按压缩放
- **新增 14 款特色皮肤（2 个新系列 + 东方古风加 2 款）**：
  - **梦幻流体**（6）：蜜桃云岚、星云流体、糖果光晕、薄荷气泡、暮色海浪、薰衣草光环 —— 每款手绘 SVG 场景（云/星云/光斑/气泡/海浪/光环，全部 transform/opacity 动画）
  - **果冻液态**（6）：果冻草莓、果冻薄荷、果冻葡萄、果冻汽水、液态铬、等离子 —— 高光果冻球 / 液态金属带 / 等离子电弧
- **东方古风系列整体重绘**（8 款）：墨竹清风、朱砂宫墙、青瓷烟雨、松烟徽墨、敦煌沙金、旧纸墨痕 + 新增 **雪梅初绽、松云山居**
  - 全部换新配色 + 新水墨层叠山峦 + 主题专属场景 SVG（竹枝 / 宫墙飞檐灯笼 / 烟雨涟漪 / 松烟印章 / 沙丘飘带 / 纸月芦苇 / 雪梅落瓣 / 松林云带），慢速漂移/摇曳/飘落/呼吸动画
  - 统一到当前设计语言：重做 8 款水墨纸感背景；去掉朱砂旧砖块底栏与页眉留白，改为当前玻璃底栏
- `APP_VERSION` → `2026.12.25.41`，`sw.js` → `zhudan-pwa-v54`

### 2026-12-25 修复版（四十）：流体手感包（zd-fluid）—— 跟手 + 灵动

- **底部 Tab 滑动指示条**：渐变小胶囊在 5 个 Tab 之间用弹簧滑动（从旧位置滑到新位置），不再“跳变”；首帧/换肤/字体变化自动重新对位（ResizeObserver）
- **左右滑动切换 Tab（跟手）**：在页面主体横向拖动，当前视图跟随手指位移 + 轻微缩小/淡出，边缘带阻尼橡皮筋；松手按距离/速度决定切到相邻 Tab（弹簧入场）或弹回原位；排除输入框、下拉、横滑区域、弹窗、侧滑返回边缘
- **顶部橡皮筋下拉**：滚动到顶部继续下拉时，`.app` 跟随下拉并带阻尼与圆角收拢，松手弹簧回弹（iOS 式 bounce）；滚动中/弹窗时不触发
- **底部面板下拉关闭（跟手）**：数字键盘 / 选择 / 日期 / 月份 四个面板都能按住顶部抓手/标题栏向下拖，面板跟手位移 + 遮罩渐隐，松手超过 92px 或速度够快即关闭，否则弹簧回弹
- **记账成功反馈**：`-¥12.50` / `+¥88.00` 数字从金额框向上飞出并淡出，「记一笔」按钮同步挤压回弹（支出红色 / 收入绿色）
- 以上全部只动 `transform / opacity`（合成属性），低配/关闭动效/减少动态偏好下自动降级或关闭
- `APP_VERSION` → `2026.12.25.40`，`sw.js` → `zhudan-pwa-v53`

### 2026-12-25 修复版（三十九）：修复日期选择面板「闪现即退」

- 日期 / 月份输入改为 **点击（click）后再打开面板**，不再在 `pointerdown` 里 `preventDefault + 打开`（避免「打开面板的那一次点按」的后续 click / 焦点事件落到遮罩上把面板立刻关掉，表现为“点了日期就闪退/无法选择”）
- 三个底部面板（选择 / 日期 / 月份）的遮罩点击增加 **450ms 冷却**：面板刚弹出的 0.45 秒内点遮罩不会关闭
- 日期 / 月份输入增加 `pointerup` 兜底（个别 WebView 不派发 click 时也能打开），并保留 Enter/空格 打开
- `setDate / setMonth` 写入与派发事件加 try/catch，任何异常都不会打断界面
- 选中日期 / 选择项不再向系统历史里多压一条记录（`getDepth` 排除 `.zd-sheet-mask`），返回键逻辑不受影响（返回仍能关掉面板）
- `APP_VERSION` → `2026.12.25.39`，`sw.js` → `zhudan-pwa-v52`

### 2026-12-25 修复版（三十八）：输入 / 选择 / 日期全面统一（zd-form）

- **数字键盘统一**：所有数字输入（金额 / 预算 / 还款 / 转账 / 分类预算 / 筛选金额 / 账日·还款日 1–31 / 周期金额 / 模板金额…）不再弹系统数字键盘，统一调起 App 自带底部数字键盘
  - 键盘按字段类型适配：金额显示 `¥` 与算式求值、整数字段（账日）自动取整并夹在 `min–max`、筛选金额允许 0；标题显示字段 placeholder
  - 每次按键实时派发 `input` 事件（筛选金额边输边过滤），完成时派发 `change`；`ZD_KP.bind/open/close` 对外可复用
- **下拉选择统一**：所有 `<select>`（账户 / 分类 / 周期 / 日期 / 账本转账 / 筛选 / 排序 / 智能识别分类…）改用与数字键盘同款的**底部选择面板**（当前项高亮打勾、超长列表自动滚动到选中项），彻底替换系统弹窗
- **日期 / 月份统一**：
  - `日期` 输入改为 App 风格**底部日历面板**：月历网格（今天描边 / 选中高亮）+ 上/下月 + 「今天 / 昨天 / 前天」快捷
  - 顶部「月份」选择改为**月份网格面板**：年份切换 + 本月 / 上月 / 下月快捷；`?tab` 月切换照常触发重绘
- **文字输入**：
  - 所有输入框 / 下拉 / 日期统一外观：同高 46px、16px 字号（防 iOS 聚焦缩放）、同圆角 16px、统一聚焦光环、下拉/日期自定义图标、占位符颜色统一
  - 手机端输入文字时，键盘上方出现**统一输入工具条**（字段名 + 清空 + 完成，随键盘高度贴合，`visualViewport` 定位）
  - 文本输入统一 `autocomplete/autocapitalize/autocorrect/spellcheck=off`、`enterkeyhint=done`，减少各系统键盘差异
  - 按主题深浅自动设置 `color-scheme`（`html[data-zd-dark]`），系统键盘 / 选区 / 滚动条跟随明暗
- 兼容：系统返回键可关闭任意面板（复用 `.modal-mask` 栈）；`?kb=1` 可强制显示输入工具条（桌面调试）
- `APP_VERSION` → `2026.12.25.38`，`sw.js` → `zhudan-pwa-v51`

### 2026-12-25 修复版（三十七）：流畅度专项（P0 减负 + P1 动效内核 + P2 自适应性能 + P3 皮肤分级）

- **P0 渲染减负**：
  - 卡片 / 明细列表 / 二级页栏 **取消 `backdrop-filter`**（只留 顶栏 / 底栏 / 弹窗 的玻璃模糊），卡面改半透明底色，GPU 模糊层从 51 个降到个位数
  - 液态 / 全息主题的「52px 模糊 + hue-rotate 无限转」改为**静态模糊 + 慢速 transform 旋转**（不再每帧重算全屏模糊）
  - 主按钮流光由动画 `left` 改为 `transform:translateX`；底部 Tab 图标去掉无限浮动；滚动中自动冻结背景装饰动画（`body.fx-scrolling`）
  - 手绘皮肤（art2）的星点闪烁 `tw` 在「均衡」档静态化、低档全冻结；古风皮肤雨/雾在均衡档静态化
- **P1 动效内核**：`zd-joy-js` 的幅度/时长统一读取 `ZD_PERF.scale()`（按性能档缩放 ×0.68~1），`--zd-sp*` 统一 spring 曲线；`window.ZD_PERF` 暴露 `scale()/level()/apply()`
- **P2 自适应性能模式**：
  - 新增外观页 **「性能模式」**：自动 / 流畅 / 均衡 / 全特效（`settings.perf`，默认自动）
  - 自动判定：`hardwareConcurrency / deviceMemory / prefers-reduced-motion` → `html[data-perf="low|mid|high"]`
  - 运行中帧率监测（2.5s 窗口）：FPS < 46 或长帧 > 20% 自动降一级并 toast 提示，结果写入 `zhudan_perf_auto_v1`，下次启动沿用；手动切换会清掉自动记录
  - 调试：`?perf=1` 显示 FPS/长帧/动画数 HUD；`?perf=low|mid|high` 临时强制档位
- **P3 皮肤重量分级**：轻（玻璃/古风/极简）→ 全动效；重（146 款手绘场景 + 古风氛围）→ 低档自动变为静态画面（保留配色与构图），想要全开选「全特效」即可
- 低档附加瘦身：去掉卡片反光伪元素、轻量阴影、入场动画改纯淡入、去掉点按光晕与进度条流光
- `APP_VERSION` → `2026.12.25.37`，`sw.js` → `zhudan-pwa-v50`

### 2026-12-25 修复版（三十六）：Q弹动效包 + 真正的 App 化

- **Q弹动效（新 `zd-joy-css` / `zd-joy-js`）**：
  - 按下压扁 → 松手果冻回弹（Web Animations API，按钮 / Tab / 键盘键 / 分类 / 列表项 / 日历格通用）
  - 切换 Tab 方向弹簧弹入（越界回弹）+ 卡片依次弹起；二级页滑入带回弹，卡片错峰
  - 弹窗下沉弹入、Toast 上弹晃动、Tab 选中果冻挤压、日历网格换月依次弹出、分类标签弹入、进度条弹性增长、FAB 图标浮动、金额变化弹跳
  - 动效强度新增第 4 档 **「Q弹」**（新用户默认），原本 关闭 / 标准 / 灵动 保留；`prefers-reduced-motion` 与「关闭」档自动静默
  - App 壳手感：禁选字 / 禁长按菜单 / 禁双击缩放 / 禁下拉刷新回弹（`overscroll-behavior`、`touch-action`、`-webkit-touch-callout`）
- **真正的 App 化**：
  - Manifest：新增 PNG 图标 `icon-192.png` / `icon-512.png` / `icon-maskable-512.png`（SVG 生成，maskable 留安全区）、`categories`、`launch_handler`、`orientation: portrait-primary`、`prefer_related_applications:false`
  - **长按桌面图标快捷方式**：记一笔（`?tab=home&act=add`，自动滚到金额框并聚焦）/ 本月统计（`?tab=stats`）/ 日历（`?tab=cal`），由 `zd-joy-js` 深链处理
  - **独立窗口启动闪屏**：🐷 弹跳 + 名称 + 进度条，约 0.7s 后放大淡出（仅 `display-mode: standalone` 或 `?splash=1`）
  - `theme-color` 随皮肤背景实时同步（独立 App 状态栏同色）；`apple-touch-icon`、`mobile-web-app-capable`、`application-name` 补齐
  - `sw.js` -> `zhudan-pwa-v49`（预缓存新图标）；`manifest.json?v=3`
- `APP_VERSION` → `2026.12.25.36`

### 2026-12-25 修复版（三十五）：数据兜底 · 明细检索 · CSV 账单导入 · 提醒与月报

- **数据兜底**：启动申请 `navigator.storage.persist()` 持久化存储；「数据与备份」显示 `storage.estimate()` 本地用量/配额与提醒；新增「分享备份」按钮（`navigator.share({files})`，不支持自动降级为下载）
- **明细检索**：全部明细页新增 账户筛选、金额区间（≥ / ≤）、排序（时间新→旧 / 旧→新 / 金额大→小 / 小→大，金额排序为平铺视图）、搜索支持金额；底部显示 支出 / 收入 / 结余 汇总
- **CSV 账单导入**：新增「导入账单 CSV」，支持 微信支付 / 支付宝 账单及通用 CSV（自动找表头、UTF-8/GBK 自动识别、¥ 与千分位、收/支→收入支出、交易关闭/不计收支跳过、按备注+金额+日期+类型去重、自动归类、可撤销）
- **提醒**：外观页新增「到期与预算提醒」开关（Notification 系统通知：周期账单到期、预算 80% / 超支，每日最多一次、打开应用时触发）、「震动反馈」开关、「字体大小」（小/标准/大，`zoom` 缩放）
- **月报画像**：统计页「分享成图」升级为月度画像（主题配色、收入/支出/结余概览、日均、分类 Top7 含占比、支持系统分享）
- **记账效率**：记住上次账户与分类；记一笔后出现「↺ 再来一笔」按钮（回填金额框）
- **性能**：`art2.js` 改为按需懒加载（默认液态玻璃/古风/极简不下载 93KB 手绘层）；`sw.js` 改为 stale-while-revalidate + 3.5s 网络超时（弱网首屏秒开）
- `APP_VERSION` → `2026.12.25.35`，`sw.js` → `zhudan-pwa-v48`

### 2026-12-25 修复版（三十四）：146 款手绘场景 + 独立动效（art2.js）

- 新增 `art2.js`（约 93KB）：每款皮肤一套独立手绘 SVG 构图（`#zdFx` 层，仅渲染当前皮肤），风格参照墨竹清风
  - 星舰/暗夜/自然/四季/节日/复古/材质/织物/数字/奇材/潮流/纹样/幻彩/画派/建筑/光影/手账/潮流肌理/大师画作/高级质感/氛围/触感/霓虹/卡通/织造 共 146 款
  - 每款独立元素：如 星舰（船体+舷窗+推进器）、量子（原子轨道）、赛博（霓虹楼群）、深空舱（舷窗+警示灯）、深海（水母+气泡）、狮子暗夜（鬃毛放射）、极光（极光带+松林）、沙丘（沙丘+骆驼）、圣诞（圣诞树+礼物）、万圣（幽灵+南瓜+蝙蝠）、元宵（灯笼串+河灯）、街机（像素怪+摇杆）、磁带（磁带+电平条）、拉丝金属（拉丝+高光带）、大理石（纹路+反光片）、水磨石（彩粒）、胡桃木（年轮）、粗陶（陶罐+麦穗）、亚麻（晾布）、牛仔（口袋缝线）、宣纸（卷轴+毛笔+印章）、CRT（显示器+扫描线）、像素（像素心+方块地面）、电子墨水（阅读器）、黑曜石（晶块+涟漪）、熔岩（火山+岩浆）、冰晶（六方晶体）、苔藓石（叠石）、孟菲斯（几何散点）、蒸汽波（条纹太阳+椰树+网格）、窗棂/青海波/漫画网点/雪花/迷彩/电路/雨夜、斑马/豹纹/扎染/万花筒/阿兹特克/人字波纹/星河/霓虹网格、包豪斯/蒙德里安/波普/浮世绘、装饰艺术/蓝图/玻璃砖/粗野、极光流彩/晚霞/荧光海/晨光、手账/便利贴/黑板/蓝晒、黏土/新拟态/镭射/VHS、梵高星空/呐喊/向日葵/睡莲/金箔/神奈川/日出印象/罂粟花田、丝绸/丝绒/珐琅/玛瑙/玫瑰金/石墨/祖母绿/蓝宝石/欧泊/古铜/云玉/黑金、晨曦/暮色/烟雨/柔光/玫瑰暮/深海/烛光/冰川、麂皮/帆布/软木/板岩/紫铜/米纸/灰烬/盐白、8 色霓虹（心形/波浪/闪电/酒杯/星球/星星/雨云/立方体）、熊猫/小熊/兔子/猫咪/企鹅/狐狸、海浪/星点/爱心/菱格/蜂巢/叶脉/彩纸/云朵
  - 动效：`fa` 飘落、`fl` 浮动、`dr` 漂移、`sw` 摇摆、`tw` 闪烁、`br` 呼吸、`sp/spr` 旋转、`fk` 闪烁、`bl` 横向飞舞、`wv` 波动、`bm` 光束、`sc` 扫描、`pu` 脉冲，均带 `--d/--dl` 个性时长
- `index.html`：`zd-art2-css` 动画库 + `<script src="./art2.js">` + `applySettings()` 末尾 `window.ZD_FX(s.theme)` 钩子
- `sw.js`：预缓存加入 `art2.js`，`CACHE_NAME` → `zhudan-pwa-v47`
- 排除：液态玻璃 6 款、东方古风 6 款（墨竹清风沿用 `#zdGf`）、极简主义 9 款
- `APP_VERSION` → `2026.12.25.34`

### 2026-12-25 修复版（三十三）：墨竹清风恢复手绘竹 + 飘落竹叶版

- `zd-craft-life-css`：`#zdGf{display:none!important}` 改为 `html:not([data-theme="inkbamboo"]) #zdGf{display:none!important}`，墨竹清风重新显示 `#zdGf .gf-bamboo`（右上墨竹 SVG）与 `#zdGf .gf-leaves`（9 片飘落竹叶动画 `gfLeaf`）
- 删除本批新增的 `html[data-theme="inkbamboo"] .ambient / ::after` 两条规则，恢复旧版底色与 `--page-mat` 质感；其余 5 款古风仍用新氛围层
- `APP_VERSION` → `2026.12.25.33`，`sw.js` → `zhudan-pwa-v46`

### 2026-12-25 修复版（三十二）：移除满色块卡片角标

- `patterns.js` 中 23 套满色块手绘场景（ZD_ART）全部清空，`window.ZD_ART = {}` 兼容保留
- `index.html`：`applySettings()` 中 ZD_ART 角标分支删除，`data-mat` 判定同步去掉 ZD_ART 项；角标只保留 `THEME_SHAPE` 的淡色线条几何（stroke 透明 .2），不再出现红墙/大门等大色块压住金额文字
- `APP_VERSION` → `2026.12.25.32`，`sw.js` → `zhudan-pwa-v45`

### 2026-12-25 修复版（三十一）：东方古风重做 + 织物/数字/奇材/潮流 21 款氛围层

- `zd-craft-life-css`：`#zdGf{display:none!important}` 隐藏旧手绘层，全部改为氛围层实现
  - 东方古风重做：墨竹清风（右上**墨竹 SVG** + 宣纸纤维）、朱砂宫墙（夯土纹 + 云纹同心圈 + 朱砂晕）、青瓷烟雨（**开片裂纹 SVG** + 雨丝 + 釉光）、松烟徽墨（墨晕椭圆 + 宣纸 + 墨尘）、敦煌沙金（**卷草纹 SVG** + 沙砾 + 金粉微光）、旧纸墨痕（折痕 + 墨点 + 暗角）
  - 织物：亚麻（双向 4px 编织）、牛仔（58° 斜纹 + 水洗泛白 + 棉结）、宣纸（纤维 + 帘纹）、硫酸纸（磨砂颗粒 + 漫反射）
  - 数字复古：CRT（扫描线 + 暗角 + 荧光绿光晕）、8-bit（8px 像素网格 + 色块光斑）、霓虹扫描（斜向双色光带 + 网格 + 光斑）、电子墨水（低对比噪点）
  - 自然奇材：黑曜石（蓝紫彩晕 + **冷凝玻璃纹 SVG**）、星沙（星云 + 三层星粒）、冰晶（**放射冰裂 SVG** + 霜粒）、熔岩（**橙红裂纹 SVG** 底部渐隐 + 火光 + 岩粒）、苔藓石（岩粒 + 苔斑 + 湿润绿光）
  - 潮流：孟菲斯（圆点/方块/短线低饱和撞色几何）、蒸汽波（玫红青蓝霓虹 + 底部透视网格）
- `APP_VERSION` → `2026.12.25.31`，`sw.js` → `zhudan-pwa-v44`

### 2026-12-25 修复版（三十）：自然/四季/节日/复古/材质共 22 款氛围层

- `zd-nature-life-css`：按提示词为 22 款加「多段渐变底 + 纹理/光晕层 + 局部 `::after` 图案」
  - 自然大地：苔原青苔（苔斑+草影）、沙丘暖阳（沙纹+暖金光晕）、旧皮本册（皮革颗粒+纤维）、日落熔金（橙金柔光+云霞）、极光森林（青蓝紫极光+底部林木剪影）
  - 四季：春日樱草（粉光+嫩草）、夏日海盐（海面波纹+泡沫点）、秋日枫糖（焦糖光+枫叶虚影）、冬日雪松（雪粒+淡蓝光晕）
  - 节日：圣诞夜（雪花+红绿光）、新春红金（祥云纹+红金晕）、万圣夜（右上**蛛网** SVG + 橙紫光）、元宵灯会（暖橙光斑+顶部**烟花**锥形纹）
  - 复古：拍立得（胶片颗粒+印刷网点+暗角+扫描线）、老电影（横向遮罩+颗粒+划痕）、街机时代（青/玫红霓虹网格）、磁带年代（磁带条纹+底部**音频波形** SVG）
  - 材质：拉丝金属（横向拉丝+斜向高光带）、胡桃木纹（年轮同心纹+蜡光）、大理石（斜向墨纹+玻璃反光）、水磨石（四色石粒平铺）、粗陶（陶土颗粒+手捏纹）
- `APP_VERSION` → `2026.12.25.30`，`sw.js` → `zhudan-pwa-v43`

### 2026-12-25 修复版（二十九）：星舰科幻 5 款 + 暗夜质感（新增狮子暗夜）氛围重做

- `zd-scifi-night-css`：全部改用「多段渐变背景 + `.ambient` 星点/网格/光束层 + `::before/::after` 氛围层」
  - 星舰深蓝：暗蓝渐变 + 4 组细碎星点 + 弧形星轨（.ambient::before）+ 右侧半透明仪表线框 SVG（::after）
  - 量子紫光：紫→蓝黑渐变 + 双层弥散波纹（repeating-radial）+ 网格光晕（mask 渐隐）
  - 赛博霓虹：深灰黑 + 水平扫描线 + 细网格 + 红/青蓝零星柔光斑
  - 深空舱：暗灰蓝 + 行星圆弧 + 虚线圈仪表暗纹 + 暖橙柔光
  - 深海夜蓝：蓝→墨绿渐变 + 斜向光束 + 气泡点 + 水波
- 暗夜质感：曜石黑金（暗金细线+金点）、墨林夜色（叠层林影+冷绿光）、蒸汽褐调（暖棕光晕+蒸汽线）、午夜靛蓝（冷靛光+网格）、**新增「狮子暗夜」**（暗金/墨蓝叠压 + 径向鬃毛纹理，`::after` repeating-conic-gradient）
- `APP_VERSION` → `2026.12.25.29`，`sw.js` → `zhudan-pwa-v42`

### 2026-12-25 修复版（二十八）：东方古风 6 款整体重做（手绘装饰层）

- 新增固定装饰层 `#zdGf`（`zd-guofeng-fx` + `zd-guofeng-fx-css`），按主题显示：
  - **墨竹清风**：右上角手绘竹枝（竹竿弧线+6 片竹叶笔触）从卡片后方伸出；全屏 9 片落叶不规则飘落（不同速度/延迟/大小）
  - **朱砂宫墙**：页面最上方 46px 手绘屋檐（瓦当圆 + 滴水瓦三角 + 绿瓦当带），`body` 让出 46px；底部导航改为灰砖墙体（横向砖缝 + 顶沿高光，文字米白/选中金）
  - **青瓷烟雨**：同样带屋檐，并叠加 102° 细雨丝动画 + 两大团薄雾缓慢漂移
  - **松烟徽墨**：卡片去纹样保持素雅，左侧一缕青烟（模糊 SVG）缓慢上升摆动
  - **敦煌沙金**：页面底部沙丘剪影 + 日轮，全屏金色微尘闪烁
  - **旧纸墨痕**：整体重绘成宣纸 —— 宋体字、纸黄底、细颗粒宣纸纹、卡片做旧边框 + 硬角 6px、按钮方角
- `APP_VERSION` → `2026.12.25.28`，`sw.js` → `zhudan-pwa-v41`

### 2026-12-25 修复版（二十七）：液态极光/全息幻彩多段渐变 + 霜白玻璃雾面磨砂

- **液态极光 `liquid`**：页面背景换成 8 段极光渐变（蓝→靛→紫→粉→青→绿→琥珀），卡片用 7 段珍珠白→淡紫渐变；`.ambient::after` 加一层 6 色 `conic-gradient` 极光并缓慢 `hue-rotate` 流光
- **全息幻彩 `hologram`**：8 段全息虹彩（紫/青/黄/绿/粉/蓝白）背景 + 7 段虹彩卡片；`::after` 6 色圆锥渐变（不同起点）形成镭射反射
- **霜白玻璃 `frost`**：`backdrop-filter` 提到 `blur(36px) saturate(105%)`、表面透明度降到 .56/.7，页面叠一层 4px 细颗粒霜点，整体是雾面磨砂而非通透玻璃
- `APP_VERSION` → `2026.12.25.27`，`sw.js` → `zhudan-pwa-v40`

### 2026-12-25 修复版（二十六）：图案改为卡片右下角小角标（不再铺满）

- 新增 `zd-art-corner-css`：`html[data-mat="1"]` 下，插画/纹样只作为**卡片与弹窗右下角 72px 的小角标**（`no-repeat`、`right 10px bottom 8px`），卡片底色仍是干净的渐变；顶栏/底栏/二级页栏不再铺图案
- `applySettings` 生成插画时加上 `opacity:.55`，并按原图比例算角标宽高
- `APP_VERSION` → `2026.12.25.26`，`sw.js` → `zhudan-pwa-v39`

### 2026-12-25 修复版（二十五）：极简主义收纳纯色皮肤 + 13 幅具象插画

- 「柔光糖系」6 款纯色（暖阳奶油/薄荷微风/樱花粉雾/抹茶青岚/蜜桃乌龙/香芋暮光）并入「**极简主义**」，该系列一律不加底纹（纯色/渐变），`applySettings` 跳过纹样并关闭 `data-mat`
- `patterns.js` 新增 13 幅具象插画：朱砂宫墙（宫墙+门钉）、敦煌沙金（沙丘+日轮+飘带）、星舰深蓝（行星环+火箭）、量子紫光（原子轨道）、赛博霓虹（霓虹天际线）、深海夜蓝（鲸+浪）、墨林夜色（松林+月）、蒸汽褐调（齿轮+蒸汽）、梅子暗夜（梅枝+花）、极光森林（极光带+林线）、秋日枫糖（枫叶）、老电影（胶片）、街机时代（像素外星人）——共 23 幅插画
- `APP_VERSION` → `2026.12.25.25`，`sw.js` → `zhudan-pwa-v38`

### 2026-12-25 修复版（24）：独立图案文件 `patterns.js` + 10 幅手绘插画

- 新增 `patterns.js`（独立文件，`index.html` 用 `<script src="./patterns.js">` 引入，SW 已预缓存）：`window.ZD_ART` 存放手绘 SVG 插画
- 首批 10 幅：梵高·星空（漩涡+星月+丝柏+村庄）、蒙克·呐喊、梵高·向日葵、莫奈·睡莲、克林姆特·金箔、北斋·神奈川浪、万圣节（**南瓜头**+月亮+蝙蝠）、圣诞（**铃铛**+冬青+雪花）、新春（金铜钱+鞭炮）、元宵灯会（灯笼）
- `applySettings()` 优先用 `ZD_ART[theme]` 的原画纹理（自带配色），其余皮肤继续用 `THEME_SHAPE` 按主色生成的几何纹
- `sw.js` 缓存版本 `v36 → v37`（ASSETS 加 `./patterns.js`），`APP_VERSION` → `2026.12.25.24`

### 2026-12-25 修复版（二十三）：每一款皮肤独立纹样（运行时按主题主色生成 SVG）

- 新增 `PAT`（50 种手绘 SVG 图案：竹、浪、青海波、花瓣、星、月、云、砖、格纹、斑马纹/豹点、扎染、胡桃木、大理石、拉丝金属、霓虹斜纹、灯光、雪花…）与 `THEME_SHAPE`（**166 款皮肤逐一映射**，按名字语义对应）
- `applySettings()` 按当前皮肤主色（`colors[1]`）实时生成 `--mat-img` 内联变量，图案颜色与主题一致；自定义暗纹（皮肤工坊）仍优先
- `APP_VERSION` → `2026.12.25.23`，`sw.js` → `zhudan-pwa-v36`

### 2026-12-25 修复版（二十二）：每个系列自带图标集与背景纹样

- 去掉皮肤检索的「换图标 / 纹样」两个分类；修复筛选态 `.filter-skins` 在网格里只占一列导致的错位（`grid-column:1/-1`）
- **每个系列自带背景纹样**（`html[data-series]` → `--mat-img`）：玻璃=斜向光带、柔光=圆点、东方古风=**竹叶**、科幻=网格、暗夜=星点、自然=叶片、四季=花瓣、极简=微点、节日=彩纸、复古=网点、画作=笔触、纹样图鉴=小圆点
- **图标集按系列自动切换**：新增 9 套图标（ink/inknight/sweet/leaf/season/retro/tech/party/art），映射：东方古风→墨韵、暗夜→夜色、柔光→甜点、自然→田园、四季→时令、复古→怀旧、科幻→科技、节日→派对、画作→艺术；卡通/霓虹保持原样
- `APP_VERSION` → `2026.12.25.22`，`sw.js` → `zhudan-pwa-v35`

### 2026-12-25 修复版（二十一）：流畅度 F5 / F6 / F7

- **F5 渲染合帧**：`renderAll()` 改为 `requestAnimationFrame` 合并（一帧内多次调用只渲染一次），内部实现改名 `_renderAllNow()`
- **F6 手机省电**：粗指针（触摸设备）不再跑 `pointermove` 高光追踪；≤520px 时 `backdrop-filter` 从 24px/185% 降到 14px/160%
- **F7 长列表懒渲染**：`.day-group` 加 `content-visibility:auto` + `contain-intrinsic-size:auto 140px`，滚动外分组不参与布局绘制
- `APP_VERSION` → `2026.12.25.21`，`sw.js` → `zhudan-pwa-v34`

### 2026-12-25 修复版（二十）：自绘 SVG 纹样系列 + 皮肤检索新增「换图标 / 纹样」分类

- 新增「纹样织造」系列 8 款：海浪纹、星点金、小心心、菱格、蜂巢、叶脉、彩纸屑、云朵（用内联 SVG data URI 作为 `--mat-img`，卡片/顶栏/底栏会铺上图案）
- 皮肤检索新增两个分类：「**换图标**」（卡通乐园 + 霓虹夜色，共 14 款）与「**纹样**」（纹样织造 8 款）
- `APP_VERSION` → `2026.12.25.20`，`sw.js` → `zhudan-pwa-v33`

### 2026-12-25 修复版（十九）：皮肤系列页重排 + 图标集随皮肤切换 + 列表免重绘（F2）

- 皮肤系列页改为 **两列网格卡片**（去掉描述与箭头，右上角显示款数），页面长度约减半
- 系列行不再参与交错动画、去掉 `backdrop-filter`，并强制 `opacity:1 / animation:none`，修复偶发「整行空白但能点」的渲染问题
- 新增**图标集**：卡通系列（`st:cartoon`）分类图标自动换成 🍰🚌🧸🎠…，霓虹系列（`neon*`）换成 🍥🚀💠🛍️…；其他皮肤保持默认图标
- 全部明细列表（`#list`）加入签名比对，内容没变时不再重建 DOM
- `APP_VERSION` → `2026.12.25.19`，`sw.js` → `zhudan-pwa-v32`

### 2026-12-25 修复版（十八）：周期条目排版修正 + 流畅度（F1）

- 周期账单条目布局：右侧 4 个按钮换到第二行右对齐；名称/摘要单行省略，不再被挤成竖排
- 移除旧 `#zdBackBtn` 脚本的观察器与 800ms 定时器（已被 `#zdFab` 取代）；调试框的「连点品牌区 5 次」开关移到 `zd-fab-back`
- 悬浮返回按钮的兜底 `setInterval` 由 800ms 放宽到 1500ms
- 首屏淡入（F3）：`.app/.tabbar` 在脚本就绪后 0.26s 淡入，减少冷启动/文档哨兵跳转的闪烁感
- `APP_VERSION` → `2026.12.25.18`，`sw.js` → `zhudan-pwa-v31`

### 2026-12-25 修复版（十七）：IndexedDB 兜底备份（B3）

- `saveDB()` 每次保存后 800ms 防抖写一份 JSON 到 IndexedDB（`zhudan_idb / kv / db`），localStorage 仍是主存储
- 数据页新增「从本机兜底备份恢复」按钮；若 localStorage 里没有记录但 IndexedDB 有，会弹 toast 提示一键恢复
- `APP_VERSION` → `2026.12.25.17`，`sw.js` → `zhudan-pwa-v30`

### 2026-12-25 修复版（十六）：按钮风格系统 + 卡通系列皮肤

- 外观页新增「按钮风格」：自动 / 卡通 / 像素 / 霓虹 / 拟物 / 线稿，写入 `html[data-style]`
  - 卡通：粗描边+硬投影+按压下沉+徽标摇摆动画
  - 像素：直角、等宽字体、像素投影、隐藏高光
  - 霓虹：主色描边+内外发光
  - 拟物：内高光+底部暗边+按压凹陷
  - 线稿：透明底+单色描边
- 新增「卡通乐园」系列 6 款：熊猫 / 小熊 / 兔子 / 猫咪 / 企鹅 / 狐狸（默认自动套用卡通风格）
- `APP_VERSION` → `2026.12.25.16`，`sw.js` → `zhudan-pwa-v29`

### 2026-12-25 修复版（十五）：顶部年月不裁切 / 周期徽标对齐 / 账本间转账

- 顶栏月份输入加宽到 104px、数字等宽、隐藏多余内边距，`2026年12月` 不再被裁掉「月」
- `.rec-badge` / `.account-tag` 改为 flex 居中 + 固定 18px 高，`每月 8 号` 显示整齐；文案统一为 `每月 8 号`
- 账本管理新增「账本间转账」：转出记支出、转入记收入，两本各记一笔
- `APP_VERSION` → `2026.12.25.15`，`sw.js` → `zhudan-pwa-v28`

### 2026-12-25 修复版（十四）：快照列表 / 首次引导 / 自检页

- 自动快照改为列表展示（时间 + 账本数/笔数），每条可单独恢复
- 首次使用弹出 3 步引导（`localStorage.zd_onboard` 记住，只弹一次）
- 新增自检：`?test=1` 打开会在页面上跑 12 条断言（金额计算、日期校验、智能识别、normalize、皮肤数量），标题显示 ALL PASS / HAS FAIL
- `APP_VERSION` → `2026.12.25.14`，`sw.js` → `zhudan-pwa-v27`

### 2026-12-25 修复版（十三）：统计增强 + 合并导入/单账本导出

- 统计页新增 月 / 周（近 7 天）/ 年 切换；「分享成图」把当前统计渲染成 720×900 PNG
- 数据页新增「导出当前账本」（`{book:{name,icon,data}}`）与「合并导入」（按 id 去重合并账本/记录，不覆盖现有数据）
- `APP_VERSION` → `2026.12.25.13`，`sw.js` → `zhudan-pwa-v26`

### 2026-12-25 修复版（十二）：键盘长按连删 + 周期账单编辑/跳过 + 动效档位 + 桌面双栏 + 霓虹光效

- 金额键盘长按 ⌫ 每 110ms 连删
- 周期账单：点条目主体载入表单可编辑（保存修改）、新增「跳过」本期按钮
- 外观页新增「动效强度」关闭 / 标准 / 灵动（`html[data-motion]`）
- ≥900px 桌面端：应用宽度 920px、底栏居中 640px、分类 5 列
- 霓虹系列皮肤：卡片/顶栏/底栏/徽标加 accent 光晕
- `APP_VERSION` → `2026.12.25.12`，`sw.js` → `zhudan-pwa-v25`

### 2026-12-25 修复版（十一）：首页明细收进二级页 + 周期账单自动入账 + 错误记录

- 首页「账目明细」只显示本月最近 4 条，点「查看全部明细 ›」进二级页 `subList`（搜索、筛选、全部月份全在这里）
- 周期账单新增「自动:开/关」：开启后到期会在 `renderAll` 时自动入账一次（写 `lastDone` 防重复）
- 全局 `error` 事件记录到 `localStorage.zd_err`（最近 20 条），「我的」页版本号下方会显示最近一条
- `APP_VERSION` → `2026.12.25.11`，`sw.js` → `zhudan-pwa-v24`

### 2026-12-25 修复版（十）：信用账户还款日提醒 + 皮肤工坊

- 先用后付账户可填「账日 / 还日」（1~31），首页「下月待还」会显示 `· 今天还款` / `· N 天后还`
- 外观页新增「自定义背景」色板与「暗纹纹理」（无/细纹/点阵/网格），与任意皮肤叠加；恢复按钮、`--mat-img` 内联变量随主题切换自动清理
- `APP_VERSION` → `2026.12.25.10`，`sw.js` → `zhudan-pwa-v23`

### 2026-12-25 修复版（九）：体验细节（更新提示/跨月搜索/预算沿用/渲染优化）

- 新版本就绪时（SW `controllerchange`）弹 toast「发现新版本 · 立即更新」，一键刷新
- 搜索框有内容时**跨全部月份**检索（不局限当前月），清空后回到当月
- 打开预算弹窗时，当月未设预算会自动带入**上个月**的预算值
- 列表项加 `contain:layout paint`，滚动渲染更省
- `APP_VERSION` → `2026.12.25.9`，`sw.js` → `zhudan-pwa-v22`

### 2026-12-25 修复版（八）：再加 24 款皮肤（氛围光感 / 触感材质 / 霓虹夜色）

- 新增 3 个系列共 24 款：氛围光感（晨曦、暮色、烟雨、柔光、玫瑰暮、深海、烛光、冰川）、触感材质（麂皮、帆布、软木、板岩、紫铜、米纸、灰烬、盐白）、霓虹夜色（粉/青/绿/琥珀/紫/红/蓝/白 8 色霓虹）
- 主题新增 `mat:1` 标记，`applySettings` 会写 `html[data-mat]`；`zd-mat2-css` 用 `html[data-mat="1"]` 统一套用纹理、高光与光球强度，新皮肤无需再改选择器
- `APP_VERSION` → `2026.12.25.8`，`sw.js` → `zhudan-pwa-v21`

### 2026-12-25 修复版（七）：新增「高级质感」系列 12 款皮肤 + 页面打磨

- 新增系列 `luxe / 高级质感`：香槟缎面、墨蓝丝绒、珐琅白瓷、黑玛瑙、玫瑰金、石墨钛、祖母绿、蓝宝石、欧泊幻彩、古铜、云玉、黑金（各带 `--mat-img` 纹理、高光、光球强度）
- 页面打磨：卡片加内边距与圆角、区块标题字号/字距、菜单行/弹窗按钮加大点击区、分类按钮与模板 chip 更舒展、进度条加粗、底栏投影、阴影更柔
- `APP_VERSION` → `2026.12.25.7`，`sw.js` → `zhudan-pwa-v20`

### 2026-12-25 修复版（六）：全新的页内返回按钮 + 动效打磨

- 新增悬浮返回按钮 `#zdFab`：渐隐+回弹入场、按下回弹、长按 0.56s 直接回首页、`右边缘左滑` 也能返回上一级；旧的 `#zdBackBtn` 隐藏
- 动效：二级页/弹窗/卡片/按钮统一弹性缓动，底栏选中回弹、toast 过渡、`scroll-behavior:smooth`，并遵循 `prefers-reduced-motion`
- `APP_VERSION` → `2026.12.25.6`，`sw.js` → `zhudan-pwa-v19`

### 2026-12-25 修复版（五）：刷新后无手势也拦住侧滑

- 现象：刷新后**不点任何东西**直接侧滑仍会退出（点过一下则正常）
- 原因：加载时补的哨兵无手势 → 被浏览器当“可跳过”，此时历史里本页下面没有可停留的条目
- 修复：`<head>` 里新增文档级哨兵脚本 `zd-doc-guard`——每个会话首次进入时用一次真实导航（`?g=1`）把自己再压一层，历史里本页下方永远有一个**真实导航条目**，刷新后侧滑最差也只会落回本页
- `APP_VERSION` → `2026.12.25.5`，`sw.js` → `zhudan-pwa-v18`

### 2026-12-25 修复版（四）：我的页显示版本号

- 「我的」页底部新增版本号 `v2026.12.25.4` 与「检查更新」按钮（更新 SW、清 `zhudan-pwa-*` 旧缓存后重新加载；离线时给出提示）
- 调试探针日志里也会记一行 `版本 v…`，方便对着截图看手机上是哪一版
- Service Worker 缓存版本 `v16 → v17`

### 2026-12-25 修复版（二）：刷新后侧滑返回直接退回桌面

- 现象：在任意页面刷新后，用系统「侧滑返回」会一次性跳过所有历史条目，直接退出 PWA 回到桌面
- 原因：刷新 / 冷启动时，脚本在没有用户手势的情况下调用了 `history.replaceState()` 和一批 `history.pushState()`。浏览器（Chrome / Android 的 History Manipulation Intervention 等）会把这类条目标记为「可跳过」，系统侧滑返回时一路跳过；而 `replaceState` 连本页的入口条目也改写了，跳过就继续越过本页 → 退回桌面
- 修复：
  - 不再在加载时 `replaceState` 当前条目（入口条目保持浏览器原生创建，不会被跳过）
  - 移除刷新后批量 `pushState` 的哨兵堆栈，只补一条哨兵
  - 每次处理 `popstate` 后都重新补哨兵，保证当前位置永远「有上一格可退」
  - 去掉按 hash 的 `view` 历史条目（之前切一个 tab 会 push 两条，需要退两次才回首页），改为「一层一条」由层数同步产生
- Service Worker 缓存版本 `v14 → v15`

### 2026-12-25 修复版（三）：旧条目仍被跳过 → 手势补哨兵

- 现象：更新后仍有概率在刷新 / 重进后侧滑直接离开（日志里 `pushState OK` 后直接 `pagehide`，没有 `popstate`）
- 原因：页面加载时补的哨兵没有用户手势，浏览器会把它标记为可跳过；如果当前条目此前也被旧版本的 `replaceState` 标记过，侧滑就会把两条一起跳过
- 修复：新增 `guardStale` 状态——加载 / `popstate` 里补的哨兵记为“无手势”；一旦用户有手势（`pointerup / touchend / click / keydown`），立刻再压一条**带手势**的哨兵，侧滑返回时会落在它上面而不是越界
- Service Worker 缓存版本 `v15 → v16`

### 2026-12-25 修复版

- 修复「卡片圆角」设置无法保存：`normalizeDB()` 的取值白名单与实际值（`sharp / std / soft`）不一致，导致每次保存都被重置为标准圆角
- 修复「我的 → 安装到手机桌面」行：`<button>` 内嵌套 `<button>` 属于非法结构，浏览器会提前闭合外层按钮，导致「安装」按钮脱离该行；外层改为 `div[role=button]` 并补充键盘回车 / 空格支持
- 修复存储空间不足时保存直接失败：现在会先丢弃自动快照再重试一次，仍失败才提示「请导出备份」
- 修复「清空全部数据」按钮的空数据判断恒为假（`!activeBook()` 永远不成立），空账本也会弹确认框
- 修复「导出 JSON」在`当前账本`为空时被拦截：现在只要任意账本有记录就允许导出（导出内容是全部账本）
- 导入 / 历史数据中的周期账单补齐字段（`enabled` 默认 `true`、`day` / `cycle` / `amount` 规范化），避免早先版本的周期账单导入后永不触发
- 移除 `switchTab()` 里引用不可见函数 `getDepth()` 的死代码（每次切 tab 都会抛 `ReferenceError` 并被 `try` 静默吞掉）
- 移除指向不存在文件的 `icon-192.png` / `apple-touch-icon.png` 引用（避免 404）
- 调试探针 `zd-bg-probe` 改为按需开启（`?debug=1` 或 `localStorage.zd_debug='1'`），默认不再向 `localStorage` 写调试日志
- Service Worker 缓存版本 `v13 → v14`，保证已安装用户拿到更新后的页面
