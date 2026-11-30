# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.4.3 · **Ultimo nevipe:** 22 noemvri 2026

**Statusi:** stabilo · **Offline:** trebuil internet vaś o vrjama, o lavutnitsa taj o prevod (numa kana mangeș)

Jek personalo kompleto vaś buti ande jek HTML file ("quine"): bijandipe, planificatori, love, siklyovipe, instrumentura taj but moduli, inspirime katar YunoHost.

**Živo:** https://chiuta.github.io/OmniHost/

![Screenshot](screenshot.en.png)

## So si

OmniHost si jek file `index.html` (~4,0 MB) savo kerel buti sar jek kompleto personalo aplikatsia, bi server taj bi akaunto. O datsa si ankaladi ande jek JSON objekto andar o file (`omnihost-store`); o buton "Save" tel-lel jek kopia e aplikatsiako le sa le datsa andre. O interfeis sikavel "141 Modules", taj o bešibe pe o paji vakerel lestar "Single-File Sovereignty". O interfeis, sar si ke arakhipe, si ando Angliko.

## Funktsii

O rigune paji kidenpe o moduli (le numaro e elementenge sikado ande aplikatsia):

- **Dikhipe:** Dashboard (jek kartela e mangipnasa, o orologio, o vrjama, o vakeripe, lokhe statistiki, o kalendaro, buti / Kanban, o pherdipe palpale, e aktivitate, "About OmniHost"), Life Stats, Stats, Export.
- **Kerdipe:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Rodipe:** Planner (kalendaro, kurko, berš, rutine, xabe, curatenia, sprint), Finance, People, Collections.
- **Produktivitate**, **Sastipe**, **Siklyovipe** (kaj si taj flashcards).
- **Instrumentura:** Dev Toolkit, Creative Studio, Utilities (kaj si taj lavutnitsa taj prevod, QR generatori taj skaneri), Documents.
- **Siguro:** Security (kaj si taj o cavi). **Meta:** Activity, Settings.
- Timelines (Universo, Galaxia, Solaro Sistemo, geologiko, istoriko etc.) taj jek vlezime wiki le vodiciya le modulenge, ande Notes.
- 30 dikhle temi taj jek "Custom Studio"; jek editipnasko režimo vaś o dashboard (palpalo ramope, bareder/cinoder).
- Interfeis ande 71 čhiba, kaj si taj e Romani.
- Lokho ščhidipe le modulengo (`Ctrl/Cmd+K`).
- JSON export / import, resetipe pe "Clean Quine", dikhipe le source taj jek paji "Licenses" (bukjarne le komponentenge, kaj si taj jsQR taj qrcodejs).
- **Vodiciya turneia (2.1.0):** o buton 🧭 ando opral rig starlinel jek turneia anda 6 rigi (8 čhiba; Angliko ande avre): o kidime rigune paji, o thana vaś buti, `Ctrl/Cmd+K`, tema taj čhib, Save (kaj bešen ie datsa) taj privatnipe. Si pe kamipe, numa sikavel le kerde kontrolurya, ništo na ankalel taj ništo na bičhalel; Esc vaj "Close tour" phandel la; kerel buti taj pe e telefonoskere ekrana (o dialogo ovel tele-paji). Ovel jevap la dara kaj 141 moduli šaj daren jek nevo manuš: ankal anda o Dashboard taj Notes, garuv o aver le jek thanesa vaś buti.
- **Rodipe le modulengo - sas dži akana, bi ništo nevo:** `Ctrl/Cmd+K` (vaj 🔍) rodel maškar o 141 moduli pala nav taj grupa (katar 1.3.1) taj, katar 2.0.0, taj ande ćire lokale datsa; *thana vaś buti* (2.0.0) garuven e paji save na kamel.
- **Pal o baripe (~5,4 MB ande 2.1.0, ~4,0 MB katar 2.2.0), thode ande 2.0.0 pala rigengo rodipe (približno):** dži-ko 3,8 MB si skripto (kaj si taj o prevodi le interfeisoske), 0,7 MB o prevodime wiki seed, 0,3 MB vlezime fontura, 0,3 MB HTML le pajengo, 0,1 MB ćire datsa taj 0,1 MB o maškarutno kito; `vendor/jsQR.js` (0,26 MB) si užo.
- **Lenivo čhuvipe le čhibjakere pakete le interfeisoske (2.2.0):** anda e ~3,5 MB skripto, dži-ko 2,3 MB (65%) sas o prevodi le interfeisoske anda 72 čhiba, sa pandle taj kerde pe sako starlinipe. Akana numa o Angliko (o palpalo) si kodo; o aver 71 čhiba si mule JSON blokurya (`<script type="application/json" id="oh-lp-xx">`) ando ejek file, čhute taj pandle kana ele-ko pervo ćitipe le `I18N.xx` (sar kana ćhuves e čhib), prekal jek getter, sa o aver kodo na ašilo ščhido. Ašel **jek file, offline, bi mrežo, bi `eval`, bi mai jek tel-pherdipnasko pherdipe**; "Save" arakhel le blokurya ande e arakhli kopia. Dikhlo prekal `tests/lazy-i18n.test.mjs`: sa le 72 čhiba si sar ande 2.1.0 (le ejek cavja, valorya taj o rikipe le cavengo, dikhle prekal fingerprinti kerde pe o file 2.1.0), taj ande jek kopia arakhli le "Save". Thode (headless Chromium ando but bučhardo xarno kontejner, vaś kodo numa sar dikhipe; ker palpale pe ćiro kompjutero): o file 5,45 → 4,04 MB; JS heap kana čhuvel 8,4 → 4,8 MB; medijano DOMContentLoaded približno 9-9,5 s → 4-6,5 s ande o ejek bučhardo situatsia (o skripto vrjama ~1,4-1,8 s → ~1,2 s).
- **Planirime (na kerde): lenivo čhuvipe le modulengo kodosko korkoro.** O kodo le ~140 modulengo (dži-ko 0,7 MB funktsii), o lavutnitsa le interfeisoske ekstrango (`UIX_DICT`, ~0,2 MB) taj o prevodime wiki seed (0,7 MB JSON) si dži akana pandle kana starlinel. O ladipe le modulengo kodosko ande jek ejek-file "quine" kamlas jek loader vaś le tele-ćhidine blokurya taj jek gudlo audito le pendipenge maškar o moduli (globalo state, inline-handler whitelist `OH_ACT`), so na šaj kerdilo siguro ande ako round. O thana vaś buti ani ćhinen so dikhes, na so pandel o browseri.

