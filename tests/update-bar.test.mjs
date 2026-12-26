// Test: anunțul de versiune nouă (bara „Actualizează / Mai târziu”) și faptul că „Save” (quine) nu o salvează.
// Rulare: node tests/update-bar.test.mjs   (Playwright + Chromium local; server pe 127.0.0.1, restul rețelei blocate)
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const require = createRequire(process.env.PW_ROOT || import.meta.url);
const {chromium} = require('playwright');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = 'file://' + path.join(ROOT, 'index.html');
const SRC = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const INFO = JSON.parse(fs.readFileSync(path.join(ROOT, 'app.json'), 'utf8'));
const CUR = INFO.version;
const [MAJ, MIN] = CUR.split('.').map(Number);
const next = (k) => `${MAJ}.${MIN + k}.0`;
// blocul din pagină care trebuie să rămână identic în copia salvată: gazda goală + scriptul
const BLOCK = (/<div id="oh-upd"[^>]*><\/div>\s*<script id="oh-upd-js">[\s\S]*?<\/script>/.exec(SRC) || [''])[0];
let ok = 0, bad = 0;
const check = (n, c, x) => { if (c) { ok++; console.log('  ok   ' + n); } else { bad++; console.log('  FAIL ' + n + (x !== undefined ? '  → ' + JSON.stringify(x) : '')); } };

/* server ca GitHub Pages: fișierele pot fi păstrate 10 minute în cache */
const S = {latest: CUR, page: CUR, saved: '', info: {}, noInfo: false, log: []};
const srv = http.createServer((q, r) => {
  const u = q.url.split('?')[0];
  S.log.push({u, cc: q.headers['cache-control'] || ''});
  const send = (type, body) => { r.writeHead(200, {'content-type': type, 'cache-control': 'max-age=600'}); r.end(body); };
  if (u === '/' || u === '/index.html') return send('text/html; charset=utf-8', S.page === CUR ? SRC : SRC.replace(`name="application-version" content="${CUR}"`, `name="application-version" content="${S.page}"`));
  if (u === '/saved.html' && S.saved) return send('text/html; charset=utf-8', S.saved);
  if (u === '/app.json' && !S.noInfo) return send('application/json', JSON.stringify({...INFO, ...S.info, version: S.latest}));
  if (u === '/vendor/jsQR.js') return send('text/javascript', fs.readFileSync(path.join(ROOT, 'vendor', 'jsQR.js')));
  r.writeHead(404); r.end();
});
await new Promise((res) => srv.listen(0, '127.0.0.1', res));
const BASE = `http://127.0.0.1:${srv.address().port}/`;
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1']});

async function open(url) {
  const ctx = await b.newContext({viewport: {width: 1280, height: 800}, acceptDownloads: true, locale: 'en-US'});
  const page = await ctx.newPage();
  const errs = [], reqs = [];
  page.on('pageerror', (e) => errs.push('pageerror: ' + e.message));
  page.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) errs.push('csp: ' + m.text().slice(0, 160)); });
  page.on('request', (r) => reqs.push(r.url()));
  await page.goto(url);
  await page.waitForTimeout(1800);
  return {ctx, page, errs, reqs};
}
const region = (p) => p.locator('#oh-upd [role=region]');
const status = (p) => p.locator('#oh-upd [role=status]');
/* așteaptă textul cerut (pagina e mare, pe o mașină încărcată afișarea poate întârzia); întoarce ce se vede la final */
async function said(p, txt) {
  await p.waitForFunction((x) => { const r = document.getElementById('oh-upd').shadowRoot, t = r && r.querySelector('[role=status]'); return !!t && t.textContent === x; }, txt, {timeout: 8000}).catch(() => {});
  return await status(p).textContent({timeout: 1000}).catch(() => null);
}
/* „revenire în filă”: așteaptă răspunsul la app.json, apoi puțin pentru afișare */
async function recheck(page) {
  const res = page.waitForResponse((r) => r.url().endsWith('/app.json'), {timeout: 8000});
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await res;
  await page.waitForTimeout(300);
}
const external = (reqs) => reqs.filter((u) => !u.startsWith(BASE) && !/^(data|blob|file):/.test(u));

