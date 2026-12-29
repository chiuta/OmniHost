# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.3 · **Ultima renovatio:** 2026-11-22

**Status:** stabilis · **Extra rete:** interrete opus est ad tempestatem, lexicon et translationem (tantum rogatu)

Instrumentorum ad productivitatem privatorum copia in uno HTML-fasciculo („quine“): commentarii, ordinator, res pecuniariae, discere, instrumenta et multa moduli, ab YunoHost inspirata.

**In vivo:** https://chiuta.github.io/OmniHost/

![Imago tabulae](screenshot.en.png)

## Quid sit

OmniHost est fasciculus `index.html` (~4,0 MB), qui ut applicatio privata perfecta operatur, sine servo et sine ratione. Data in obiecto JSON intra fasciculum servantur (`omnihost-store`); bottonus „Servare“ exemplar applicationis cum omnibus datis insertis deponit. Interface „141 Modules“ ostendit, et descriptio in pagina eam „Single-File Sovereignty“ appellat. Interface praestituta Anglica est.

## Facultates

Latera moduli congregant (cum numero rerum in applicatione ostenso):

- **Conspectus:** Dashboard (tessera cum salutatione, horologio, tempestate, sententia, brevibus statisticis, kalendario, muneribus / Kanban, retrogrado numero, actione, „De OmniHost“), Life Stats, Stats, Export.
- **Creare:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Ordinare:** Planner (kalendarium, hebdomas, annus, consuetudines, cibi, purgatio, sprint), Finance, People, Collections.
- **Productivity**, **Health**, **Learning** (inclusis tesseris memoriae).
- **Instrumenta:** Dev Toolkit, Creative Studio, Utilities (inclusis lexico et translatione, generatore et lectore QR), Documents.
- **Securitas:** Security (inclusis clavibus). **Meta:** Activity, Settings.
- Lineae temporis (Universum, Galaxia, Systema Solare, geologica, historica etc.) et wiki insita cum ducibus modulorum, in Notes.
- 30 themata visualia et „Custom Studio“; modus emendandi tabulae (ordo mutatur trahendo, magnitudo mutatur).
- Interface in 71 linguis, inter quas Romanica.
- Mutator modulorum celer (`Ctrl/Cmd+K`).
- Exportatio / importatio JSON, restitutio ad „Clean Quine“, inspectio fontis et pagina „Licenses“ (gratiae componentibus, inclusis jsQR et qrcodejs).
- **Itinerarium ductum (2.1.0):** bottonus 🧭 in fascia superiore itinerarium sex graduum incipit (8 linguae; in ceteris Anglice): latus congregatum, spatia laboris, `Ctrl/Cmd+K`, thema et lingua, Servare (ubi data tua habitant) et secretum. Est ad libitum, tantum regimina exstantia illuminat, nihil servat nihilque mittit; Esc vel „Itinerarium claudere“ id finit; in velis latitudinis telephonicae operatur (dialogus fit folium inferius). Respondet sollicitudini, quod 141 moduli novicium deterrere possint: a Dashboard et Notes incipe, cetera spatio laboris cela.
- **Quaestio modulorum - iam praesens, immutata:** `Ctrl/Cmd+K` (vel 🔍) 141 modulos nomine et grege quaerit (ab 1.3.1) et, ab 2.0.0, etiam data tua localia; *spatia laboris* (2.0.0) paginas quas non uteris celant.
- **De magnitudine (~5,4 MB in 2.1.0, ~4,0 MB ab 2.2.0), in 2.0.0 per spatia linearum mensurata (circiter):** circa 3,8 MB est scriptum (inclusis translationibus interfaciei), 0,7 MB semen wiki translatum, 0,3 MB typi inserti, 0,3 MB HTML paginarum, 0,1 MB data tua et 0,1 MB instrumentarium commune; `vendor/jsQR.js` (0,26 MB) separatum est.
- **Onus pigrum fasciculorum linguarum interfaciei (2.2.0):** ex ~3,5 MB scripti, circa 2,3 MB (65%) erant translationes interfaciei 72 linguarum, omnes in omni initio resolutae et executae. Nunc sola Anglica (subsidiaria) est codex; aliae 71 linguae sunt moles JSON quiescentes (`<script type="application/json" id="oh-lp-xx">`) in eodem fasciculo, primo lectu `I18N.xx` (exempli gratia cum linguam mutas) per getter proprietatis onustae et resolutae, itaque nullus alius codex mutatus est. Adhuc **unus fasciculus, extra rete, sine rete, sine `eval`, sine additicia decompressionis stratum**; „Servare“ moles in exemplari servato retinet. Probatum per `tests/lazy-i18n.test.mjs`: omnes 72 linguae cum 2.1.0 identicae sunt (eaedem claves, valores et ordo clavium, per digitos in fasciculo 2.1.0 computatos probatum), etiam in exemplari per „Servare“ servato. Mensuratum (Chromium sine capite in vase communi valde onerato, ergo tantum indicative; in machina tua itera): fasciculus 5,45 → 4,04 MB; acervus JS in onere 8,4 → 4,8 MB; mediana DOMContentLoaded circiter 9-9,5 s → 4-6,5 s in iisdem condicionibus strepentibus (tempus scripti ~1,4-1,8 s → ~1,2 s).
- **Destinatum (non effectum): onus pigrum ipsius codicis modulorum.** Codex ~140 modulorum (circa 0,7 MB functionum), lexicon additamentorum interfaciei (`UIX_DICT`, ~0,2 MB) et semen wiki translatum (0,7 MB JSON) adhuc in initio resolvuntur. Codicem modulorum in „quine“ unius fasciculi dividere onerator moles dilatarum et diligentem recognitionem dependentiarum inter modulos (status globalis, index permissorum tractatorum in linea `OH_ACT`) requireret, quod hoc circuitu tuto fieri non potuit. Spatia laboris adhuc minuunt quod vides, non quod navigatrum resolvit.