## Nevo funktsii (1.1.0)

- **Rodipe ande notes taj ande journal** ande o `Ctrl/Cmd+K` ščhidipnasko: tele le modulengo lista sikavel pe jek sekcia "In notes and journal" (BM25, tolerantsia vaś o greši, o diakritiki na dikhen pe); jek klik vaj Enter phravel o note vaj o journal vrisko.
- `.fff.json` backup (maškaruno "fff-kit" modulo, lokalo, bi mrežo): phravel pe katar o dialogo kaj sikavel pe kana klikines pe e versia ando tele-rig (export, export le parolasa pandlo, import le dodjipasa, čhinipe le aplikatsiako datsengo). O backup len e aplikatsiako baza (`omnihost_db`); ando import, o importime kopia len o anglune pe o datsa ando file. Jek export mukel nišano "last backup".
- O ščhidipnasko dialogo akana si le dialogo rolo (aksesibilnipe). O sa jekh inline handlerya na sas ščhide.
- O lava le ščhidipnaskoro taj le rodipnaskoro ande notes/journal (taj o sufiksi le korkoro kerde aksesibilne nava) si ande 8 čhiba (ro, en, fr, it, es, pt, de, hu; e čhib lel pe katar o settings le aplikatsiake); ande avre čhiba le interfeisoske sikavenpe ando Angliko. O prevodi fr/it/es/pt/de/hu si automatične taj **na sas dikhle katar jek manuš savo vakerel le čhiba sar dajaki.**
- `fff.config.json` nišanilol e aplikatsia sar "korkoro-ščhidini" (o buton Save tel-lel jek kopia le datsa vlezime); o dialogo le kitosko dar-delpe kaj o hash la arakhlo kopiako si aver.

## Vodiciya le manušeske

