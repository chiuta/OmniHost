# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.3 · **Posledná aktualizácia:** 22. 11. 2026

**Stav:** stabilná · **Offline:** na počasie, slovník a preklad potrebuje internet (iba na požiadanie)

Osobná sada nástrojov produktivity v jedinom súbore HTML („quine“): poznámky, plánovač, financie, učenie, nástroje a mnohé moduly, inšpirovaná projektom YunoHost.

**Naživo:** https://chiuta.github.io/OmniHost/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

OmniHost je súbor `index.html` (~4,0 MB), ktorý funguje ako úplná osobná aplikácia, bez servera a bez účtu. Údaje sú uložené v objekte JSON vo vnútri súboru (`omnihost-store`); tlačidlo „Uložiť“ stiahne kópiu aplikácie so všetkými vloženými údajmi. Rozhranie zobrazuje „141 modulov“ a popis na stránke ho nazýva „Single-File Sovereignty“ („suverenita v jedinom súbore“). Predvolený jazyk rozhrania je angličtina.

## Funkcie

Bočné panely zoskupujú moduly (s počtom položiek zobrazeným v aplikácii):

- **Prehľad:** Nástenka (karta s pozdravom, hodinami, počasím, citátom, rýchlymi štatistikami, kalendárom, úlohami / Kanban, odpočítavaním, aktivitou, „O OmniHost“), Štatistiky života, Štatistiky, Export.
- **Tvorba:** Písacie štúdio (Poznámky, Denník, Zápisník, Blog, Stretnutia, Listy, Zoznam zmien, Znalosti, Citácie, Editor, Podnety, Pipeline, Citáty).
- **Organizácia:** Plánovač (kalendár, týždeň, rok, rutiny, jedlá, upratovanie, šprint), Financie, Ľudia, Zbierky.
- **Produktivita**, **Zdravie**, **Učenie** (vrátane kartičiek).
- **Nástroje:** Vývojárska súprava, Kreatívne štúdio, Pomôcky (vrátane slovníka a prekladu, generátora a čítačky QR kódov), Dokumenty.
- **Zabezpečenie:** Bezpečnosť (vrátane kľúčov). **Meta:** Aktivita, Nastavenia.
- Časové osi (Vesmír, Galaxia, Slnečná sústava, geologická, historická atď.) a vstavaná wiki s príručkami k modulom, v Poznámkach.
- 30 vizuálnych tém a „Custom Studio“; režim úprav nástenky (zmena poradia presúvaním, zmena veľkosti).
- Rozhranie v 71 jazykoch vrátane rumunčiny.
- Rýchly prepínač modulov (`Ctrl/Cmd+K`).
- Export / import JSON, obnovenie na „Clean Quine“, zobrazenie zdrojového kódu a stránka „Licencie“ (uvedenie autorov komponentov vrátane jsQR a qrcodejs).
- **Sprievodca aplikáciou (2.1.0):** tlačidlo 🧭 v hornom paneli spustí prehliadku v 6 krokoch (8 jazykov; v ostatných angličtina): zoskupený bočný panel, pracovné priestory, `Ctrl/Cmd+K`, téma a jazyk, Uložiť (kde sú vaše údaje) a súkromie. Je dobrovoľná, iba zvýrazňuje existujúce ovládacie prvky, nič neukladá a nič neodosiela; Esc alebo „Zavrieť prehliadku“ ju ukončí; funguje na obrazovkách šírky telefónu (dialóg sa zmení na spodný panel). Odpovedá na obavu, že 141 modulov môže začiatočníka odradiť: začnite Nástenkou a Poznámkami, zvyšok skryte pracovným priestorom.
- **Vyhľadávanie v moduloch — už existuje, bez zmeny:** `Ctrl/Cmd+K` (alebo 🔍) hľadá medzi 141 modulmi podľa názvu a skupiny (od 1.3.1) a od 2.0.0 aj vo vašich lokálnych údajoch; *pracovné priestory* (2.0.0) skrývajú stránky, ktoré nepoužívate.
- **O veľkosti (~5,4 MB v 2.1.0, ~4,0 MB od 2.2.0), zmerané na 2.0.0 podľa rozsahov riadkov (približne):** asi 3,8 MB je skript (vrátane prekladov rozhrania), 0,7 MB preložený obsah wiki, 0,3 MB vložené písma, 0,3 MB HTML stránok, 0,1 MB vaše údaje a 0,1 MB spoločná súprava (kit); `vendor/jsQR.js` (0,26 MB) je samostatný.
- **Lenivé načítavanie jazykových balíkov rozhrania (2.2.0):** z ~3,5 MB skriptu tvorilo asi 2,3 MB (65 %) preklady rozhrania do 72 jazykov, všetky spracované a vykonané pri každom spustení. Teraz je kódom iba angličtina (záložný jazyk); ostatných 71 jazykov sú inertné bloky JSON (`<script type="application/json" id="oh-lp-xx">`) v tom istom súbore, načítané a spracované pri prvom čítaní `I18N.xx` (napríklad pri zmene jazyka) cez getter vlastnosti, takže ostatný kód sa nezmenil. Stále **jeden súbor, offline, bez siete, bez `eval`, bez ďalšej vrstvy dekompresie**; „Uložiť“ ponecháva bloky v uloženej kópii. Overené testom `tests/lazy-i18n.test.mjs`: všetkých 72 jazykov je identických s 2.1.0 (rovnaké kľúče, hodnoty a poradie kľúčov, overené odtlačkami vypočítanými na súbore 2.1.0), aj v kópii uloženej cez „Uložiť“. Zmerané (headless Chromium vo veľmi vyťaženom zdieľanom kontajneri, takže len orientačne; zopakujte na svojom počítači): súbor 5,45 → 4,04 MB; halda JS pri načítaní 8,4 → 4,8 MB; medián DOMContentLoaded približne 9–9,5 s → 4–6,5 s v rovnakých zašumených podmienkach (čas skriptu ~1,4–1,8 s → ~1,2 s).
- **Plánované (neimplementované): lenivé načítavanie samotného kódu modulov.** Kód ~140 modulov (asi 0,7 MB funkcií), slovník doplnkov rozhrania (`UIX_DICT`, ~0,2 MB) a preložený obsah wiki (0,7 MB JSON) sa stále spracúvajú pri spustení. Rozdelenie kódu modulov v jednosúborovom „quine“ by vyžadovalo zavádzač pre odložené bloky a dôkladný audit závislostí medzi modulmi (globálny stav, biela listina vložených obslužných funkcií `OH_ACT`), čo sa v tomto kole nedalo urobiť bezpečne. Pracovné priestory stále zmenšujú to, čo vidíte, nie to, čo spracúva prehliadač.

