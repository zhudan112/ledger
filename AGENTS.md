# AGENTS.md — 改这个仓库的约定

给协作者（人和 AI 助手）看的落地规则。**读完再动手。**

## 1. 代码长什么样

- `index.html` 是**单文件应用**：所有 CSS 写在 `<style id="xxx-css">` 块里，所有 JS 写在 `<script id="xxx-js">` 块里，按「功能包」分组（`zd-joy-css` / `zd-fluid-css` / `zd-smooth-css` / `zd-motion-v59-css` …）。
- 样式**后写的覆盖先写的**（同名选择器 + 相同特异性时）。改视觉前先确认有没有更靠后的同名规则（例如 `.sub-page` 在 4 处被定义过，只有带 `!important` 的那条真正生效）。
- 不要引入构建工具、框架、包管理器。新增资源只能是独立文件（如 `art2.js`）并按需加载。
- 新增 JS 一律 `try{…}catch(e){}` 包住非关键逻辑：这是个人记账工具，**一个花哨功能出错不能把记账搞挂**。

## 2. 改完必须做的三件事

1. **改版本号两处**：`index.html` 的 `const APP_VERSION='…'` 与 `sw.js` 的 `CACHE_NAME`（`zhudan-pwa-vNN` 顺延 +1），否则已安装用户拿不到更新。
2. **跑自检**：`powershell -ExecutionPolicy Bypass -File tools\run-test.ps1`，必须 `TEST ALL PASS (N)`；新增功能**要加断言**（在 `index.html` 的 `<script id="zd-selftest">` 里，用 `ok('名字', 条件)`）。
3. **写日志**：在 `CHANGELOG.md` 顶部加一条（格式照着已有条目：`### YYYY-MM-DD 修复版（序号）：一句话标题`，下面按「改了什么 / 为什么 / 怎么验」分小节）；README 的「更新日志」只保留最近一条摘要。

提交信息沿用 `fix(web): vNN 一句话` / `feat(web): vNN …` / `style(web): vNN …`，正文写清「为什么」。

## 3. 动效规范（v59 起生效）

不要凭手感临时写时长和曲线，用这四个 token：

| token | 曲线 | 用在哪 |
|---|---|---|
| `--zd-sp` | `cubic-bezier(.2,0,0,1)` M3 emphasized decelerate | 弹窗、卡片、页面主体入场 |
| `--zd-sp2` | `cubic-bezier(.22,1,.36,1)` 强减速 | 列表项、子元素 |
| `--zd-sp3` | `cubic-bezier(.16,1,.3,1)` 最快减速 | 整页位移（二级页、换 tab） |
| `--zd-pop` | `cubic-bezier(.34,1.56,.64,1)` **有过冲** | 只给 ≤48px 的小元素（tab 图标、徽标） |

硬规则：

- **只动 `transform` / `opacity`**。不要动 `width/height/top/left/box-shadow/filter/background-position`（`zdHue`、`fxBtnSheen` 这类历史遗留，改的时候顺手换掉）。
- 入场**一律单调减速、带初速度**；不要 `ease-in-out`（从静止加速 = 「顿一下」），不要在大面积元素上用 `--zd-pop`（过冲 = 蹦跳，不是流水）。
- 时长只用四档附近：**70ms**（按压到位）/ **180–200ms**（松手回弹）/ **260–340ms**（卡片、列表、弹窗）/ **300ms**（整页位移）。超过 400ms 的动画视为 bug。
- 错峰（stagger）每项 ≤20ms、封顶 ≤6 项。
- 换 tab：**旧页立刻 `hidden`，绝不留在层叠里做离场动画**（v59 试过「旧页跟着滑出去」，结果新页比旧页矮时旧页会从空白处透出来，像压了一层残影 —— v60 已删）。只让新页入场：`zd-vin-l/r/s`（淡入 + 10px 微移，前 60% 补满不透明度），卡片错峰交给 `.zd-kin` 一条规则。自检里有 `换 tab 旧页立即隐藏(无残影)` 断言会真调 `switchTab` 校验，别绕过它。
- 新增 `infinite` 动画要极其克制：现在全站常驻无限动画已经很多了，能静态图就静态图。壳里/低配下的降级规则在 `zd-smooth-css`，新动画记得加进去。