## Novae facultates (1.1.0)

- **Quaestio in commentariis et diario** in mutatore `Ctrl/Cmd+K`: sub indice modulorum sectio „In commentariis et diario“ apparet (BM25, tolerantia errorum scribendi, diacritica neglecta); ictus vel Enter commentarium vel inscriptionem diarii aperit.
- Copia subsidiaria `.fff.json` (modulus communis „fff-kit“, localis, sine rete): aperitur ex dialogo qui apparet cum versionem in pede ictu petis (exportatio, exportatio verbo arcano cifrata, importatio cum confirmatione, deletio datorum applicationis). Copia subsidiaria basim datorum applicationis (`omnihost_db`) comprehendit; in importatione, exemplar importatum praecedit data in fasciculo. Exportatio „ultimam copiam subsidiariam“ notat.
- Dialogus mutatoris nunc munus dialog habet (accessibilitas). Tractatores in linea exstantes non sunt mutati.
- Textus mutatoris et quaestionis in commentariis/diario (et suffixa nominum accessibilium automatice genitorum) in 8 linguis praesto sunt (ro, en, fr, it, es, pt, de, hu; lingua ex optionibus applicationis sumitur); in ceteris interfaciei linguis Anglice apparent. Translationes fr/it/es/pt/de/hu automaticae sunt et **a locutore nativo non sunt probatae.**
- `fff.config.json` applicationem „se ipsam mutantem“ notat (bottonus Servare exemplar cum datis insertis deponit); dialogus instrumentarii monet hash exemplaris servati differre.

## Ductus usoris

1. Aperi `index.html`. In Dashboard munera inveniendi in indice „Munera“ percurre.
2. Inter modulos a latere naviga (☰ in velis angustis).
3. Linguam muta ex selectore linguae in fascia superiore vel ex Settings.
4. Thema elige ex bottono „Thema“ (30 themata) vel ex „Custom Studio“.
5. Contentum in modulis adde (bottonus „+ Addere“; commentarii Markdown accipiunt).
6. **Ut data tua serves:** preme „💾 Servare“ (vel Settings → Servare); novus HTML-fasciculus cum omnibus datis deponitur. Illo fasciculo deinceps utere.
7. Copia subsidiaria: Settings → „Exportare JSON“; restitue per importationem JSON in Settings.
8. Ut applicationem restituas et linguam eligas: Settings → „Clean Quine“.
9. Tesserae tabulae ex „✏️ Modus emendandi“ reordinari possunt (deinde „Factum“).

## Secretum et rete

- **Repositio:** obiectum datorum principale in fasciculo HTML est; praeterea `localStorage` clavem `omnihost_db` adhibet (post „Servare“ automatice reficitur, ut exemplar `.fff.json` eam includere possit). Nisi cifratum exportas, exemplar `.fff.json` verba arcana et secreta applicationis ut textum planum continet: exportatione verbo arcano cifrata utere.
- **Rete:** codex paucas vocationes tertiarum partium continet, per consilium CSP (`connect-src`) ad quattuor hospites limitatas; omnes tantum post actionem tuam exeunt:
  - `geocoding-api.open-meteo.com` et `api.open-meteo.com` — tessera tempestatis in Dashboard **PER DEFECTUM EXSTINCTA** est; ictu in „Tempestatem localem ostendere“ (ad libitum, in optionibus in fasciculo memoratum; exstingui potest per „Tempestatem exstinguere“), urbs ex zona horaria navigatri deducta ad geocodificationem mittitur, deinde coordinatae ad praedictionem; eventus per 30 minuta reconduntur. Sine ictu, nulla rogatio in onere exit;
  - `api.dictionaryapi.dev` — tantum cum quaestione lexici uteris (verbum quaesitum; fortasse sonus pronuntiationis ab eodem hospite);
  - `api.mymemory.translated.net` — tantum cum translatione in Utilities uteris (textus transferendus).
