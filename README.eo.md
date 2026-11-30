# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** necesas interreto por vetero, vortaro kaj tradukado (nur laŭ peto)

Persona produktiveca ilaro en unu HTML-dosiero („quine“): notoj, planilo, financoj, lernado, iloj kaj multaj moduloj, inspirita de YunoHost.

**Rekte:** https://chiuta.github.io/OmniHost/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

OmniHost estas dosiero `index.html` (~4,0 MB) funkcianta kiel kompleta persona aplikaĵo, sen servilo kaj sen konto. La datumoj troviĝas en JSON-objekto ene de la dosiero (`omnihost-store`); la butono „Konservi“ elŝutas kopion de la aplikaĵo kun ĉiuj datumoj enigitaj. La interfaco montras „141 Modules“, kaj la priskribo sur la paĝo nomas ĝin „Single-File Sovereignty“. La implicita interfaco estas angla.

## Funkcioj

La flankstangoj grupigas la modulojn (kun la nombro de eroj montrata en la aplikaĵo):

- **Superrigardo:** Dashboard (karto kun saluto, horloĝo, vetero, citaĵo, rapidaj statistikoj, kalendaro, taskoj / Kanban, retrokalkulo, aktiveco, „Pri OmniHost“), Life Stats, Stats, Export.
- **Krei:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Organizi:** Planner (kalendaro, semajno, jaro, rutinoj, manĝoj, purigado, sprinto), Finance, People, Collections.
- **Productivity**, **Health**, **Learning** (inkluzive de memorkartoj).
- **Iloj:** Dev Toolkit, Creative Studio, Utilities (inkluzive de vortaro kaj tradukado, QR-generilo kaj -skanilo), Documents.
- **Sekureco:** Security (inkluzive de ŝlosiloj). **Meta:** Activity, Settings.
- Templinioj (Universo, Galaksio, Sunsistemo, geologia, historia ktp.) kaj enkonstruita vikio kun gvidiloj pri la moduloj, en Notes.
- 30 vidaj temoj kaj „Custom Studio“; redakta reĝimo de la dashboard (reordigo per treno, grandecŝanĝo).
- Interfaco en 71 lingvoj, inkluzive de la rumana.
- Rapida modulŝaltilo (`Ctrl/Cmd+K`).
- Eksporto / importo de JSON, restarigo al „Clean Quine“, fontkoda vido kaj paĝo „Licenses“ (dankoj al komponantoj, inkluzive de jsQR kaj qrcodejs).
- **Gvidata turo (2.1.0):** la butono 🧭 en la supra breto komencas turon de 6 paŝoj (8 lingvoj; angle en la aliaj): la grupigita flankstango, laborspacoj, `Ctrl/Cmd+K`, temo kaj lingvo, Konservi (kie loĝas viaj datumoj) kaj privateco. Ĝi estas laŭvola, nur markas ekzistantajn kontrolojn, nenion konservas kaj nenion sendas; Esc aŭ „Fermi la turon“ finas ĝin; ĝi funkcias sur ekranoj de telefona larĝo (la dialogo fariĝas suba folio). Ĝi respondas al la zorgo, ke 141 moduloj povas malkuraĝigi novulon: komencu per la Dashboard kaj Notes, kaj kaŝu la reston per laborspaco.
- **Modulserĉo - jam ĉeestanta, senŝanĝa:** `Ctrl/Cmd+K` (aŭ 🔍) serĉas la 141 modulojn laŭ nomo kaj grupo (ekde 1.3.1) kaj, ekde 2.0.0, ankaŭ viajn lokajn datumojn; la *laborspacoj* (2.0.0) kaŝas la paĝojn, kiujn vi ne uzas.
- **Pri la grandeco (~5,4 MB en 2.1.0, ~4,0 MB ekde 2.2.0), mezurita en 2.0.0 laŭ linioj-intervaloj (proksimume):** ĉirkaŭ 3,8 MB estas skripto (inkluzive de la interfacaj tradukoj), 0,7 MB la tradukita vikia semo, 0,3 MB enigitaj tiparoj, 0,3 MB HTML de la paĝoj, 0,1 MB viaj datumoj kaj 0,1 MB la komuna ilaro; `vendor/jsQR.js` (0,26 MB) estas aparta.
- **Maldiligenta ŝargado de la interfacaj lingvopakoj (2.2.0):** el la ~3,5 MB de skripto, ĉirkaŭ 2,3 MB (65%) estis la interfacaj tradukoj de 72 lingvoj, ĉiuj analizataj kaj plenumataj ĉe ĉiu starto. Nun nur la angla (la rezerva) estas kodo; la aliaj 71 lingvoj estas neaktivaj JSON-blokoj (`<script type="application/json" id="oh-lp-xx">`) en la sama dosiero, ŝargataj kaj analizataj ĉe la unua legado de `I18N.xx` (ekzemple kiam vi ŝanĝas la lingvon), per atributa getter, do neniu alia kodo ŝanĝiĝis. Ankoraŭ **unu dosiero, senrete, sen reto, sen `eval`, sen aldona malpakiga tavolo**; „Konservi“ konservas la blokojn en la konservita kopio. Kontrolita per `tests/lazy-i18n.test.mjs`: ĉiuj 72 lingvoj estas identaj al 2.1.0 (samaj ŝlosiloj, valoroj kaj ŝlosilordo, kontrolite per fingrospuroj kalkulitaj sur la dosiero 2.1.0), ankaŭ en kopio konservita per „Konservi“. Mezurite (headless Chromium sur tre ŝarĝita komuna ujo, do nur indike; ripetu sur via maŝino): dosiero 5,45 → 4,04 MB; JS-heap ĉe ŝargo 8,4 → 4,8 MB; mediana DOMContentLoaded proksimume 9-9,5 s → 4-6,5 s en la samaj bruaj kondiĉoj (skripta tempo ~1,4-1,8 s → ~1,2 s).
- **Planita (ne realigita): maldiligenta ŝargado de la modulkodo mem.** La kodo de la ~140 moduloj (ĉirkaŭ 0,7 MB da funkcioj), la vortaro de la interfacaj aldonoj (`UIX_DICT`, ~0,2 MB) kaj la tradukita vikia semo (0,7 MB da JSON) ankoraŭ estas analizataj ĉe la starto. Dividi la modulkodon en unudosiera „quine“ postulus ŝargilon por prokrastitaj blokoj kaj zorgan revizion de la dependecoj inter moduloj (tutmonda stato, blanka listo de enlinaj traktiloj `OH_ACT`), kio ne povis esti farita sekure en ĉi tiu rondo. La laborspacoj ankoraŭ malpliigas tion, kion vi vidas, ne tion, kion la retumilo analizas.

