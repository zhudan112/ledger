// CI 用：headless Chromium 打开 index.html?test=1，断言页面自检通过。
// 用法： npm i playwright && npx playwright install chromium && node tools/test-runner.mjs
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = 'file://' + path.join(root, 'index.html').replace(/\\/g, '/') + '?test=1';

const browser = await chromium.launch();
const page = await browser.newPage();
const errors = [];
page.on('pageerror', e => errors.push(String(e)));
await page.goto(url, { waitUntil: 'load' });

// 自检在页面内 setTimeout(…, 900) 后才跑
await page.waitForFunction(() => /TEST /.test(document.title), null, { timeout: 30000 });

const title = await page.title();
const out = await page.$eval('#zdTestOut', el => el.textContent).catch(() => '');
const fails = out.split('\n').filter(l => l.startsWith('FAIL') || l.startsWith('ERROR'));

console.log('title:', title);
console.log(out);
if (errors.length) console.log('pageerror:', errors.join('\n'));

await browser.close();

if (!/ALL PASS/.test(title) || fails.length) {
  console.error('自检未通过');
  process.exit(1);
}
console.log('自检通过 ✅');