- **Verba arcana et secreta:** moduli Security/Passwords/TOTP data ut textum planum in obiecto JSON in fasciculo et in `localStorage` (`omnihost_db`) servant; modulus „Encrypt“ separatus est. Protectio in navigatro tantum ornamentalis est (nota etiam in pagina Passwords apparet). Inscriptiones exemplares sunt publica documenta probationis (claves Stripe ex documentatione per locum tenentem substitutae sunt). Noli hic verba arcana gravia in computatro communi servare neque fasciculum servatum distribuere.
- Nexus ad alia loca (e.g. github.com, trade-free.org, apps.yunohost.org) tantum ictu aperiuntur.
- Nulla analytica, ratio neque servus proprius.

## Monitum

Instrumentum organizationis privatum, ad informandum tantum. Moduli gregum „Health“ et „Finance“ (diarium symptomatum, allergiae, supplementa, calculatores pecuniarii, aestimator tributi etc.) consilium medicum vel pecuniarium non praebent neque peritum substituunt. Sententiae et textus exemplares in wiki contentum demonstrativum sunt et de attributione non sunt probati.

## Operatio localis / extra rete

Depone `index.html` (et fasciculum `vendor/`, qui `jsQR.js` ad lectorem QR continet) et in navigatro aperi. Fere omnes moduli sine interrete operantur; tempestas, lexicon et translatio nexum requirunt.

## Licentia

MIT — vide fasciculum LICENSE. Pagina „Licenses“ in applicatione, caput fasciculi et textus wiki idem dicunt (MIT). Componentes tertiarum partium (e.g. jsQR, qrcodejs) sub suis licentiis manent, in pagina „Licenses“ recensitis. NOTICE: index completus componentium tertiarum partium insertorum (jsQR 1.4.0 Apache-2.0; typi JetBrains Mono, DM Sans, Playfair Display sub SIL OFL 1.1; signum Trade-Free; servitia interretialia) cum versionibus et iuribus exemplaris in [NOTICE.md](NOTICE.md) est.

## Recognitio

2026-10-10: in navigatro probatum (0 errores JS; ea die erat rogatio automatica ad Open-Meteo, nunc remota). Correctum est stored XSS (campi `priority` munerum et `module` fluxus), qui per importationem JSON malevolam excitari poterat, praeterea accessibilitas (nomina regiminum, contrastus, indices Markdown). Circuitus 2 (2026-10-11): licentia ad CC0 unificata (pagina „Licenses“, wiki, tessera memoriae); tempestas in Dashboard nunc ad libitum est (nulla rogatio automatica in onere); textus staticus „nihil usquam mittitur“ in tessera About cum eo in i18n congruus factus est; claves probationis Stripe per locum tenentem substitutae sunt.

## Historia / Index mutationum

### 2.2.0 — 2026-10-27
- Onus pigrum 71 fasciculorum linguarum interfaciei non Anglicarum (moles JSON quiescentes primo usu per getter lectae), uno fasciculo extra rete servato; contentum cum 2.1.0 identicum, per `tests/lazy-i18n.test.mjs` probatum (16 probationes). Fasciculus 5,45 → 4,04 MB. Onus pigrum ipsius codicis modulorum destinatum manet.

### 2.1.0 — 2026-10-27
- Novum itinerarium ductum (bottonus 🧭, 6 gradus, 8 linguae), ad libitum; probatio `tests/tour.test.mjs` (38 probationes, mensa et 360 px).
- README: quaestio modulorum et spatia laboris ut iam praesentia notata; divisio magnitudinis (numerus „~4 MB“ obsoletus erat: fasciculus ~5,4 MB est); onus pigrum modulorum ut destinatum documentatum, cum causa.
- Textus in 8 linguis (fr/it/es/pt/de/hu automaticae sunt, a nativis non probatae).

### 2.0.0 — 2026-10-26