## Nové funkcie (1.1.0)

- **Vyhľadávanie v poznámkach a denníku** v prepínači `Ctrl/Cmd+K`: pod zoznamom modulov sa zobrazí sekcia „V poznámkach a denníku“ (BM25, tolerancia preklepov, diakritika sa ignoruje); kliknutie alebo Enter otvorí poznámku alebo záznam denníka.
- Záloha `.fff.json` (spoločný modul „fff-kit“, lokálne, bez siete): otvorí sa z dialógu, ktorý sa zobrazí po kliknutí na verziu v pätičke (export, export zašifrovaný heslom, import s potvrdením, odstránenie údajov aplikácie). Záloha zahŕňa databázu aplikácie (`omnihost_db`); pri importe má importovaná kópia prednosť pred údajmi v súbore. Export označí „poslednú zálohu“.
- Dialóg prepínača má teraz rolu dialógu (prístupnosť). Existujúce vložené obslužné funkcie neboli upravené.
- Texty prepínača a vyhľadávania v poznámkach/denníku (a prípony automaticky generovaných prístupných názvov) sú dostupné v 8 jazykoch (ro, en, fr, it, es, pt, de, hu; jazyk sa preberá z nastavení aplikácie); v ostatných jazykoch rozhrania sa zobrazujú v angličtine. Preklady fr/it/es/pt/de/hu sú automatické a **neboli overené rodeným hovorcom.**
- `fff.config.json` označuje aplikáciu ako „samomodifikujúcu sa“ (tlačidlo Uložiť stiahne kópiu s vloženými údajmi); dialóg súpravy (kit) upozorňuje, že hash uloženej kópie je odlišný.

## Používateľská príručka