console.log('— când NU apare');
{
  S.latest = CUR;
  const o = await open(BASE);
  check('blocul oh-upd există în pagină', BLOCK.length > 500);
  check('la încărcare se cere app.json de pe același server', o.reqs.some((u) => u === BASE + 'app.json'), o.reqs);
  check('aceeași versiune: fără bară', await region(o.page).count() === 0);
  S.latest = '0.0.1'; await recheck(o.page);
  check('server cu versiune mai veche: fără bară', await region(o.page).count() === 0);
  S.latest = next(1); S.info = {slug: 'alt-app'}; await recheck(o.page);
  check('app.json al altei aplicații: fără bară', await region(o.page).count() === 0);
  S.info = {}; S.latest = 'ceva'; await recheck(o.page);
  check('versiune nevalidă: fără bară', await region(o.page).count() === 0);
  S.noInfo = true; await recheck(o.page); S.noInfo = false;
  check('app.json lipsă (404): fără bară', await region(o.page).count() === 0);
  check('fără erori JS/CSP, fără cereri în afara serverului', o.errs.length === 0 && external(o.reqs).length === 0, {e: o.errs, x: external(o.reqs)});
  await o.ctx.close();
}

console.log('— apare, „Mai târziu”, 8 limbi');
{
  S.latest = next(1);
  const o = await open(BASE);
  await region(o.page).waitFor({timeout: 8000});
  check('versiune mai nouă la deschidere: bara apare', await region(o.page).count() === 1);
  const en = await said(o.page, 'A new version is available.');
  check('text în engleză', en === 'A new version is available.', en);
  check('două butoane: Update / Later', (await o.page.locator('#oh-upd button').allTextContents()).join('|') === 'Update|Later');
  check('gazda rămâne goală în DOM-ul serializabil', await o.page.evaluate(() => document.getElementById('oh-upd').outerHTML === '<div id="oh-upd" style="display:contents"></div>'));
  await o.page.locator('#oh-upd button').nth(1).click();
  check('„Later” închide bara', await region(o.page).count() === 0);
  await recheck(o.page);
  check('aceeași versiune amânată nu reapare în aceeași filă', await region(o.page).count() === 0);
  const want = {en: 'A new version is available.', ro: 'Este disponibilă o versiune nouă.', fr: 'Une nouvelle version est disponible.', it: 'È disponibile una nuova versione.', es: 'Hay una versión nueva disponible.', pt: 'Está disponível uma nova versão.', de: 'Eine neue Version ist verfügbar.', hu: 'Új verzió érhető el.', ja: 'A new version is available.'};
  let k = 2;
  for (const [l, txt] of Object.entries(want)) {
    await o.page.evaluate((x) => { DB.settings.lang = x; applyI18n(); }, l);
    S.latest = next(k++); await recheck(o.page);
    const got = await said(o.page, txt);
    check(l + ': text corect' + (l === 'ja' ? ' (rezervă în engleză)' : ''), got === txt, got);
    await o.page.locator('#oh-upd button').nth(0).press('Escape');
  }
  check('Escape închide bara', await region(o.page).count() === 0);
  check('fără erori JS/CSP', o.errs.length === 0, o.errs);
  await o.ctx.close();
}

console.log('— quine: „Save” cu bara pe ecran');
{
  S.latest = next(1); S.saved = '';
  const o = await open(BASE);
  await region(o.page).waitFor({timeout: 8000});
  await o.page.evaluate(() => { DB.notes.push({id: 'upd1', title: 'NOTA DIN COPIE', tags: '', created: '2026-01-01', updated: '2026-01-01', body: 'x'}); persist(); });
  const [dl] = await Promise.all([o.page.waitForEvent('download', {timeout: 20000}), o.page.evaluate(() => saveQuine())]);
  const tmp = path.join(os.tmpdir(), 'oh-upd-' + process.pid + '.html'); await dl.saveAs(tmp);
  const saved = fs.readFileSync(tmp, 'utf8');
  check('copia salvată are blocul oh-upd identic cu sursa (fără bară)', BLOCK && saved.includes(BLOCK) && saved.split('id="oh-upd"').length === SRC.split('id="oh-upd"').length);
  check('copia salvată conține nota', saved.includes('NOTA DIN COPIE'));
  await o.ctx.close();

  const f = await open('file://' + tmp);
  await f.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await f.page.waitForTimeout(500);
  check('copia de pe disc: nota e acolo', await f.page.evaluate(() => DB.notes.some((n) => n.id === 'upd1')));
  check('copia de pe disc: nicio cerere http și nicio bară', f.reqs.every((u) => /^(file|data|blob):/.test(u)) && await region(f.page).count() === 0, f.reqs);
  check('copia de pe disc: fără erori JS/CSP', f.errs.length === 0, f.errs);
  await f.ctx.close();

  S.saved = saved; S.latest = CUR;
  const h = await open(BASE + 'saved.html');
  check('copia găzduită, aceeași versiune: fără bară', await region(h.page).count() === 0);
  S.latest = next(1); await recheck(h.page);
  check('copia găzduită, versiune mai nouă: bara apare', await region(h.page).count() === 1);
  const [dl2] = await Promise.all([h.page.waitForEvent('download', {timeout: 20000}), h.page.evaluate(() => saveQuine())]);
  await dl2.saveAs(tmp);
  const saved2 = fs.readFileSync(tmp, 'utf8');
  check('a doua generație de copie păstrează blocul identic', saved2.includes(BLOCK) && saved2.split('id="oh-upd"').length === saved.split('id="oh-upd"').length);
  check('copia găzduită: fără erori JS/CSP', h.errs.length === 0, h.errs);
  await h.ctx.close();
  fs.rmSync(tmp, {force: true});
}