- **Spatia laboris** (bottonus 🗂 in fascia superiore): profila modulorum — All, Home, Office, School — et tua propria, ex visibilitate praesenti servata (max. 12). Spatium laboris tantum paginas lateris celat; nulla data delentur, et Dashboard et Settings semper visibilia manent. Correctio: moduli celati nunc in initio iterum applicantur.
- **Fascia imperiorum Ctrl/Cmd+K amplificata**: spatia laboris mutat et data localia in ~35 collectionibus quaerit (errores tolerans, diacritica neglegens), non solum in commentariis et diario. Verba arcana, notae securae et data valetudinis excluduntur. Moduli in paginis celatis in indice saltus non iam apparent.

### 1.3.10 — 2026-10-23

- Accessibilitas: in velis tactilibus (`pointer:coarse`) bottoni parvi, selectores, campi textus et navigatio lateris saltem 44×44 px sunt (erant 23–36 px). Nulla mutatio in mensa.

### 1.3.9 — 2026-10-22

Securitas: nulli tractatores in linea amplius, CSP severum, verbum arcanum principale ad libitum.

- **Delegatio eventuum:** omnes 1.395 tractatores in linea (`onclick=`, `onchange=`, `oninput=` etc., in HTML statico et in exemplaribus JS) per attributa `data-act` / `data-a1…` et unum dispatcher in `document` substituti sunt, qui functiones ex tabula permissorum vocat (455 actiones). Mores immutati sunt (probatum per lectorem aequivalentiae automaticum: 1.190 ex 1.191 locis distinctis identici, sola differentia est generator verbi arcani fortuiti).
- **CSP severum:** `'unsafe-inline'` ex `script-src` remotum est (tantum `'self' blob:` et hash sha256 scriptorum in linea verorum); exceptio ex `fff.config.json` remota est; `fixcsp`, `info` et `check` severum sine exceptionibus transeunt. „Save Minified“ scripta non iam rescribit (hash irritos faceret). `style-src` adhuc `'unsafe-inline'` permittit.
- **Verbum arcanum principale ad libitum** (Settings): campos sensibiles (verba arcana, claves 2FA, inscriptiones thesauri) cifrat per AES-256-GCM, PBKDF2-SHA256 600.000 iterationes, sal/IV separatum per campum; primo accessu ad modulum petitur, tantum in memoria per sessionem tenetur (clausura automatica post 15 min otii); mutatio, exstinctio, migratio e textu plano; nuntii in 8 linguis. Exemplar `.fff.json` hos campos cifratos retinet. Recuperatio non est: verbum arcanum principale amissum restitui non potest nisi data protecta delendo.
- Dialogi nativi `confirm`/`prompt` per dialogos in pagina substituti sunt (modulus communis `dialog`); translationes interfaciei completae (paritas i18n).
- `NOTICE.md` additum (componentes tertiarum partium). Correctum: depositio Scratchpad per errorem `document.URL` adhibebat.
- Probationes: `tests/master-pw.test.mjs` (nova), `audit-r10`, `fff-r8` et `restore-r6` renovatae/transeuntes.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus et magnitudo textus correctae.

- 1.3.7 — 2026-10-22: securitas. Data (localStorage, exemplar in fasciculo insertum et omnis JSON importatus vel copia subsidiaria `.fff.json`) nunc contra schema validantur: ID cum `^[A-Za-z0-9_-]{1,64}$` congruere debent, genera et magnitudines probantur, claves non tutae (`__proto__` …) et textus reficiuntur vel removentur, cum nuntio in 8 linguis. Omnis valor ex datis veniens et in tractatore in linea vel exemplari positus escapatur (`jsa()`/`esc()`), itaque copia subsidiaria hostilis codicem exsequi vel `localStorage.omnihost_db` legere non iam potest. Exemplar `.fff.json` non cifratum instrumentarii verba arcana, claves 2FA vel inscriptiones thesauri non iam continet (exemplar cum verbo arcano factum plenum et cifratum manet); nota in Settings id explicat. Non factum: CSP adhuc `'unsafe-inline'` habet (circa 1.390 tractatores in linea manent; eorum migratio ad `addEventListener` maior refactio est). Nova probatio: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 iterationes, protectio contra clickjacking
- 1.3.1 — 2026-10-19: mutator modulorum celer (`Ctrl/Cmd+K`, bottonus 🔍) cum quaestione in commentariis et diario, nomina accessibilia automatica pro regiminibus sine titulo et uncini „ultimae copiae subsidiariae“ exemplaris `.fff.json` (omnia supra descripta) in versione praesenti adsunt: in purgatione priore per errorem remota erant et restituta, cum textibus nunc in 8 linguis. Correctum: hash scriptorum consilio CSP paginae iuxta `'unsafe-inline'` additi navigatrum omnem tractatorem in linea (`onclick=` etc.) obstruere fecerunt; hash remoti sunt et CSP `script-src 'self' 'unsafe-inline' blob:` ut antea retinet.