## 4. 性能红线

- 不要新增 `backdrop-filter`（每帧要抓背后内容重算模糊，是最贵的一项）。
- 不要给列表项加 `box-shadow`、`will-change`、逐元素入场动画（长列表会直接掉帧）。
- 交互里不要读写布局（`offsetWidth` / `getBoundingClientRect`）后立刻改样式；确实需要就接受一次，别放进循环。
- `renderAll()` 已经是 rAF 合并过的整页重绘，1500 条记录实测 <1ms；**性能问题先怀疑合成层（动画/模糊/阴影数量），不要先怀疑 JS**。
- 想量化就用现成的：设置里打开 HUD（`localStorage.zd_hud='1'`），它会显示 FPS / 帧时间 / 长帧 / 在跑动画数 / 模式 / 切页·明细·换肤耗时。

## 5. 隐私红线

**任何把金额渲染到界面上的地方，必须走 `fmtMask()`（或 `fmtShort()`）而不是 `fmt()`。** `fmt()` 只允许用在：输入框、键盘算式、智能识别预览、以及 `fmtMask` 自己的内部实现。

新增金额展示位置时，同时更新 `PRIVACY.md` 的「隐私模式覆盖哪些地方」清单。

## 6. 数据与「撤销」

- 数据都在 `DB`（`localStorage['ledger_db_v9']`），改完必须 `saveDB()`；结构变更要在 `normalizeDB()` 里补默认值，保证旧数据能升级。
- **破坏性操作必须给「撤销」**：`toast(消息, '撤销', 回调)`（提示条 4.2 秒可点）。删除、批量入账、批量导入都算。
- 撤销回调里不要再触发同一批破坏性动作（例如撤销「周期账单自动入账」时**不要**把 `lastDone` 回滚，否则下一次 `renderAll` 又会自动记一遍）。
- 自动入账、到期提醒这类幂等逻辑要有「今天已处理」标记，避免每次渲染重复执行。

## 7. 图标

`icon.svg` 是源文件。改完必须跑 `powershell -ExecutionPolicy Bypass -File tools\build-icons.ps1` 重新生成 `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` 并一起提交（maskable 由脚本按 `ZD:ART-START` / `ZD:ART-END` 标记把中间画面缩到 78% 居中生成，别手工调；**改图标时这两行标记必须留着**，脚本缺标记会直接报错）。

## 8. 不要在仓库里做的事

- 不要提交 `node_modules/`、`*.log`、临时探针脚本、`twa/app/keystore.jks` 的变更（签名变了已安装用户就装不上覆盖包）。
- 不要把 `twa/fingerprint.txt` 改成手写的值（由工作流生成）。
- 不要把 `patterns.js` 删掉前忘了检查 `index.html` 的 `<script src="./patterns.js">`（现在还有引用）。

## 9. 推送

普通 `git push` 在本机网络下经常被重置，中途断掉会同步失败。稳妥做法是用 GitHub API 直接建 blob / tree / commit 再 PATCH ref（历史脚本在 `D:\AI\_work\api_push*.ps1`，照最新一份改文件列表和 commit message 即可）。

## 10. 视觉回归（截图）

改 UI 之后至少出一次图看一眼：

```powershell
powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1          # 全出，图在 %TEMP%\zd-visual
powershell -ExecutionPolicy Bypass -File tools\visual-check.ps1 -Only stats
```

- 单张：`tools\shot.ps1 -Inj tools\shots\<名>.js -Out x.png`（自动挑 Edge/Chrome、每次全新 profile）。
- 无头三个坑（`tools\shots\*.js` 里已处理，新写脚本照抄）：① CSS/WAAPI 动画会冻在 0% → 先 `data-motion='off'`，再 `getAnimations().forEach(a=>a.finish())`；② 虚拟时间快进会把真实异步（WebCrypto / IndexedDB）饿死 → 用轮询等状态，或走只摆界面的 `ZD_PRIVACY.visualEnter()`（需先置 `window.__ZD_VISUAL=true`）；③ 虚拟时间会把 60 秒自动退出也快进掉 → 截图前 `ZD_PRIVACY.config().idle=0`。
- 截图只是给人看，别把它当断言用；功能性断言一律写进 `?test=1` 自检。