## Novaj funkcioj (1.1.0)

- **Serĉo en notoj kaj taglibro** en la ŝaltilo `Ctrl/Cmd+K`: sub la modullisto aperas sekcio „En notoj kaj taglibro“ (BM25, toleremo de literumaj eraroj, diakritaj signoj ignorataj); klako aŭ Enter malfermas la noton aŭ taglibran enskribon.
- Savkopio `.fff.json` (komuna modulo „fff-kit“, loka, sen reto): ĝi malfermiĝas el la dialogo, kiu aperas, kiam vi klakas la version en la piedlinio (eksporto, eksporto ĉifrita per pasvorto, importo kun konfirmo, forigo de la datumoj de la aplikaĵo). La savkopio ampleksas la datumbazon de la aplikaĵo (`omnihost_db`); ĉe importo, la importita kopio ĉefas super la datumoj en la dosiero. Eksporto markas la „lastan savkopion“.
- La dialogo de la ŝaltilo nun havas la rolon dialog (alirebleco). La ekzistantaj enliniaj traktiloj ne estis modifitaj.
- La tekstoj de la ŝaltilo kaj de la serĉo en notoj/taglibro (kaj la sufiksoj de la aŭtomate generitaj alireblaj nomoj) disponeblas en 8 lingvoj (ro, en, fr, it, es, pt, de, hu; la lingvo estas prenita el la aplikaĵaj agordoj); en la aliaj interfacaj lingvoj ili aperas angle. La tradukoj fr/it/es/pt/de/hu estas aŭtomataj kaj **ne estis kontrolitaj de denaska parolanto.**
- `fff.config.json` markas la aplikaĵon kiel „mem-modifan“ (la butono Konservi elŝutas kopion kun enigitaj datumoj); la dialogo de la ilaro avertas, ke la haketo de la konservita kopio diferencas.

## Uzogvido