console.log('— „Actualizează” reîncarcă pagina nouă, datele rămân');
{
  S.latest = CUR; S.page = CUR;
  const o = await open(BASE);
  await o.page.evaluate(() => { DB.settings.lang = 'ro'; applyI18n(); DB.notes.push({id: 'upd2', title: 'RĂMÂNE', tags: '', created: '2026-01-01', updated: '2026-01-01', body: 'x'}); persist(); });
  S.page = next(1); S.latest = next(1);   // „publicare”: serverul are pagina și app.json noi
  await recheck(o.page);
  check('bara apare în română', (await o.page.locator('#oh-upd button').allTextContents()).join('|') === 'Actualizează|Mai târziu');
  S.log.length = 0;
  await Promise.all([o.page.waitForNavigation({waitUntil: 'load', timeout: 20000}), o.page.locator('#oh-upd button').nth(0).click()]);
  await o.page.waitForTimeout(1500);
  check('pagina a fost cerută ocolind cache-ul', S.log.some((e) => e.u === '/' && /no-cache/.test(e.cc)), S.log);
  check('după reîncărcare rulează versiunea nouă', await o.page.evaluate(() => document.querySelector('meta[name="application-version"]').content) === next(1));
  check('datele sunt păstrate', await o.page.evaluate(() => DB.notes.some((n) => n.id === 'upd2')));
  check('fără bară după actualizare', await region(o.page).count() === 0);
  check('fără erori JS/CSP', o.errs.length === 0, o.errs);
  await o.ctx.close();
}

console.log('— limba aleasă de utilizator, de la deschidere');
{
  S.latest = CUR; S.page = CUR;
  const o = await open(BASE);
  await o.page.evaluate(() => { DB.settings.lang = 'ro'; DB.settings._langManuallySet = true; persist(); });
  S.latest = next(1);
  await o.page.reload(); await region(o.page).waitFor({timeout: 8000});
  const ro = await said(o.page, 'Este disponibilă o versiune nouă.');
  check('bara apare direct în română', ro === 'Este disponibilă o versiune nouă.', ro);
  await o.ctx.close();
}

console.log('— vizită nouă, fără modificări: fără avertisment fals');
{
  S.latest = CUR; S.page = CUR;
  const o = await open(BASE);
  await o.page.evaluate(() => { window.__same = 1; });
  S.latest = next(1); await recheck(o.page);
  await Promise.all([o.page.waitForNavigation({waitUntil: 'load', timeout: 20000}), o.page.locator('#oh-upd button').nth(0).click()]);
  check('un singur clic reîncarcă', await o.page.evaluate(() => window.__same === undefined));
  await o.ctx.close();
}

console.log('— stocare plină: primul clic doar avertizează');
{
  S.latest = CUR; S.page = CUR;
  const o = await open(BASE);
  await o.page.evaluate(() => { Storage.prototype.setItem = function () { throw new DOMException('plin', 'QuotaExceededError'); }; DB.notes.push({id: 'upd3', title: 'nesalvată', tags: '', created: '2026-01-01', updated: '2026-01-01', body: 'x'}); persist(); window.__same = 1; });
  S.latest = next(1); await recheck(o.page);
  await o.page.locator('#oh-upd button').nth(0).click(); await o.page.waitForTimeout(700);
  check('nu reîncarcă', await o.page.evaluate(() => window.__same === 1));
  const w = await status(o.page).textContent();
  check('avertisment despre salvarea fișierului', /Save the file first/.test(w), w);
  await Promise.all([o.page.waitForNavigation({waitUntil: 'load', timeout: 20000}), o.page.locator('#oh-upd button').nth(0).click()]);
  check('al doilea clic reîncarcă (hotărârea utilizatorului)', await o.page.evaluate(() => window.__same === undefined));
  await o.ctx.close();
}

console.log('— file://');
{
  const o = await open(FILE);
  await o.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await o.page.waitForTimeout(500);
  check('nicio cerere în afara fișierului și nicio bară', o.reqs.every((u) => /^(file|data|blob):/.test(u)) && await region(o.page).count() === 0, o.reqs);
  check('fără erori JS/CSP', o.errs.length === 0, o.errs);
  await o.ctx.close();
}

await b.close(); srv.close();
console.log(`\nOmniHost update-bar: ${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