1. Otvorte `index.html`. Na Nástenke prejdite úlohy zoznamovania v zozname „Úlohy“.
2. Medzi modulmi sa pohybujte z bočného panela (☰ na úzkych obrazovkách).
3. Jazyk zmeníte vo výbere jazyka v hornom paneli alebo v Nastaveniach.
4. Tému vyberte tlačidlom „Téma“ (30 tém) alebo v „Custom Studio“.
5. Obsah pridávajte v moduloch (tlačidlo „+ Pridať“; poznámky akceptujú Markdown).
6. **Ak chcete zachovať svoje údaje:** stlačte „💾 Uložiť“ (alebo Nastavenia → Uložiť); stiahne sa nový súbor HTML so všetkými údajmi. Odteraz používajte tento súbor.
7. Záloha: Nastavenia → „Exportovať JSON“; obnovenie importom JSON v Nastaveniach.
8. Ak chcete aplikáciu obnoviť a vybrať jazyk: Nastavenia → „Clean Quine“.
9. Karty nástenky možno usporiadať v „✏️ Režim úprav“ (potom „Hotovo“).

## Súkromie a sieť

- **Úložisko:** hlavný objekt s údajmi je v súbore HTML; okrem toho `localStorage` používa kľúč `omnihost_db` (po „Uložiť“ sa automaticky obnoví, aby ho kópia `.fff.json` mohla zahrnúť). Ak ju neexportujete zašifrovanú, kópia `.fff.json` obsahuje heslá a tajomstvá aplikácie ako obyčajný text: použite export zašifrovaný heslom.
- **Sieť:** kód obsahuje niekoľko volaní tretích strán, obmedzených politikou CSP (`connect-src`) na štyri hostiteľské servery; všetky odchádzajú až po vašej akcii:
  - `geocoding-api.open-meteo.com` a `api.open-meteo.com` — karta počasia na Nástenke je **predvolene VYPNUTÁ**; po kliknutí na „Zobraziť miestne počasie“ (dobrovoľné, zapamätané v nastaveniach v súbore; vypnúť ho možno tlačidlom „Vypnúť počasie“) sa mesto odvodené z časového pásma prehliadača odošle na geokódovanie, potom súradnice na predpoveď; výsledky sa ukladajú do vyrovnávacej pamäte na 30 minút. Bez kliknutia sa pri načítaní neodošle žiadna požiadavka;
  - `api.dictionaryapi.dev` — iba keď použijete vyhľadávanie v slovníku (hľadané slovo; prípadne zvuk výslovnosti z toho istého hostiteľa);
  - `api.mymemory.translated.net` — iba keď použijete preklad v Pomôckach (text na preklad).
- **Heslá a tajomstvá:** moduly Bezpečnosť/Heslá/TOTP ukladajú údaje ako obyčajný text v objekte JSON v súbore a v `localStorage` (`omnihost_db`); modul „Šifrovanie“ je samostatný. Ochrana v prehliadači je iba kozmetická (poznámka sa zobrazuje aj na stránke Heslá). Ukážkové záznamy sú verejné testovacie prihlasovacie údaje (kľúče Stripe z dokumentácie boli nahradené zástupným textom). Neukladajte tu dôležité heslá na zdieľanom počítači a nešírte uložený súbor.
- Odkazy na iné stránky (napr. github.com, trade-free.org, apps.yunohost.org) sa otvoria iba kliknutím.
- Bez analytiky, účtu a vlastného servera.

## Upozornenie

Osobný organizačný nástroj, iba na informačné účely. Moduly zo skupín „Zdravie“ a „Financie“ (denník príznakov, alergie, doplnky, finančné kalkulačky, odhad dane atď.) neposkytujú lekárske ani finančné poradenstvo a nenahrádzajú odborníka. Citáty a ukážkové texty vo wiki sú demonštračný obsah a neboli overené z hľadiska autorstva.

## Spustenie lokálne / offline

Stiahnite `index.html` (a priečinok `vendor/`, ktorý obsahuje `jsQR.js` pre čítačku QR) a otvorte v prehliadači. Takmer všetky moduly fungujú bez internetu; počasie, slovník a preklad potrebujú pripojenie.

## Licencia