1. Malfermu `index.html`. En la Dashboard trairu la malkovrajn taskojn en la listo „Taskoj“.
2. Navigu inter la moduloj per la flankstango (☰ sur mallarĝaj ekranoj).
3. Ŝanĝu la lingvon per la lingvoelektilo en la supra breto aŭ el Settings.
4. Elektu la temon per la butono „Temo“ (30 temoj) aŭ el „Custom Studio“.
5. Aldonu enhavon en la moduloj (butono „+ Aldoni“; notoj akceptas Markdown).
6. **Por konservi viajn datumojn:** premu „💾 Konservi“ (aŭ Settings → Konservi); elŝutiĝas nova HTML-dosiero kun ĉiuj datumoj. Uzu tiun dosieron ekde tiam.
7. Savkopio: Settings → „Eksporti JSON“; restarigu per la JSON-importo en Settings.
8. Por restarigi la aplikaĵon kaj elekti la lingvon: Settings → „Clean Quine“.
9. La kartojn de la dashboard eblas reordigi per „✏️ Redakta reĝimo“ (poste „Preta“).

## Privateco kaj reto

- **Konservado:** la ĉefa datumobjekto estas en la HTML-dosiero; krome `localStorage` uzas la ŝlosilon `omnihost_db` (post „Konservi“ ĝi estas aŭtomate rekonstruata, por ke la kopio `.fff.json` povu ĝin inkluzivi). Krom se vi eksportas ĝin ĉifrite, la kopio `.fff.json` enhavas la pasvortojn kaj sekretojn de la aplikaĵo kiel klartekston: uzu la eksporton ĉifritan per pasvorto.
- **Reto:** la kodo enhavas kelkajn alvokojn al triaj partioj, limigitajn de la CSP-politiko (`connect-src`) al kvar gastigantoj; ĉiuj eliras nur post ago de vi:
  - `geocoding-api.open-meteo.com` kaj `api.open-meteo.com` — la vetera karto en la Dashboard estas **MALŜALTITA implicite**; per klako sur „Montri lokan veteron“ (laŭvola, memorata en la agordoj en la dosiero; malŝaltebla per „Malŝalti veteron“), la urbo dedukita el la horzono de la retumilo estas sendata por geokodado, poste la koordinatoj por la prognozo; la rezultoj estas kaŝmemorataj 30 minutojn. Sen klako, neniu peto eliras ĉe la ŝargo;
  - `api.dictionaryapi.dev` — nur kiam vi uzas la vortaran serĉon (la serĉata vorto; eble la prononca sono de la sama gastiganto);
  - `api.mymemory.translated.net` — nur kiam vi uzas la tradukon en Utilities (la tradukenda teksto).
- **Pasvortoj kaj sekretoj:** la moduloj Security/Passwords/TOTP konservas la datumojn kiel klartekston en la JSON-objekto en la dosiero kaj en `localStorage` (`omnihost_db`); la modulo „Encrypt“ estas aparta. La protekto en la retumilo estas nur ornama (la noto aperas ankaŭ sur la paĝo Passwords). La ekzemplaj enskriboj estas publikaj testaj akreditaĵoj (la Stripe-ŝlosiloj el la dokumentaro estis anstataŭigitaj per lokokupilo). Ne konservu ĉi tie gravajn pasvortojn sur komuna komputilo kaj ne distribuu la konservitan dosieron.
- Ligiloj al aliaj retejoj (ekz. github.com, trade-free.org, apps.yunohost.org) malfermiĝas nur per klako.
- Neniu analizado, konto aŭ propra servilo.

## Averto

Persona organiza ilo, nur por informo. La moduloj de la grupoj „Health“ kaj „Finance“ (simptoma taglibro, alergioj, suplementoj, financaj kalkuliloj, imposta taksilo ktp.) ne donas medicinajn aŭ financajn konsilojn kaj ne anstataŭas fakulon. La citaĵoj kaj ekzemplaj tekstoj en la vikio estas pruva enhavo kaj ne estis kontrolitaj pri atribuo.

## Loka / senreta funkciado

Elŝutu `index.html` (kaj la dosierujon `vendor/`, kiu enhavas `jsQR.js` por la QR-skanilo) kaj malfermu ĝin en retumilo. Preskaŭ ĉiuj moduloj funkcias sen interreto; vetero, vortaro kaj tradukado bezonas konekton.

## Licenco

MIT — vidu la dosieron LICENSE. La paĝo „Licenses“ en la aplikaĵo, la dosiera kapo kaj la vikiaj tekstoj diras la samon (MIT). Triaj komponantoj (ekz. jsQR, qrcodejs) restas sub siaj propraj licencoj, listigitaj en la paĝo „Licenses“. NOTICE: la kompleta listo de enigitaj triaj komponantoj (jsQR 1.4.0 Apache-2.0; la tiparoj JetBrains Mono, DM Sans, Playfair Display sub SIL OFL 1.1; la emblemo Trade-Free; interretaj servoj) kun versioj kaj kopirajtoj troviĝas en [NOTICE.md](NOTICE.md).

