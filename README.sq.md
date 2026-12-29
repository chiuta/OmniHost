# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Jashtë linje:** kërkon internet për motin, fjalorin dhe përkthimin (vetëm sipas kërkesës)

Një suitë personale produktiviteti në një skedar të vetëm HTML („quine"): shënime, planifikues, financa, mësim, mjete dhe shumë module, e frymëzuar nga YunoHost.

**Drejtpërdrejt:** https://chiuta.github.io/OmniHost/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

OmniHost është një skedar `index.html` (~4,0 MB) që funksionon si një aplikacion i plotë personal, pa server dhe pa llogari. Të dhënat ruhen në një objekt JSON brenda skedarit (`omnihost-store`); butoni „Ruaj" shkarkon një kopje të aplikacionit me të gjitha të dhënat të përfshira. Ndërfaqja shfaq „141 module", dhe përshkrimi në faqe e quan „Single-File Sovereignty" („sovranitet me një skedar të vetëm"). Ndërfaqja e parazgjedhur është në anglisht.

## Veçoritë

Shiritat anësorë i grupojnë modulet (me numrin e elementeve të shfaqur në aplikacion):

- **Përmbledhje:** Paneli (një kartë me përshëndetje, orë, mot, citat, statistika të shpejta, kalendar, detyra / Kanban, numërim mbrapsht, aktivitet, „Rreth OmniHost"), Statistikat e jetës, Statistikat, Eksporti.
- **Krijo:** Studio e shkrimit (Shënime, Ditar, Bllok i shpejtë, Blog, Takime, Letra, Ditar ndryshimesh, Njohuri, Citime, Redaktues, Prompte, Pipeline, Thënie).
- **Organizo:** Planifikuesi (kalendar, javë, vit, rutina, vakte, pastrim, sprint), Financa, Njerëzit, Koleksionet.
- **Produktiviteti**, **Shëndeti**, **Mësimi** (përfshirë kartat e mësimit).
- **Mjete:** Kutia e mjeteve për zhvilluesit, Studio krijuese, Shërbime (përfshirë fjalorin dhe përkthimin, gjeneratorin dhe skanerin e kodeve QR), Dokumente.
- **Siguria:** Siguria (përfshirë çelësat). **Meta:** Aktiviteti, Cilësimet.
- Vija kohore (Universi, Galaktika, Sistemi Diellor, gjeologjike, historike etj.) dhe një wiki e integruar me udhëzues për modulet, te Shënimet.
- 30 tema pamore dhe një „Custom Studio"; mënyrë redaktimi e panelit (rirenditje me zvarritje, ndryshim përmasash).
- Ndërfaqe në 71 gjuhë, përfshirë rumanishten.
- Ndërruesi i shpejtë i moduleve (`Ctrl/Cmd+K`).
- Eksport / import JSON, rivendosje te „Clean Quine", shikim i burimit dhe një faqe „Licencat" (kreditet e komponentëve, përfshirë jsQR dhe qrcodejs).
- **Turi i udhëhequr (2.1.0):** butoni 🧭 në shiritin e sipërm nis një tur me 6 hapa (8 gjuhë; anglisht në të tjerat): shiriti anësor i grupuar, hapësirat e punës, `Ctrl/Cmd+K`, tema dhe gjuha, Ruaj (ku jetojnë të dhënat tuaja) dhe privatësia. Është opsional, vetëm thekson kontrollet ekzistuese, nuk ruan asgjë dhe nuk dërgon asgjë; Esc ose „Mbyll turin" e përfundon; funksionon në ekrane me gjerësi telefoni (dialogu bëhet panel i poshtëm). I përgjigjet shqetësimit se 141 module mund ta dekurajojnë një fillestar: nisni me Panelin dhe Shënimet, fshihni të tjerat me një hapësirë pune.
- **Kërkimi i moduleve - ekziston tashmë, i pandryshuar:** `Ctrl/Cmd+K` (ose 🔍) kërkon në 141 modulet sipas emrit dhe grupit (që nga 1.3.1) dhe, që nga 2.0.0, edhe në të dhënat tuaja lokale; *hapësirat e punës* (2.0.0) fshehin faqet që nuk i përdorni.
- **Rreth madhësisë (~5,4 MB në 2.1.0, ~4,0 MB që nga 2.2.0), e matur në 2.0.0 sipas intervaleve të rreshtave (përafërsisht):** rreth 3,8 MB është skript (përfshirë përkthimet e ndërfaqes), 0,7 MB të dhënat fillestare të wiki-t të përkthyer, 0,3 MB shkronja të integruara, 0,3 MB HTML i faqeve, 0,1 MB të dhënat tuaja dhe 0,1 MB kompleti i përbashkët; `vendor/jsQR.js` (0,26 MB) është i ndarë.
- **Ngarkimi i vonuar i paketave gjuhësore të ndërfaqes (2.2.0):** nga ~3,5 MB skript, rreth 2,3 MB (65%) ishin përkthimet e ndërfaqes të 72 gjuhëve, të gjitha të analizuara dhe të ekzekutuara në çdo nisje. Tani vetëm anglishtja (gjuha rezervë) është kod; 71 gjuhët e tjera janë blloqe JSON joaktive (`<script type="application/json" id="oh-lp-xx">`) në të njëjtin skedar, të ngarkuara dhe të analizuara në leximin e parë të `I18N.xx` (për shembull kur ndërroni gjuhën), nëpërmjet një getter-i të vetisë, kështu që asnjë kod tjetër nuk u ndryshua. Prapë **një skedar, jashtë linje, pa rrjet, pa `eval`, pa shtresë shtesë dekompresimi**; „Ruaj" i mban blloqet në kopjen e ruajtur. Verifikuar nga `tests/lazy-i18n.test.mjs`: të 72 gjuhët janë identike me 2.1.0 (të njëjtat çelësa, vlera dhe renditje çelësash, e kontrolluar me shenja gishtash të llogaritura në skedarin 2.1.0), edhe në një kopje të ruajtur me „Ruaj". E matur (Chromium pa kokë në një kontejner të përbashkët shumë të ngarkuar, pra vetëm orientuese; përsëritni në kompjuterin tuaj): skedari 5,45 → 4,04 MB; heap-i JS në ngarkim 8,4 → 4,8 MB; mediana e DOMContentLoaded përafërsisht 9-9,5 s → 4-6,5 s në të njëjtat kushte me zhurmë (koha e skriptit ~1,4-1,8 s → ~1,2 s).
- **Planifikuar (e pazbatuar): ngarkimi i vonuar i vetë kodit të moduleve.** Kodi i ~140 moduleve (rreth 0,7 MB funksione), fjalori i shtesave të ndërfaqes (`UIX_DICT`, ~0,2 MB) dhe të dhënat fillestare të wiki-t të përkthyer (0,7 MB JSON) analizohen ende në nisje. Ndarja e kodit të moduleve në një „quine" me një skedar të vetëm do të kërkonte një ngarkues për blloqet e shtyra dhe një auditim të kujdesshëm të varësive mes moduleve (gjendja globale, lista e lejuar e trajtuesve inline `OH_ACT`), gjë që nuk mund të bëhej në mënyrë të sigurt në këtë raund. Hapësirat e punës ende zvogëlojnë atë që shihni, jo atë që analizon shfletuesi.

## Veçori të reja (1.1.0)

- **Kërkim në shënime dhe ditar** në ndërruesin `Ctrl/Cmd+K`: poshtë listës së moduleve shfaqet një seksion „Në shënime dhe ditar" (BM25, toleranca ndaj gabimeve të shtypjes, diakritikët shpërfillen); një klikim ose Enter hap shënimin ose hyrjen e ditarit.
- Kopje rezervë `.fff.json` (moduli i përbashkët „fff-kit", lokal, pa rrjet): hapet nga dialogu që shfaqet kur klikoni versionin në fund të faqes (eksport, eksport i enkriptuar me fjalëkalim, import me konfirmim, fshirje e të dhënave të aplikacionit). Kopja mbulon bazën e të dhënave të aplikacionit (`omnihost_db`); gjatë importit, kopja e importuar ka përparësi mbi të dhënat në skedar. Një eksport shënon „kopjen e fundit rezervë".
- Dialogu i ndërruesit tani ka rolin e dialogut (aksesueshmëri). Trajtuesit inline ekzistues nuk u modifikuan.
- Tekstet e ndërruesit dhe të kërkimit në shënime/ditar (dhe prapashtesat e emrave të aksesueshëm të gjeneruar automatikisht) ofrohen në 8 gjuhë (ro, en, fr, it, es, pt, de, hu; gjuha merret nga cilësimet e aplikacionit); në gjuhët e tjera të ndërfaqes shfaqen në anglisht. Përkthimet fr/it/es/pt/de/hu janë automatike dhe **nuk janë verifikuar nga një folës amtare.**
- `fff.config.json` e shënon aplikacionin si „vetëndryshues" (butoni Ruaj shkarkon një kopje me të dhënat të përfshira); dialogu i kompletit paralajmëron se hash-i i kopjes së ruajtur ndryshon.

## Udhëzues përdorimi

1. Hapni `index.html`. Në Panel, kaloni nëpër detyrat e zbulimit në listën „Detyrat".
2. Lëvizni mes moduleve nga shiriti anësor (☰ në ekrane të ngushta).
3. Ndryshoni gjuhën nga përzgjedhësi i gjuhës në shiritin e sipërm ose nga Cilësimet.
4. Zgjidhni temën nga butoni „Tema" (30 tema) ose nga „Custom Studio".
5. Shtoni përmbajtje në module (butoni „+ Shto"; shënimet pranojnë Markdown).
6. **Për të ruajtur të dhënat tuaja:** shtypni „💾 Ruaj" (ose Cilësimet → Ruaj); shkarkohet një skedar i ri HTML me të gjitha të dhënat. Përdoreni atë skedar nga ai moment e tutje.
7. Kopje rezervë: Cilësimet → „Eksporto JSON"; rikthim me importin JSON në Cilësimet.
8. Për të rivendosur aplikacionin dhe zgjedhur gjuhën: Cilësimet → „Clean Quine".
9. Kartat e panelit mund të rirenditen nga „✏️ Mënyra e redaktimit" (pastaj „U krye").

## Privatësia dhe rrjeti

- **Ruajtja:** objekti kryesor i të dhënave është në skedarin HTML; përveç kësaj, `localStorage` përdor çelësin `omnihost_db` (pas „Ruaj" rindërtohet automatikisht, që kopja `.fff.json` ta përfshijë). Nëse nuk e eksportoni të enkriptuar, kopja `.fff.json` përmban fjalëkalimet dhe sekretet e aplikacionit si tekst të thjeshtë: përdorni eksportin e enkriptuar me fjalëkalim.
- **Rrjeti:** kodi përmban disa thirrje te palë të treta, të kufizuara nga politika CSP (`connect-src`) në katër hoste; të gjitha dalin vetëm pas një veprimi tuajin:
  - `geocoding-api.open-meteo.com` dhe `api.open-meteo.com` — karta e motit në Panel është **e ÇAKTIVIZUAR si parazgjedhje**; me klikimin e „Shfaq motin lokal" (opt-in, i kujtuar në cilësimet në skedar; mund të çaktivizohet me „Çaktivizo motin"), qyteti i nxjerrë nga zona kohore e shfletuesit dërgohet për gjeokodim, pastaj koordinatat për parashikimin; rezultatet ruhen në cache për 30 minuta. Pa klikim, asnjë kërkesë nuk del gjatë ngarkimit;
  - `api.dictionaryapi.dev` — vetëm kur përdorni kërkimin në fjalor (fjala e kërkuar; ndoshta tingulli i shqiptimit nga i njëjti host);
  - `api.mymemory.translated.net` — vetëm kur përdorni përkthimin te Shërbimet (teksti për t'u përkthyer).
- **Fjalëkalimet dhe sekretet:** modulet Siguria/Fjalëkalimet/TOTP i ruajnë të dhënat si tekst të thjeshtë në objektin JSON në skedar dhe në `localStorage` (`omnihost_db`); moduli „Enkripto" është i veçantë. Mbrojtja në shfletues është vetëm kozmetike (shënimi shfaqet edhe në faqen Fjalëkalimet). Hyrjet shembull janë kredenciale testimi publike (çelësat Stripe nga dokumentacioni u zëvendësuan me një vendmbajtës). Mos ruani këtu fjalëkalime të rëndësishme në një kompjuter të përbashkët dhe mos e shpërndani skedarin e ruajtur.
- Lidhjet te faqe të tjera (p.sh. github.com, trade-free.org, apps.yunohost.org) hapen vetëm me klikim.
- Pa analitikë, pa llogari dhe pa server të vetin.

## Paralajmërim

Një mjet personal organizimi, vetëm për informim. Modulet në grupet „Shëndeti" dhe „Financa" (ditari i simptomave, alergjitë, suplementet, kalkulatorët financiarë, vlerësuesi i tatimit etj.) nuk ofrojnë këshilla mjekësore apo financiare dhe nuk zëvendësojnë një specialist. Citatet dhe tekstet shembull në wiki janë përmbajtje demonstruese dhe nuk janë kontrolluar për atribuim.

## Ekzekutimi lokal / jashtë linje

Shkarkoni `index.html` (dhe dosjen `vendor/`, që përmban `jsQR.js` për skanerin QR) dhe hapeni në një shfletues. Pothuajse të gjitha modulet funksionojnë pa internet; moti, fjalori dhe përkthimi kërkojnë lidhje.

## Licenca

MIT — shihni skedarin LICENSE. Faqja „Licencat" në aplikacion, titulli i skedarit dhe tekstet e wiki-t thonë të njëjtën gjë (MIT). Komponentët e palëve të treta (p.sh. jsQR, qrcodejs) mbeten nën licencat e tyre, të listuara në faqen „Licencat". NOTICE: lista e plotë e komponentëve të integruar të palëve të treta (jsQR 1.4.0 Apache-2.0; shkronjat JetBrains Mono, DM Sans, Playfair Display nën SIL OFL 1.1; logoja Trade-Free; shërbime në internet) me versionet dhe të drejtat e autorit është në [NOTICE.md](NOTICE.md).

## Auditi

2026-10-10: verifikuar në shfletues (0 gabime JS; në atë datë kishte një kërkesë automatike te Open-Meteo, tani e hequr). U rregullua një XSS i ruajtur (fushat `priority` të detyrave dhe `module` të kanalit) që mund të shkaktohej përmes një importi JSON keqdashës, plus aksesueshmëria (emra për kontrollet, kontrasti, listat Markdown). Raundi 2 (2026-10-11): licenca u unifikua në CC0 (faqja „Licencat", wiki, karta e mësimit); moti në Panel tani është opt-in (pa kërkesë automatike gjatë ngarkimit); teksti statik „asgjë nuk dërgohet askund" në kartën Rreth u përputh me atë në i18n; çelësat testues Stripe u zëvendësuan me një vendmbajtës.

## Historiku / Ditari i ndryshimeve

### 2.2.0 — 2026-10-27
- Ngarkim i vonuar i 71 paketave gjuhësore të ndërfaqes jo-angleze (blloqe JSON joaktive të lexuara në përdorimin e parë përmes një getter-i), duke e mbajtur një skedar, jashtë linje; përmbajtje identike me 2.1.0, e kontrolluar nga `tests/lazy-i18n.test.mjs` (16 kontrolle). Skedari 5,45 → 4,04 MB. Ngarkimi i vonuar i vetë kodit të moduleve mbetet i planifikuar.

### 2.1.0 — 2026-10-27
- Tur i ri i udhëhequr (butoni 🧭, 6 hapa, 8 gjuhë), opsional; testi `tests/tour.test.mjs` (38 kontrolle, desktop dhe 360 px).
- README: kërkimi i moduleve dhe hapësirat e punës u shënuan si ekzistuese tashmë; ndarja e madhësisë (shifra „~4 MB" ishte e vjetruar: skedari është ~5,4 MB); ngarkimi i vonuar i moduleve u dokumentua si i planifikuar, me arsyen.
- Tekste në 8 gjuhë (fr/it/es/pt/de/hu janë automatike, jo të verifikuara nga folës amtare).

### 2.0.0 — 2026-10-26

- **Hapësirat e punës** (butoni 🗂 në shiritin e sipërm): profile modulesh — Të gjitha, Shtëpi, Zyrë, Shkollë — plus të vetat, të ruajtura nga dukshmëria aktuale (maks. 12). Një hapësirë pune vetëm fsheh faqet e shiritit anësor; asnjë e dhënë nuk fshihet, dhe Paneli dhe Cilësimet mbeten gjithmonë të dukshme. Rregullim: modulet e fshehura tani zbatohen sërish në nisje.
- **Shiriti i komandave Ctrl/Cmd+K i zgjeruar**: ndërron hapësirat e punës dhe kërkon (me tolerancë ndaj gabimeve, pa ndjeshmëri ndaj diakritikëve) të dhëna lokale në ~35 koleksione, jo vetëm shënime dhe ditar. Fjalëkalimet, shënimet e sigurta dhe të dhënat shëndetësore përjashtohen. Modulet në faqe të fshehura nuk shfaqen më në listën e kalimit.

### 1.3.10 — 2026-10-23

- Aksesueshmëria: në ekranet me prekje (`pointer:coarse`) butonat e vegjël, përzgjedhësit, fushat e tekstit dhe navigimi i shiritit anësor janë të paktën 44×44 px (ishin 23–36 px). Pa ndryshim në desktop.

### 1.3.9 — 2026-10-22

Siguria: pa trajtues inline, CSP e rreptë, fjalëkalim kryesor opsional.

- **Delegimi i ngjarjeve:** të gjithë 1395 trajtuesit inline (`onclick=`, `onchange=`, `oninput=` etj., në HTML-në statike dhe në shabllonet JS) u zëvendësuan me atribute `data-act` / `data-a1…` dhe një dërgues të vetëm në `document` që thërret funksione nga një tabelë e lejuar (455 veprime). Sjellja është e pandryshuar (kontrolluar nga një lexues automatik ekuivalence: 1190 nga 1191 vende të dallueshme identike, e vetmja ndryshim është gjeneruesi i fjalëkalimeve të rastësishme).
- **CSP e rreptë:** `'unsafe-inline'` u hoq nga `script-src` (vetëm `'self' blob:` dhe hash-et sha256 të skripteve inline reale); përjashtimi u hoq nga `fff.config.json`; `fixcsp`, `info` dhe `check` i rreptë kalojnë pa përjashtime. „Ruaj të minimizuar" nuk i rishkruan më skriptet (do t'i bënte hash-et të pavlefshme). `style-src` ende lejon `'unsafe-inline'`.
- **Fjalëkalim kryesor opsional** (Cilësimet): enkripton fushat e ndjeshme (fjalëkalime, çelësa 2FA, hyrje kasaforte) me AES-256-GCM, PBKDF2-SHA256 600 000 iteracione, kripë/IV i veçantë për çdo fushë; kërkohet në qasjen e parë në modul, mbahet vetëm në memorie gjatë sesionit (kyçje automatike pas 15 min pasivitet); ndryshim, çaktivizim, migrim nga teksti i thjeshtë; mesazhe në 8 gjuhë. Kopja `.fff.json` i mban këto fusha të enkriptuara. Nuk ka rikuperim: një fjalëkalim kryesor i humbur nuk mund të rivendoset përveçse duke fshirë të dhënat e mbrojtura.
- Dialogët amtare `confirm`/`prompt` u zëvendësuan me dialogë brenda faqes (moduli i përbashkët `dialog`); përkthimet e ndërfaqes u plotësuan (barazi i18n).
- U shtua `NOTICE.md` (komponentët e palëve të treta). Rregulluar: shkarkimi i Bllokut të shpejtë përdorte gabimisht `document.URL`.
- Testet: `tests/master-pw.test.mjs` (i ri), `audit-r10`, `fff-r8` dhe `restore-r6` të përditësuar/kalojnë.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit; objektivat e prekjes dhe madhësia e tekstit u korrigjuan.

- 1.3.7 — 2026-10-22: siguria. Të dhënat (localStorage, kopja e integruar në skedar dhe çdo kopje rezervë JSON ose `.fff.json` e importuar) tani validohen kundrejt një skeme: ID-të duhet të përputhen me `^[A-Za-z0-9_-]{1,64}$`, kontrollohen llojet dhe madhësitë, çelësat e pasigurt (`__proto__` …) dhe tekstet riparohen ose hiqen, me një mesazh në 8 gjuhë. Çdo vlerë që vjen nga të dhënat dhe vendoset në një trajtues inline ose shabllon escape-ohet (`jsa()`/`esc()`), kështu që një kopje rezervë armiqësore nuk mund të ekzekutojë më kod ose të lexojë `localStorage.omnihost_db`. Kopja `.fff.json` e pa-enkriptuar e kompletit nuk përmban më fjalëkalime, çelësa 2FA ose hyrje kasaforte (kopja e bërë me fjalëkalim mbetet e plotë dhe e enkriptuar); një shënim në Cilësimet e shpjegon. Nuk u bë: CSP ka ende `'unsafe-inline'` (mbeten rreth 1390 trajtues inline; migrimi i tyre te `addEventListener` është një rifaktorim më i madh). Test i ri: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracione, mbrojtje kundër clickjacking
- 1.3.1 — 2026-10-19: ndërruesi i shpejtë i moduleve (`Ctrl/Cmd+K`, butoni 🔍) me kërkimin në shënime dhe ditar, emrat e aksesueshëm automatikë për kontrollet pa etiketë dhe grepat e „kopjes së fundit rezervë" të kopjes `.fff.json` (të gjitha të përshkruara më sipër) janë të pranishme në versionin aktual: ishin hequr gabimisht në një pastrim të mëparshëm dhe u rikthyen, me tekstet e tyre tani në 8 gjuhë. Rregulluar: hash-et e skripteve të shtuara në CSP-në e faqes pranë `'unsafe-inline'` e bënin shfletuesin të bllokonte çdo trajtues inline (`onclick=` etj.); hash-et u hoqën dhe CSP e mban `script-src 'self' 'unsafe-inline' blob:` si më parë.

- 1.1.0 — 2026-10-14: kërkim i përafërt në shënime dhe ditar në `Ctrl/Cmd+K` (FFF.search); kopja `.fff.json` përmes moduleve të përbashkëta (core, label, bundle, search); teste të reja: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion (versioni i parë i numëruar; në shiritin anësor, me një etiketë të përkthyer në 71 gjuhë).

**Raundi 7 — 11 tetor 2026**.
- Rregulluar: në ekrane të ngushta, banderola e dhurimeve mbulonte shënimin në fund të shiritit anësor të hapur (paralajmërimi „Organizues personal, vetëm për informim…"); shiriti anësor tani ka hapësirë poshtë për banderolën (dhe e humb nëse banderola fshihet).
- Verifikuar, nuk u riprodhua: vonesa e ngjarjes `load` jashtë linje (në test, `load` ndodh në ~0,9 s, rrjeti i bllokuar).
- Pa ndryshim: trajtuesit inline mbeten (arsyeja nga Raundi 6 vlen).

**Raundi 6 — 11 tetor 2026**.
- E re: ndërruesi i shpejtë i moduleve — `Ctrl/Cmd+K` ose butoni 🔍 në shiritin e sipërm; kërkon mes 141 moduleve sipas emrit ose grupit, navigim me ↑↓, Enter hap. Tasti `Esc` tani mbyll çdo dialog.
- Enkripto / Dekripto: një gjendje e dukshme (me `aria-live`) poshtë fushës së daljes për sukses/dështim, jo vetëm toast.
- Shiriti i sipërm ndahet në dy rreshta në ekrane të ngushta (nuk i pret më butonat); përmbajtja ka hapësirë poshtë për butonin e dhurimit.
- Pa ndryshim: trajtuesit inline (~1400) mbeten — skedari ruhet si „quine" përmes `outerHTML`, dhe „minify" rishkruan skriptin, kështu që një CSP e bazuar në hash-e do t'i bënte të pavlefshëm skedarët e ruajtur.

**Raundi 5 — 11 tetor 2026**.
- Dekriptimi me fjalëkalim të gabuar tani e zbrazë fushën e daljes (teksti i vjetër nuk mbetet më).
- Mesazhi i dhurimit nuk e mbulon më butonin e redaktimit të panelit (butoni u zhvendos më lart; përmbajtja ka hapësirë poshtë); mesazhi është një pikëreferencë `complementary`.
- Aksesueshmëria: një emër për përzgjedhësin e gjuhës, renditje e saktë e titujve në kalendar; axe-core = 0 shkelje në 1280 dhe 360 px.
- Pa ndryshim: 1377 trajtuesit inline (`onclick=` etj.) mbeten; cilësia e përkthimeve në 71 gjuhë nuk mund të verifikohet.

## Autori

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Përmbledhje

OmniHost është një suitë personale produktiviteti „quine" me një skedar të vetëm (shënime, planifikues, financa, mësim, mjete, siguri e më shumë; 30 tema; ndërfaqe në 71 gjuhë). Të dhënat jetojnë brenda skedarit HTML dhe në localStorage (`omnihost_db`); „Ruaj" shkarkon një kopje me të dhënat të përfshira. Përdorimi i rrjetit kufizohet te Open-Meteo (moti në panel, opt-in), dictionaryapi.dev (fjalori) dhe MyMemory (përkthimi). Licencë MIT.

### 1.3.5 — 2026-10-22
- Aksesueshmëria dhe celulari: një H1 i vetëm në faqe (titujt Markdown bëhen H2), tekste të paktën 12px dhe objektiva prekjeje të paktën 24px.

### 1.3.4 — 2026-10-22
- Etiketat dhe tekstet e mbetura në anglisht në gjuhët e tjera u përkthyen (përshkrimet e moduleve, lista e kontrollit të sigurisë, referenca HTTP, emrat e muajve të kalendarit, kategoritë dhe statuset, ushtrimet dhe vaktet, teksti i profilit) dhe emrat e aksesueshëm të përzgjedhësve të gjuhës së Përkthyesit dhe Fjalorit tani ndjekin gjuhën e ndërfaqes. Emrat e përveçëm, citatet, kodi dhe identifikuesit mbeten siç u shkruan.

### 1.3.3 — 2026-10-22
- Dokumentacioni i moduleve (udhëzuesit dhe përmbledhjet) tani është përkthyer në të 8 gjuhët, dhe përmbajtja e mirëseardhjes (detyrat, ditari, kontaktet, objektivat, recetat, kartat e mësimit dhe të dhëna të tjera demonstruese) ndjek gjuhën e ndërfaqes, edhe kur e ndryshoni më vonë. Elementët e redaktuar lihen të paprekur; u përkthyen edhe disa etiketa modulesh (citatet e mbajnë gjuhën dhe atribuimin origjinal).

### 1.3.2 — 2026-10-22
- Mohimi i përgjegjësisë në shiritin anësor tani shfaqet në një gjuhë të vetme, dhe detyrat e mirëseardhjes, kanali demonstrues i aktivitetit dhe disa këshilla e etiketa u përkthyen në gjuhët e ndërfaqes (tekstet e citateve dhe të dhënat e tjera demonstruese mbeten siç u shkruan).