1. Phrav o `index.html`. Pe o Dashboard, ker o rodipnaskere butja ando "Tasks" lista.
2. Phir maškar o moduli katar o rigune paji (☰ pe cine ekrana).
3. Ščhuv e čhib katar o čhibjako alosaripe ando opral rig vaj katar Settings.
4. Alos e tema katar o buton "Theme" (30 temi) vaj katar "Custom Studio".
5. Čhuv sa ando moduli (buton "+ Add"; o notes lel Markdown).
6. **Te arakhes ćire datsa:** thab "💾 Save" (vaj Settings → Save); jek nevo HTML file tel-lelpe le sa le datsasa. Dikhe katar akana use akava file.
7. Backup: Settings → "Export JSON"; palpale le JSON import ande Settings.
8. Te ščhives e aplikatsia palpale taj te alosares e čhib: Settings → "Clean Quine".
9. O dashboard kartele šaj ščhiden pe aver thana katar "✏️ Edit Mode" (pale "Done").

## Privatnipe taj mrežo

- **Arakhipe:** o šukar datsengo objekto si ando HTML file; paše kodo, `localStorage` use o cavi `omnihost_db` (pala "Save" kerelpe palpale korkoro, te o `.fff.json` kopia šaj lel les). Te na kerdes export pandlo, o `.fff.json` kopia si le aplikatsiake parolya taj garude gindurya sar čisto teksto: use o export le parolasa pandlo.
- **Mrežo:** o kodo si le nekobor trito-rigune bičhalimata, ladime katar o CSP politika (`connect-src`) pe štar hostura; sa džan avri numa pala jek ćiri kerdi buti:
  - `geocoding-api.open-meteo.com` taj `api.open-meteo.com` — o vrjama kartela pe o Dashboard si **PANDLI dži-ko ćiro mangipe**; kana klikines "Show local weather" (pe kamipe, yadime ande settings ando file; šaj pandlo pale le "Turn weather off"), o foro lino katar o browserosko časosko zono bičhalel pe vaś geocoding, pale o koordinati vaś o prognozo; o rezultati si arakhle 30 minutur. Bi klik, ništo na džal avri kana čhuvelpe.
  - `api.dictionaryapi.dev` — numa kana use o lavutnitsa rodipe (o rodino lav; šaj o zvuko le vakeripnaskoro katar o ejek host);
  - `api.mymemory.translated.net` — numa kana use o prevod ande Utilities (o teksto vaś te prevodines).
- **Parolya taj garude gindurya:** o moduli Security/Passwords/TOTP arakhen o datsa sar čisto teksto ando JSON objekto ando file taj ando `localStorage` (`omnihost_db`); o "Encrypt" modulo si užo. O arakhipe ando browseri si numa vaś o dikhipe (o nota sikavelpe taj pe e Passwords paji). O sikade zapisi si publike probakere akauntura (le Stripe cavja andar o dokumentatsia sas ščhide le jek ladimaskere lavesa). Ma arakh ande kaja važne parolya pe jek maškarutno kompjutero taj ma pherav o arakhlo file.
- O linkuri pe aver saita (p.e. github.com, trade-free.org, apps.yunohost.org) phravenpe numa pala klik.
- Bi analitika, bi akaunto taj bi korkoro server.

## Dar-delipe

Jek personalo organizipnasko instrumento, numa vaś informatsia. O moduli ande e grupe "Health" taj "Finance" (simptomosko journal, alergiji, suplementi, finantsiale kalkulatorya, tasko ćinipe etc.) na den medikalo vaj finantsialo godi taj na ščhuven jek specialisto. O vakeripa taj o sikade tekstura ande wiki si demonstratsiako kuntento taj na sas dikhle vaś o autoripe.

## Starlipe lokalo / offline

Tel-lel o `index.html` (taj o `vendor/` direktoriumo, kaj si o `jsQR.js` vaś o QR skaneri) taj phrav les ande jek browseri. Sa o moduli, nakh jek-duj, kerenpe buti bi internet; o vrjama, o lavutnitsa taj o prevod trebuin jek legatura.

## Licentsia

MIT — dikh o file LICENSE. E paji "Licenses" ande aplikatsia, o file kapo taj o wiki tekstura vakeren o ejek (MIT). O trito-rigune komponenti (p.e. jsQR, qrcodejs) ašen tel lengere korkore licentsie, ramome ande e "Licenses" paji. NOTICE: o pherdo lista le vlezime trito-rigune komponentenge (jsQR 1.4.0 Apache-2.0; o fontura JetBrains Mono, DM Sans, Playfair Display tel SIL OFL 1.1; o Trade-Free logo; online servisi) le versiensa taj copyright si ando [NOTICE.md](NOTICE.md).