## Revizio

2026-10-10: kontrolita en la retumilo (0 JS-eraroj; en tiu dato ekzistis aŭtomata peto al Open-Meteo, nun forigita). Riparita stored XSS (la kampoj `priority` de taskoj kaj `module` de la fluo), kiu povus esti ekigita per malica JSON-importo, plus alirebleco (nomoj por kontroloj, kontrasto, Markdown-listoj). Rondo 2 (2026-10-11): la licenco unuigita al CC0 (la paĝo „Licenses“, vikio, memorkarto); la vetero en la Dashboard nun estas laŭvola (neniu aŭtomata peto ĉe la ŝargo); la senmova teksto „nenio estas sendata ien“ en la karto About estis akordigita kun tiu en i18n; la Stripe-testaj ŝlosiloj anstataŭigitaj per lokokupilo.

## Historio / Ŝanĝoprotokolo

### 2.2.0 — 2026-10-27
- Maldiligenta ŝargado de la 71 ne-angla interfacaj lingvopakoj (neaktivaj JSON-blokoj legataj ĉe la unua uzo per getter), konservante unu dosieron, senrete; enhavo identa al 2.1.0, kontrolita per `tests/lazy-i18n.test.mjs` (16 kontroloj). Dosiero 5,45 → 4,04 MB. Maldiligenta ŝargado de la modulkodo mem restas planita.

### 2.1.0 — 2026-10-27
- Nova gvidata turo (butono 🧭, 6 paŝoj, 8 lingvoj), laŭvola; testo `tests/tour.test.mjs` (38 kontroloj, labortablo kaj 360 px).
- README: modulserĉo kaj laborspacoj notitaj kiel jam ĉeestantaj; dispartigo de la grandeco (la cifero „~4 MB“ estis malaktuala: la dosiero estas ~5,4 MB); maldiligenta ŝargado de moduloj dokumentita kiel planita, kun la kialo.
- Tekstoj en 8 lingvoj (fr/it/es/pt/de/hu estas aŭtomataj, ne denaske kontrolitaj).

### 2.0.0 — 2026-10-26

- **Laborspacoj** (butono 🗂 en la supra breto): modulaj profiloj — All, Home, Office, School — plus viaj propraj, konservitaj el la nuna videbleco (maksimume 12). Laborspaco nur kaŝas flankstangajn paĝojn; neniu datumo estas forigita, kaj Dashboard kaj Settings ĉiam restas videblaj. Riparo: kaŝitaj moduloj nun estas reaplikataj ĉe la starto.
- **Pligrandigita komandbreto Ctrl/Cmd+K**: ŝanĝas laborspacojn kaj serĉas (tolerante erarojn, ignorante diakritojn) lokajn datumojn en ~35 kolektoj, ne nur notoj kaj taglibro. Pasvortoj, sekuraj notoj kaj sanaj datumoj estas ekskluditaj. Moduloj en kaŝitaj paĝoj ne plu aperas en la saltlisto.

### 1.3.10 — 2026-10-23

- Alirebleco: sur tuŝekranoj (`pointer:coarse`) malgrandaj butonoj, elektiloj, tekstokampoj kaj la flankstanga navigado estas almenaŭ 44×44 px (ili estis 23–36 px). Neniu ŝanĝo sur labortablo.

### 1.3.9 — 2026-10-22

Sekureco: neniuj enliniaj traktiloj plu, strikta CSP, laŭvola ĉefa pasvorto.