- 1.1.0 — 2026-10-14: quaestio vaga in commentariis et diario in `Ctrl/Cmd+K` (FFF.search); exemplar `.fff.json` per modulos communes (core, label, bundle, search); novae probationes: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: versio et dies ultimae renovationis in applicatione ostenduntur (prima versio numerata; in latere, cum titulo in 71 linguas translato).

**Circuitus 7 — 11 Octobris 2026**.
- Correctum: in velis angustis, vexillum donationis notam pedis in latere aperto tegebat (monitum „Ordinator privatus, ad informandum tantum…“); latus nunc spatium inferius pro vexillo habet (et amittit si vexillum celatur).
- Probatum, non repraesentatum: mora eventus `load` extra rete (in probatione, `load` circa 0,9 s excitatur, rete obstructo).
- Immutatum: tractatores in linea manent (causa Circuitus 6 valet).

**Circuitus 6 — 11 Octobris 2026**.
- Novum: mutator modulorum celer — `Ctrl/Cmd+K` vel bottonus 🔍 in fascia superiore; inter 141 modulos nomine vel grege quaerit, navigatio per ↑↓, Enter aperit. Clavis `Esc` nunc omnem dialogum claudit.
- Encrypt / Decrypt: status visibilis (cum `aria-live`) sub campo exitus pro successu/defectu, non solum toast.
- Fascia superior in velis angustis in duos ordines frangitur (bottonos non iam truncat); contentum spatium inferius pro bottono donationis habet.
- Immutatum: tractatores in linea (~1400) manent — fasciculus ut „quine“ per `outerHTML` servatur, et „minify“ scriptum rescribit, itaque CSP ex hash fasciculos servatos irritos faceret.

**Circuitus 5 — 11 Octobris 2026**.
- Decifratio cum verbo arcano falso nunc campum exitus vacuat (textus vetus non iam manet).
- Nuntius donationis bottonum emendandi tabulae non iam tegit (bottonus altius motus est; contentum spatium inferius habet); nuntius est monumentum `complementary`.
- Accessibilitas: nomen pro selectore linguae, ordo titulorum rectus in kalendario; axe-core = 0 violationes ad 1280 et 360 px.
- Immutatum: 1377 tractatores in linea (`onclick=` etc.) manent; qualitas translationum in 71 linguas probari non potest.

## Auctor

Alexio — Alexandru-Ionuț Chiuță. Contactus: alexio@trom.tf

## Summarium

OmniHost est instrumentorum ad productivitatem privatorum copia „quine“ in uno fasciculo (commentarii, ordinator, res pecuniariae, discere, instrumenta, securitas et plura; 30 themata; interface in 71 linguis). Data in fasciculo HTML et in localStorage (`omnihost_db`) habitant; „Servare“ exemplar cum datis insertis deponit. Usus retis ad Open-Meteo (tempestas tabulae, ad libitum), dictionaryapi.dev (lexicon) et MyMemory (translatio) limitatur. Licentia MIT.

### 1.3.5 — 2026-10-22
- Accessibilitas et mobilia: unum solum H1 in pagina (tituli Markdown fiunt H2), textus saltem 12px et areae tactus saltem 24px.

### 1.3.4 — 2026-10-22
- Tituli et textus Anglici reliqui in aliis linguis translati sunt (descriptiones modulorum, index securitatis, referentia HTTP, nomina mensium kalendarii, categoriae et status, exercitationes et cibi, textus profili) et nomina accessibilia selectorum linguae Translatoris et Lexici nunc linguam interfaciei sequuntur. Nomina propria, sententiae, codex et identificatores ut scripta manent.

### 1.3.3 — 2026-10-22
- Documentatio modulorum (duces et conspectus) nunc in omnes 8 linguas translata est, et contentum salutationis (munera, diarium, contactus, proposita, receptae, tesserae memoriae et alia data demonstrativa) linguam interfaciei sequitur, etiam cum eam postea mutas. Res emendatae intactae relinquuntur; pauci tituli modulorum etiam translati sunt (sententiae linguam et attributionem originalem retinent).

### 1.3.2 — 2026-10-22
- Renuntiatio responsabilitatis lateris nunc in una lingua ostenditur, et munera salutationis, fluxus actionis demonstrativus et pauca instrumenta indicantia et tituli in linguas interfaciei translata sunt (textus sententiarum et alia data demonstrativa ut scripta manent).
