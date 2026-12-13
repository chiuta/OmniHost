// Validarea importului Pixel Art (pxValidateImport). Rulare: node tests/px-import.test.mjs
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const FILE = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let bad = 0; const check = (n, c) => { if (!c) bad++; console.log((c ? '  ok   ' : '  FAIL ') + n); };
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox']});
const page = await (await b.newContext()).newPage(); const errs = [];
page.on('pageerror', (e) => errs.push(e.message));
await page.goto(FILE); await page.waitForTimeout(1500);
const r = await page.evaluate(() => {
  const t = (d) => { try { return pxValidateImport(d); } catch (e) { return 'ERR'; } };
  const good = t({cols: 2, rows: 2, pixels: ['#fff', '', 'red;x', 5], palette: ['#000', '<b>'], color: '#abc'});
  return {good, huge: t({cols: 1e9, rows: 1e9, pixels: []}), len: t({cols: 4, rows: 4, pixels: []}), nul: t(null), arr: t([]), frac: t({cols: 2.5, rows: 2, pixels: []})};
});
check('valid import sanitised', JSON.stringify(r.good.pixels) === '["#fff","","",""]' && r.good.palette.length === 1 && r.good.color === '#abc');
check('huge dimensions rejected', r.huge === 'ERR');
check('pixel count mismatch rejected', r.len === 'ERR');
check('null/array/fractional rejected', r.nul === 'ERR' && r.arr === 'ERR' && r.frac === 'ERR');
check('no page errors', errs.length === 0);
await b.close(); process.exit(bad ? 1 : 0);