- **Evento-delegado:** ĉiuj 1.395 enliniaj traktiloj (`onclick=`, `onchange=`, `oninput=` ktp., en la senmova HTML kaj en la JS-ŝablonoj) estis anstataŭigitaj per atributoj `data-act` / `data-a1…` kaj unu dispeĉero sur `document`, kiu alvokas funkciojn el blanka tabelo (455 agoj). La konduto estas senŝanĝa (kontrolite per aŭtomata ekvivalenteca legilo: 1.190 el 1.191 apartaj lokoj identaj, la sola diferenco estas la hazarda pasvorta generilo).
- **Strikta CSP:** `'unsafe-inline'` estis forigita el `script-src` (nur `'self' blob:` kaj sha256-haketoj de la realaj enliniaj skriptoj); la escepto estis forigita el `fff.config.json`; `fixcsp`, `info` kaj la strikta `check` pasas sen esceptoj. „Save Minified“ ne plu reskribas skriptojn (ĝi nuligus la haketojn). `style-src` ankoraŭ permesas `'unsafe-inline'`.
- **Laŭvola ĉefa pasvorto** (Settings): ĉifras la sentemajn kampojn (pasvortoj, 2FA-ŝlosiloj, trezoraj enskriboj) per AES-256-GCM, PBKDF2-SHA256 600.000 iteracioj, aparta salt/IV por kampo; petata ĉe la unua aliro al la modulo, konservata nur en memoro dum la sesio (aŭtomata ŝlosado post 15 min da senaktiveco); ŝanĝo, malŝalto, migrado el klarteksto; mesaĝoj en 8 lingvoj. La kopio `.fff.json` konservas tiujn kampojn ĉifritaj. Ne ekzistas rehavigo: perdita ĉefa pasvorto ne povas esti restarigita krom per forviŝo de la protektitaj datumoj.
- La denaskaj dialogoj `confirm`/`prompt` estis anstataŭigitaj per dialogoj en la paĝo (komuna modulo `dialog`); interfacaj tradukoj kompletigitaj (i18n-pariteco).
- Aldonita `NOTICE.md` (triaj komponantoj). Riparita: la elŝuto de Scratchpad erare uzis `document.URL`.
- Testoj: `tests/master-pw.test.mjs` (nova), `audit-r10`, `fff-r8` kaj `restore-r6` ĝisdatigitaj/pasantaj.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma tekstgrandeco; tuŝcelaj areoj kaj tekstgrandeco korektitaj.

- 1.3.7 — 2026-10-22: sekureco. La datumoj (localStorage, la kopio enigita en la dosiero kaj ĉiu importita JSON aŭ `.fff.json`-savkopio) nun estas validigataj kontraŭ skemo: la ID-oj devas kongrui kun `^[A-Za-z0-9_-]{1,64}$`, tipoj kaj grandecoj estas kontrolataj, nesekuraj ŝlosiloj (`__proto__` …) kaj tekstoj estas riparataj aŭ forigataj, kun mesaĝo en 8 lingvoj. Ĉiu valoro venanta el la datumoj kaj metata en enlinian traktilon aŭ ŝablonon estas eskapita (`jsa()`/`esc()`), do malamika savkopio ne plu povas plenumi kodon nek legi `localStorage.omnihost_db`. La neĉifrita kopio `.fff.json` de la ilaro ne plu enhavas pasvortojn, 2FA-ŝlosilojn nek trezorajn enskribojn (la kopio farita per pasvorto restas kompleta kaj ĉifrita); noto en Settings tion klarigas. Ne farita: la CSP ankoraŭ havas `'unsafe-inline'` (restas ĉirkaŭ 1.390 enliniaj traktiloj; ilia migrado al `addEventListener` estas pli granda refaktorado). Nova testo: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iteracioj, protekto kontraŭ clickjacking
- 1.3.1 — 2026-10-19: la rapida modulŝaltilo (`Ctrl/Cmd+K`, la butono 🔍) kun la serĉo en notoj kaj taglibro, la aŭtomataj alireblaj nomoj por kontroloj sen etikedo kaj la hokoj „lasta savkopio“ de la kopio `.fff.json` (ĉio priskribita supre) ĉeestas en la nuna versio: ili estis erare forigitaj en pli frua purigado kaj restarigitaj, kun iliaj tekstoj nun en 8 lingvoj. Riparita: skriptaj haketoj aldonitaj al la CSP de la paĝo apud `'unsafe-inline'` igis la retumilon bloki ĉiun enlinian traktilon (`onclick=` ktp.); la haketoj estis forigitaj kaj la CSP konservas `script-src 'self' 'unsafe-inline' blob:` kiel antaŭe.

- 1.1.0 — 2026-10-14: malpreciza serĉo en notoj kaj taglibro en `Ctrl/Cmd+K` (FFF.search); kopio `.fff.json` per la komunaj moduloj (core, label, bundle, search); novaj testoj: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (unua numerita versio; en la flankstango, kun etikedo tradukita en la 71 lingvojn).