## Audito

2026-10-10: dikhlo ando browseri (0 JS greši; ande kodo data sas jek automatično mangipe ke Open-Meteo, akana ščhido avri). Thodo jek arakhlo XSS (o `priority` zumavipa le butjengere taj `module` le feedosko) savo šaj ankalelas pe prekal jek bilačho JSON import, taj aksesibilnipe (nava vaś o kontroli, kontrasto, Markdown listi). Round 2 (2026-10-11): e licentsia jekhetani pe CC0 (e "Licenses" paji, wiki, flashcard); o vrjama pe o Dashboard si akana pe kamipe (bi automatično mangipe kana čhuvelpe); o statiko teksto "nothing is sent anywhere" ando About kartela kerdilo jekh le kodo ando i18n; le Stripe probakere cavja ščhidine jek ladimaskere lavesa.

## Istoria / Changelog

### 2.2.0 — 2026-10-27
- Lenivo čhuvipe le 71 ne-Anglikane čhibjakere paketenge le interfeisoske (mule JSON blokurya ćidine ando perviko use prekal jek getter), ašarde jek file, offline; o kuntento si sar ande 2.1.0, dikhlo prekal `tests/lazy-i18n.test.mjs` (16 dikhipa). File 5,45 → 4,04 MB. O lenivo čhuvipe le modulengo kodosko korkoro ašel planirime.

### 2.1.0 — 2026-10-27
- Nevo vodiciya turneia (buton 🧭, 6 rigi, 8 čhiba), pe kamipe; test `tests/tour.test.mjs` (38 dikhipa, desktop taj 360 px).
- README: o rodipe le modulengo taj o thana vaś buti nišanime sar dži akana ele; o baripe tele-ćhidipe (o "~4 MB" numaro sas purano: o file si ~5,4 MB); o lenivo čhuvipe le modulengo dokumentime sar planirime, le gindoskere.
- Tekstura ande 8 čhiba (fr/it/es/pt/de/hu si automatične, na dikhle katar manuš savo vakerel le čhiba sar dajaki).

### 2.0.0 — 2026-10-26

- **Thana vaś buti** (buton 🗂 ando opral rig): modulengere profilurya — All, Home, Office, School — taj ćire korkore, arakhle katar o akanutno dikhipe (max 12). Jek than vaś buti garuvel numa rigune paji; ništo na čhinelpe andar o datsa, taj Dashboard taj Settings ašen sagda dikhle. Pheripe: e garude moduli akana kerenpe palpale kana starlinel.
- **Bareder Ctrl/Cmd+K komandako rig**: ščhuvel thana vaś buti taj rodel (tolerantsia vaś o greši, bi diakritiki) ande lokale datsa ande ~35 kidipa, na numa ande notes taj journal. Parolya, garude notes taj sastipnaskere datsa si avri. Moduli pe garude paji na sikavenpe mai ande ščhipnaskoro lista.

### 1.3.10 — 2026-10-23

- Aksesibilnipe: pe touch ekrana (`pointer:coarse`) cine butoni, selects, tekstosko thana taj o rigune navigatsia si le mai cino 44×44 px (sas 23–36 px). Ništo nevo pe desktop.

### 1.3.9 — 2026-10-22

Siguripe: bi inline handlerya, zuralo CSP, pe kamipe šukar parola.