MIT — pozri súbor LICENSE. Stránka „Licencie“ v aplikácii, hlavička súboru a texty wiki hovoria to isté (MIT). Komponenty tretích strán (napr. jsQR, qrcodejs) zostávajú pod vlastnými licenciami, uvedenými na stránke „Licencie“. NOTICE: úplný zoznam vložených komponentov tretích strán (jsQR 1.4.0 Apache-2.0; písma JetBrains Mono, DM Sans, Playfair Display pod SIL OFL 1.1; logo Trade-Free; online služby) s verziami a autorskými právami je v [NOTICE.md](NOTICE.md).

## Audit

10. 10. 2026: overené v prehliadači (0 chýb JS; k tomuto dátumu existovala automatická požiadavka na Open-Meteo, teraz odstránená). Opravené uložené XSS (polia `priority` úloh a `module` kanála), ktoré bolo možné spustiť škodlivým importom JSON, ako aj prístupnosť (názvy ovládacích prvkov, kontrast, zoznamy Markdown). Kolo 2 (11. 10. 2026): licencia zjednotená na CC0 (stránka „Licencie“, wiki, kartička); počasie na Nástenke je teraz dobrovoľné (žiadna automatická požiadavka pri načítaní); statický text „nič sa nikam neodosiela“ v karte O aplikácii bol zosúladený s textom v i18n; testovacie kľúče Stripe nahradené zástupným textom.

## História / Zoznam zmien

### 2.2.0 — 2026-10-27
- Lenivé načítavanie 71 neanglických jazykových balíkov rozhrania (inertné bloky JSON čítané pri prvom použití cez getter) so zachovaním jedného súboru a práce offline; obsah identický s 2.1.0, overené `tests/lazy-i18n.test.mjs` (16 kontrol). Súbor 5,45 → 4,04 MB. Lenivé načítavanie samotného kódu modulov zostáva plánované.

### 2.1.0 — 2026-10-27
- Nový sprievodca aplikáciou (tlačidlo 🧭, 6 krokov, 8 jazykov), dobrovoľný; test `tests/tour.test.mjs` (38 kontrol, desktop a 360 px).
- README: vyhľadávanie v moduloch a pracovné priestory uvedené ako už existujúce; rozdelenie veľkosti (údaj „~4 MB“ bol zastaraný: súbor má ~5,4 MB); lenivé načítavanie modulov zdokumentované ako plánované, s dôvodom.
- Texty v 8 jazykoch (fr/it/es/pt/de/hu sú automatické, nie overené rodenými hovorcami).

### 2.0.0 — 2026-10-26

- **Pracovné priestory** (tlačidlo 🗂 v hornom paneli): profily modulov — Všetky, Domov, Kancelária, Škola — plus vaše vlastné, uložené z aktuálnej viditeľnosti (max. 12). Pracovný priestor iba skrýva stránky bočného panela; nič sa nemaže a Nástenka a Nastavenia zostávajú vždy viditeľné. Oprava: skryté moduly sa teraz pri spustení znova uplatnia.
- **Rozšírený príkazový riadok Ctrl/Cmd+K**: prepína pracovné priestory a vyhľadáva (s toleranciou preklepov, bez ohľadu na diakritiku) v lokálnych údajoch ~35 zbierok, nielen v poznámkach a denníku. Heslá, zabezpečené poznámky a zdravotné údaje sú vylúčené. Moduly na skrytých stránkach sa už v zozname prechodu nezobrazujú.

### 1.3.10 — 2026-10-23

- Prístupnosť: na dotykových obrazovkách (`pointer:coarse`) majú malé tlačidlá, výbery, textové polia a navigácia bočného panela aspoň 44×44 px (predtým 23–36 px). Na desktope bez zmeny.

### 1.3.9 — 2026-10-22

Bezpečnosť: žiadne vložené obslužné funkcie, prísna CSP, voliteľné hlavné heslo.