**Rondo 7 — 11 oktobro 2026**.
- Riparita: sur mallarĝaj ekranoj, la donaca rubando kovris la piedlinian noton en la malfermita flankstango (la averto „Persona organizilo, nur por informo…“); la flankstango nun havas spacon malsupre por la rubando (kaj perdas ĝin se la rubando estas kaŝita).
- Kontrolita, ne reprodukita: la prokrasto de la evento `load` senrete (en la testo, `load` ekbrulas je ~0,9 s, reto blokita).
- Senŝanĝa: la enliniaj traktiloj restas (la kialo de Rondo 6 validas).

**Rondo 6 — 11 oktobro 2026**.
- Nova: rapida modulŝaltilo — `Ctrl/Cmd+K` aŭ la butono 🔍 en la supra breto; ĝi serĉas inter la 141 moduloj laŭ nomo aŭ grupo, navigado per ↑↓, Enter malfermas. La klavo `Esc` nun fermas ĉiun dialogon.
- Encrypt / Decrypt: videbla stato (kun `aria-live`) sub la eliga kampo por sukceso/malsukceso, ne nur toast.
- La supra breto rompiĝas en du vicojn sur mallarĝaj ekranoj (ĝi ne plu detranĉas la butonojn); la enhavo havas spacon malsupre por la donaca butono.
- Senŝanĝa: la enliniaj traktiloj (~1400) restas — la dosiero estas konservata kiel „quine“ per `outerHTML`, kaj „minify“ reskribas la skripton, do haket-bazita CSP nuligus la konservitajn dosierojn.

**Rondo 5 — 11 oktobro 2026**.
- Malĉifrado per malĝusta pasvorto nun malplenigas la eligan kampon (la malnova teksto ne plu restas).
- La donaca mesaĝo ne plu kovras la redaktan butonon de la dashboard (la butono estis movita pli alten; la enhavo havas spacon malsupre); la mesaĝo estas orientilo `complementary`.
- Alirebleco: nomo por la lingvoelektilo, ĝusta ordo de titoloj en la kalendaro; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.
- Senŝanĝa: la 1377 enliniaj traktiloj (`onclick=` ktp.) restas; la kvalito de la tradukoj en la 71 lingvojn ne povas esti kontrolita.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță. Kontakto: alexio@trom.tf

## Resumo

OmniHost estas unudosiera „quine“ persona produktiveca ilaro (notoj, planilo, financoj, lernado, iloj, sekureco kaj pli; 30 temoj; interfaco en 71 lingvoj). La datumoj loĝas en la HTML-dosiero kaj en localStorage (`omnihost_db`); „Konservi“ elŝutas kopion kun enigitaj datumoj. Reta uzo estas limigita al Open-Meteo (dashboard-vetero, laŭvola), dictionaryapi.dev (vortaro) kaj MyMemory (tradukado). Licenco MIT.

### 1.3.5 — 2026-10-22
- Alirebleco kaj poŝtelefonoj: unu sola H1 sur la paĝo (Markdown-titoloj fariĝas H2), tekstoj de almenaŭ 12px kaj tuŝcelaj areoj de almenaŭ 24px.

### 1.3.4 — 2026-10-22
- Restantaj anglaj etikedoj kaj tekstoj en la aliaj lingvoj estas tradukitaj (modulaj priskriboj, sekureca kontrollisto, HTTP-referenco, kalendaraj monatnomoj, kategorioj kaj statoj, ekzercoj kaj manĝoj, profila teksto) kaj la alireblaj nomoj de la lingvoelektiloj de la Tradukilo kaj Vortaro nun sekvas la interfacan lingvon. Propraj nomoj, citaĵoj, kodo kaj identigiloj restas kiel verkitaj.

### 1.3.3 — 2026-10-22
- La modula dokumentaro (gvidiloj kaj superrigardoj) nun estas tradukita en ĉiujn 8 lingvojn, kaj la bonvena enhavo (taskoj, taglibro, kontaktoj, celoj, receptoj, memorkartoj kaj aliaj demonstraj datumoj) sekvas la interfacan lingvon, ankaŭ kiam vi poste ŝanĝas ĝin. Redaktitaj eroj restas netuŝitaj; kelkaj modulaj etikedoj estis ankaŭ tradukitaj (citaĵoj konservas sian originalan lingvon kaj atribuon).

### 1.3.2 — 2026-10-22
- La flankstanga rezigno de respondeco nun estas montrata en unu sola lingvo, kaj la bonvenaj taskoj, la demonstra aktivecfluo kaj kelkaj ŝvebaj indikoj kaj etikedoj estas tradukitaj en la interfacajn lingvojn (la citaĵtekstoj kaj la aliaj demonstraj datumoj restas kiel verkitaj).