- **Event delegation:** sa le 1.395 inline handlerya (`onclick=`, `onchange=`, `oninput=` etc., ando statiko HTML taj ando JS šablonura) sas ščhide le `data-act` / `data-a1…` atributonensa taj jek korkoro dispečeri pe `document` savo vakerel funktsii katar jek whitelist tabela (455 aktsii). O kerdipe na ščhilo (dikhlo katar jek automatično ekvivalentsiako ćitnitori: 1.190 anda 1.191 užo thana si ejek, e korkori diferentsia si o ladimo parolako generatori). 
- **Zuralo CSP:** `'unsafe-inline'` sas čhido avri andar `script-src` (numa `'self' blob:` taj sha256 hashi le čače inline skriptengere); o ekscepsia sas čhido avri andar `fff.config.json`; `fixcsp`, `info` taj o zuralo `check` nakhen bi ekscepsii. "Save Minified" na ramol palpale le skriptonen (kerlas pe le hashurya bi vrjama). `style-src` mukel dži akana `'unsafe-inline'`.
- **Pe kamipe šukar parola** (Settings): pandel o tromale gindurya (parolya, 2FA cavja, vault zapisi) le AES-256-GCM, PBKDF2-SHA256 600.000 iteratsii, užo salt/IV vaś sako gindo; mangelpe ando pervo džipe ando modulo, arakhlo numa ande memoria vaś e sesia (korkoro pandipe pala 15 min bi buti); ščhuvipe, čhinipe, migratsia katar o čisto teksto; mesaži ande 8 čhiba. O `.fff.json` kopia arakhel kala gindurya pandle. Nai palpale ladipe: jek našado šukar parola na šaj ščhivel pe, ča te čhines o arakhle datsa.
- O ćidine `confirm`/`prompt` dialogura sas ščhide le dialogonensa ande paji (maškaruno `dialog` modulo); o interfeisoskere prevodi pherde (i18n paritet).
- Thodo `NOTICE.md` (trito-rigune komponenti). Pherdo: o Scratchpad tel-lipe use `document.URL` pe greši.
- Testi: `tests/master-pw.test.mjs` (nevo), `audit-r10`, `fff-r8` taj `restore-r6` nevime/nakhen.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: touch thana taj o mai cino teksto baripe; touch thana taj teksto baripe pherde.

- 1.3.7 — 2026-10-22: siguripe. O datsa (localStorage, e kopia vlezime ando file taj sako importime JSON vaj `.fff.json` backup) akana si dikhle pala jek shema: o ID trubun te si sar `^[A-Za-z0-9_-]{1,64}$`, o tipi taj o bariya si dikhle, o bilačhe cavja (`__proto__` …) taj tekstura si pherde vaj čhide avri, le jek mesažosa ande 8 čhiba. Sako valorya katar o datsa taj čhuvdi ande jek inline handler vaj šablono si escaped (`jsa()`/`esc()`), vaś kodo jek dušmanosko backup na šaj mai starlinel kodo vaj ćitel `localStorage.omnihost_db`. O na pandlo `.fff.json` kopia le kitosko na ašel mai le parolya, 2FA cavja vaj vault zapisi (e kopia kerdi le parolasa ašel pherdi taj pandli); jek nota ando Settings sikavel kodo. Na kerdo: o CSP si dži akana le `'unsafe-inline'` (ašen dži-ko 1.390 inline handlerya; lengo ladipe pe `addEventListener` si jek bareder refaktorizipe). Nevo test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteratsii, arakhipe pal clickjacking
- 1.3.1 — 2026-10-19: o lokho ščhidipe le modulengo (`Ctrl/Cmd+K`, o buton 🔍) le rodipesa ande notes taj journal, o korkoro aksesibilne nava vaś o kontroli bi etiketa taj o "last backup" hookurya le `.fff.json` kopiako (sa ramome opre) si ande e akanutni versia: sas čhide avri pe greši ande jek purano čhandipe taj sas čhide palpale, akana le tekstonensa ande 8 čhiba. Pherdo: o skriptoskere hashi thode ando CSP le paji paše `'unsafe-inline'` kerde o browseri te bandil sako inline handler (`onclick=` etc.); o hashi sas čhide avri taj o CSP ašel `script-src 'self' 'unsafe-inline' blob:` sar angle.

- 1.1.0 — 2026-10-14: tolerantsia rodipe ande notes taj journal ande `Ctrl/Cmd+K` (FFF.search); `.fff.json` kopia prekal o maškarune moduli (core, label, bundle, search); nevo testi: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: e versia taj e data le ultimo nevipasko si sikade ande aplikatsia (pervo numaromi versia; ando rigo paji, le etiketa prevodime ande 71 čhiba).