- **Delegovanie udalostí:** všetkých 1 395 vložených obslužných funkcií (`onclick=`, `onchange=`, `oninput=` atď., v statickom HTML aj v šablónach JS) bolo nahradených atribútmi `data-act` / `data-a1…` a jediným dispečerom na `document`, ktorý volá funkcie z tabuľky bielej listiny (455 akcií). Správanie sa nezmenilo (overené automatickým čítačom ekvivalencie: 1 190 z 1 191 odlišných miest je identických, jediným rozdielom je generátor náhodných hesiel).
- **Prísna CSP:** `'unsafe-inline'` bolo odstránené z `script-src` (iba `'self' blob:` a hashe sha256 skutočných vložených skriptov); výnimka bola odstránená z `fff.config.json`; `fixcsp`, `info` a prísna `check` prechádzajú bez výnimiek. „Uložiť minifikované“ už neprepisuje skripty (zneplatnilo by hashe). `style-src` stále povoľuje `'unsafe-inline'`.
- **Voliteľné hlavné heslo** (Nastavenia): šifruje citlivé polia (heslá, kľúče 2FA, položky trezoru) pomocou AES-256-GCM, PBKDF2-SHA256 600 000 iterácií, samostatná soľ/IV pre každé pole; pýta sa pri prvom prístupe k modulu, drží sa iba v pamäti počas relácie (automatické zamknutie po 15 min nečinnosti); zmena, vypnutie, migrácia z obyčajného textu; správy v 8 jazykoch. Kópia `.fff.json` uchováva tieto polia zašifrované. Obnova neexistuje: stratené hlavné heslo nemožno obnoviť inak ako vymazaním chránených údajov.
- Natívne dialógy `confirm`/`prompt` boli nahradené dialógmi na stránke (spoločný modul `dialog`); preklady rozhrania doplnené (parita i18n).
- Pridané `NOTICE.md` (komponenty tretích strán). Opravené: stiahnutie Zápisníka omylom používalo `document.URL`.
- Testy: `tests/master-pw.test.mjs` (nový), `audit-r10`, `fff-r8` a `restore-r6` aktualizované/prechádzajú.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy a veľkosť textu opravené.

- 1.3.7 — 2026-10-22: bezpečnosť. Údaje (localStorage, kópia vložená v súbore a každý importovaný JSON alebo záloha `.fff.json`) sa teraz overujú podľa schémy: ID musia zodpovedať `^[A-Za-z0-9_-]{1,64}$`, kontrolujú sa typy a veľkosti, nebezpečné kľúče (`__proto__` …) a texty sa opravia alebo odstránia, so správou v 8 jazykoch. Každá hodnota pochádzajúca z údajov a vložená do vloženej obslužnej funkcie alebo šablóny je escapovaná (`jsa()`/`esc()`), takže nepriateľská záloha už nemôže spustiť kód ani prečítať `localStorage.omnihost_db`. Nezašifrovaná kópia `.fff.json` zo súpravy (kit) už neobsahuje heslá, kľúče 2FA ani položky trezoru (kópia vytvorená s heslom zostáva úplná a zašifrovaná); poznámka v Nastaveniach to vysvetľuje. Nespravené: CSP stále obsahuje `'unsafe-inline'` (zostáva asi 1 390 vložených obslužných funkcií; ich migrácia na `addEventListener` je väčší refaktoring). Nový test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu
- 1.3.1 — 2026-10-19: rýchly prepínač modulov (`Ctrl/Cmd+K`, tlačidlo 🔍) s vyhľadávaním v poznámkach a denníku, automatické prístupné názvy pre ovládacie prvky bez označenia a háčiky „poslednej zálohy“ kópie `.fff.json` (všetko opísané vyššie) sú prítomné v aktuálnej verzii: boli omylom odstránené pri skoršom čistení a boli obnovené, s textami teraz v 8 jazykoch. Opravené: hashe skriptov pridané do CSP stránky popri `'unsafe-inline'` spôsobili, že prehliadač blokoval každú vloženú obslužnú funkciu (`onclick=` atď.); hashe boli odstránené a CSP si ponecháva `script-src 'self' 'unsafe-inline' blob:` ako predtým.

- 1.1.0 — 2026-10-14: nepresné vyhľadávanie v poznámkach a denníku v `Ctrl/Cmd+K` (FFF.search); kópia `.fff.json` cez spoločné moduly (core, label, bundle, search); nové testy: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (prvá očíslovaná verzia; v bočnom paneli, s označením preloženým do 71 jazykov).