**Round 7 — 11 oktombri 2026**.
- Pherdo: pe cine ekrana, o banner vaś dandi kerlas pe tel o tele-rig nota ando phravdo rigo paji (o dar-delipe "Personal organizer, informational only…"); o rigo paji akana si le than tele vaś o banner (taj našavel les te o banner si garuvdo).
- Dikhlo, na kerdo palpale: e ćhaćhipe le `load` eventosko offline (ando test, `load` džal avri pe ~0,9 s, e mrežo phandli).
- Bi ščhuvipe: o inline handlerya ašen (o gindo katar o Round 6 si dži akana čačo).

**Round 6 — 11 oktombri 2026**.
- Nevo: lokho ščhidipe le modulengo — `Ctrl/Cmd+K` vaj o buton 🔍 ando opral rig; rodel maškar o 141 moduli pala nav vaj grupa, navigatsia le ↑↓, Enter phravel. O cavi `Esc` akana phandel sako dialogo.
- Encrypt / Decrypt: jek dikhlo state (le `aria-live`) tele o ankalipnasko than vaś o ćaćipe/greši, na numa jek toast.
- O opral rig phagelpe ande duj rigune pe cine ekrana (na čhinel mai le butonen); o kuntento si le than tele vaś o dandi buton.
- Bi ščhuvipe: o inline handlerya (~1400) ašen — o file arakhelpe sar "quine" prekal `outerHTML`, taj "minify" ramol palpale o skripto, vaś kodo jek hash-pe CSP kerlas bilačhe le arakhle fileuren.

**Round 5 — 11 oktombri 2026**.
- O dešifripe jek bilačhe parolasa akana čhinel o ankalipnasko than (o purano teksto na ašel mai).
- O dandesko mesažo na pandel mai o dashboard edit buton (o buton sas ščhido mai opre; o kuntento si le than tele); o mesažo si jek `complementary` landmark.
- Aksesibilnipe: jek nav vaś o čhibjako alosaripe, čačo rigo le hedingurengo ando kalendaro; axe-core = 0 violatsii ande 1280 taj 360 px.
- Bi ščhuvipe: le 1377 inline handlerya (`onclick=` etc.) ašen; e kvalitate le prevodengi ande 71 čhiba na šaj dikhelpe.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Rezumato

OmniHost si jek ejek-file "quine" personalo produktivitate kompleto (notes, planner, finance, siklyovipe, instrumentura, siguripe taj but aver; 30 temi; UI ande 71 čhiba). O datsa bešen ando HTML file taj ando localStorage (`omnihost_db`); "Save" tel-lel jek kopia le datsa vlezime. O mrežoskero use si ladimo ke Open-Meteo (dashboard vrjama, pe kamipe), dictionaryapi.dev (lavutnitsa) taj MyMemory (prevod). MIT licentsia.

### 1.3.5 — 2026-10-22
- Aksesibilnipe taj mobilo: jek korkoro H1 pe e paji (Markdown hedingura ovena H2), tekstura le mai cino 12px taj touch thana le mai cino 24px.

### 1.3.4 — 2026-10-22
- O aver Angliko etiketi taj tekstura ande avre čhiba si prevodime (modulengere bešibe, siguripnaskoro kontrolo lista, HTTP referentsia, kalendaroskere chonengere nava, kategorii taj statusi, eksertsitsii taj xabe, profilosko teksto) taj o aksesibilne nava le Translator taj Dictionary čhibjakere alosarimaske akana džan pala o interfeisoskiri čhib. O khetane nava, vakeripa, kodo taj identifikatorya ašen sar sas ramome.
 
### 1.3.3 — 2026-10-22
- O modulengeri dokumentatsia (vodiciya taj dikhipa) si akana prevodime ande sa le 8 čhiba, taj o mangipnasko kuntento (butja, journal, kontakturya, ćhandipa, retsepti, flashcards taj aver demo datsa) džal pala o interfeisoskiri čhib, taj kana ščhives la pale. O ramome elementi ašen bi čhuvipe; nekobor modulengere etiketi si prevodime taj (o vakeripa arakhen o bešutni čhib taj attribuipe).

### 1.3.2 — 2026-10-22
- O tele-rig dar-delipe sikavelpe akana ande jek čhib, taj o mangipnaskere butja, o demo aktivitatoskoro feed taj nekobor tooltipa taj etiketi si prevodime ande interfeisoskere čhiba (o vakeripnaskere tekstura taj o aver demo datsa ašen sar ramome).