**Kolo 7 — 11. októbra 2026**.
- Opravené: na úzkych obrazovkách banner darov zakrýval poznámku v pätičke otvoreného bočného panela (upozornenie „Personal organizer, informational only…“); bočný panel má teraz dole miesto pre banner (a stratí ho, ak je banner skrytý).
- Overené, nereprodukované: oneskorenie udalosti `load` offline (v teste sa `load` spúšťa pri ~0,9 s, sieť zablokovaná).
- Bez zmeny: vložené obslužné funkcie zostávajú (dôvod z Kola 6 platí).

**Kolo 6 — 11. októbra 2026**.
- Nové: rýchly prepínač modulov — `Ctrl/Cmd+K` alebo tlačidlo 🔍 v hornom paneli; hľadá medzi 141 modulmi podľa názvu alebo skupiny, navigácia ↑↓, Enter otvorí. Kláves `Esc` teraz zatvára každý dialóg.
- Šifrovanie / Dešifrovanie: viditeľný stav (s `aria-live`) pod výstupným poľom pre úspech/neúspech, nielen toast.
- Horný panel sa na úzkych obrazovkách láme do dvoch riadkov (už neodrezáva tlačidlá); obsah má dole miesto pre tlačidlo daru.
- Bez zmeny: vložené obslužné funkcie (~1400) zostávajú — súbor sa ukladá ako „quine“ cez `outerHTML` a „minify“ prepisuje skript, takže CSP založená na hashoch by zneplatnila uložené súbory.

**Kolo 5 — 11. októbra 2026**.
- Dešifrovanie s nesprávnym heslom teraz vyprázdni výstupné pole (starý text už nezostáva).
- Správa o darovaní už nezakrýva tlačidlo úprav nástenky (tlačidlo bolo posunuté vyššie; obsah má dole miesto); správa je orientačný bod `complementary`.
- Prístupnosť: názov pre výber jazyka, správne poradie nadpisov v kalendári; axe-core = 0 porušení pri 1280 a 360 px.
- Bez zmeny: 1377 vložených obslužných funkcií (`onclick=` atď.) zostáva; kvalitu prekladov do 71 jazykov nemožno overiť.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Zhrnutie

OmniHost je jednosúborová „quine“ sada osobnej produktivity (poznámky, plánovač, financie, učenie, nástroje, bezpečnosť a ďalšie; 30 tém; rozhranie v 71 jazykoch). Údaje sú vo vnútri súboru HTML a v localStorage (`omnihost_db`); „Uložiť“ stiahne kópiu s vloženými údajmi. Používanie siete je obmedzené na Open-Meteo (počasie na nástenke, dobrovoľné), dictionaryapi.dev (slovník) a MyMemory (preklad). Licencia MIT.

### 1.3.5 — 2026-10-22
- Prístupnosť a mobilné zariadenia: jediný H1 na stránke (nadpisy Markdown sa stanú H2), texty aspoň 12 px a dotykové plochy aspoň 24 px.

### 1.3.4 — 2026-10-22
- Zostávajúce anglické označenia a texty v ostatných jazykoch sú preložené (popisy modulov, bezpečnostný kontrolný zoznam, referencia HTTP, názvy mesiacov v kalendári, kategórie a stavy, cvičenia a jedlá, text profilu) a prístupné názvy výberov jazykov Prekladača a Slovníka teraz sledujú jazyk rozhrania. Vlastné mená, citáty, kód a identifikátory zostávajú tak, ako ich napísal autor.

### 1.3.3 — 2026-10-22
- Dokumentácia modulov (príručky a prehľady) je teraz preložená do všetkých 8 jazykov a úvodný obsah (úlohy, denník, kontakty, ciele, recepty, kartičky a ďalšie ukážkové údaje) sleduje jazyk rozhrania, aj keď ho neskôr zmeníte. Upravené položky zostávajú nedotknuté; preložilo sa aj niekoľko označení modulov (citáty si ponechávajú pôvodný jazyk a uvedenie autorstva).

### 1.3.2 — 2026-10-22
- Odmietnutie zodpovednosti v bočnom paneli sa teraz zobrazuje v jedinom jazyku a úvodné úlohy, ukážkový kanál aktivít a niekoľko popisov a označení sú preložené do jazykov rozhrania (texty citátov a ostatné ukážkové údaje zostávajú tak, ako ich napísal autor).

