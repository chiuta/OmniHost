# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** potřebuje internet pro počasí, slovník a překlad (pouze na požádání)

Osobní produktivní sada v jediném souboru HTML („quine”): poznámky, plánovač, finance, učení, nástroje a mnoho dalších modulů, inspirovaná YunoHostem.

**Živě:** https://chiuta.github.io/OmniHost/

![Snímek obrazovky](screenshot.en.png)

## Co to je

OmniHost je soubor `index.html` (~4,0 MB), který funguje jako kompletní osobní aplikace, bez serveru a bez účtu. Data jsou uložena v objektu JSON uvnitř souboru (`omnihost-store`); tlačítko „Uložit” stáhne kopii aplikace se všemi vloženými daty. Rozhraní zobrazuje „141 modulů” a popis na stránce jej nazývá „Single-File Sovereignty”. Výchozí rozhraní je anglicky.

## Funkce

Boční panely seskupují moduly (s počtem položek zobrazeným v aplikaci):

- **Přehled:** Dashboard (karta s pozdravem, hodinami, počasím, citátem, rychlými statistikami, kalendářem, úkoly / Kanbanem, odpočtem, aktivitou, „O OmniHostu”), Life Stats, Stats, Export.
- **Tvorba:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Organizace:** Planner (kalendář, týden, rok, rutiny, jídla, úklid, sprint), Finance, People, Collections.
- **Produktivita**, **Zdraví**, **Učení** (včetně kartiček).
- **Nástroje:** Dev Toolkit, Creative Studio, Utilities (včetně slovníku a překladu, generátoru a čtečky QR kódů), Documents.
- **Zabezpečení:** Security (včetně klíčů). **Meta:** Activity, Settings.
- Časové osy (Vesmír, Galaxie, Sluneční soustava, geologická, historická atd.) a vestavěná wiki s průvodci moduly, v Notes.
- 30 vizuálních motivů a „Custom Studio”; režim úprav dashboardu (přeskupování tažením, změna velikosti).
- Rozhraní v 71 jazycích, včetně rumunštiny.
- Rychlý přepínač modulů (`Ctrl/Cmd+K`).
- Export / import JSON, návrat do stavu „Clean Quine”, zobrazení zdrojového kódu a stránka „Licenses” (poděkování za komponenty, včetně jsQR a qrcodejs).
- **Průvodce prohlídkou (2.1.0):** tlačítko 🧭 v horní liště spustí 6krokovou prohlídku (8 jazyků; v ostatních angličtina): seskupený boční panel, pracovní prostory, `Ctrl/Cmd+K`, motiv a jazyk, Uložit (kde jsou vaše data) a soukromí. Je dobrovolná, pouze zvýrazňuje existující ovládací prvky, nic neukládá a nic neodesílá; Esc nebo „Close tour” ji ukončí; funguje na obrazovkách šířky telefonu (dialog se změní na spodní list). Reaguje na obavu, že 141 modulů může nováčka odradit: začněte s Dashboardem a Notes, zbytek skryjte pracovním prostorem.
- **Vyhledávání modulů - již existuje, beze změny:** `Ctrl/Cmd+K` (nebo 🔍) prohledává 141 modulů podle názvu a skupiny (od 1.3.1) a od 2.0.0 také vaše místní data; *pracovní prostory* (2.0.0) skrývají stránky, které nepoužíváte.
- **O velikosti (~5,4 MB ve verzi 2.1.0, ~4,0 MB od 2.2.0), změřeno na 2.0.0 podle rozsahů řádků (přibližně):** asi 3,8 MB je skript (včetně překladů rozhraní), 0,7 MB přeložená počáteční data wiki, 0,3 MB vložená písma, 0,3 MB HTML stránek, 0,1 MB vaše data a 0,1 MB sdílená sada; `vendor/jsQR.js` (0,26 MB) je samostatně.
- **Líné načítání jazykových balíčků rozhraní (2.2.0):** z ~3,5 MB skriptu tvořily asi 2,3 MB (65 %) překlady rozhraní pro 72 jazyků, všechny zpracované a spuštěné při každém startu. Nyní je kódem pouze angličtina (záložní jazyk); ostatních 71 jazyků jsou inertní bloky JSON (`<script type="application/json" id="oh-lp-xx">`) ve stejném souboru, načtené a zpracované při prvním čtení `I18N.xx` (například při přepnutí jazyka) prostřednictvím getteru vlastnosti, takže se žádný jiný kód nezměnil. Stále **jeden soubor, offline, bez sítě, bez `eval`, bez další vrstvy dekomprese**; „Uložit” ponechává bloky v uložené kopii. Ověřeno pomocí `tests/lazy-i18n.test.mjs`: všech 72 jazyků je shodných s 2.1.0 (stejné klíče, hodnoty a pořadí klíčů, ověřeno otisky vypočtenými na souboru 2.1.0), také v kopii uložené pomocí „Uložit”. Změřeno (headless Chromium ve velmi vytíženém sdíleném kontejneru, takže jen orientačně; zopakujte na svém počítači): soubor 5,45 → 4,04 MB; halda JS při načtení 8,4 → 4,8 MB; medián DOMContentLoaded zhruba 9-9,5 s → 4-6,5 s ve stejných zašuměných podmínkách (čas skriptu ~1,4-1,8 s → ~1,2 s).
- **Plánováno (neimplementováno): líné načítání samotného kódu modulů.** Kód ~140 modulů (asi 0,7 MB funkcí), slovník doplňků rozhraní (`UIX_DICT`, ~0,2 MB) a přeložená počáteční data wiki (0,7 MB JSON) se při startu stále zpracovávají. Rozdělení kódu modulů v jednosouborovém „quine” by vyžadovalo zavaděč odložených bloků a pečlivý audit závislostí mezi moduly (globální stav, seznam povolených inline obslužných funkcí `OH_ACT`), což se v tomto kole nepodařilo provést bezpečně. Pracovní prostory stále snižují to, co vidíte, nikoli to, co prohlížeč zpracovává.

## Nové funkce (1.1.0)

- **Hledání v poznámkách a deníku** v přepínači `Ctrl/Cmd+K`: pod seznamem modulů se objeví sekce „V poznámkách a deníku” (BM25, tolerance překlepů, diakritika ignorována); kliknutí nebo Enter otevře poznámku či záznam deníku.
- Záloha `.fff.json` (sdílený modul „fff-kit”, lokální, bez sítě): otevírá se z dialogu, který se objeví po kliknutí na verzi v zápatí (export, export chráněný heslem, import s potvrzením, smazání dat aplikace). Záloha zahrnuje databázi aplikace (`omnihost_db`); při importu má importovaná kopie přednost před daty v souboru. Export označí „poslední zálohu”.
- Dialog přepínače má nyní roli dialogu (přístupnost). Stávající inline obslužné funkce nebyly změněny.
- Texty přepínače a vyhledávání v poznámkách/deníku (a přípony automaticky generovaných přístupných názvů) jsou k dispozici v 8 jazycích (ro, en, fr, it, es, pt, de, hu; jazyk se přebírá z nastavení aplikace); v ostatních jazycích rozhraní se zobrazují anglicky. Překlady fr/it/es/pt/de/hu jsou automatické a **nebyly ověřeny rodilým mluvčím.**
- `fff.config.json` označuje aplikaci jako „samoupravující se” (tlačítko Uložit stáhne kopii s vloženými daty); dialog sady upozorňuje, že hash uložené kopie se liší.

## Uživatelská příručka

1. Otevřete `index.html`. Na Dashboardu projděte úkoly objevování v seznamu „Úkoly”.
2. Mezi moduly se pohybujte pomocí bočního panelu (☰ na úzkých obrazovkách).
3. Jazyk změníte ve výběru jazyka v horní liště nebo v Nastavení.
4. Motiv zvolte tlačítkem „Motiv” (30 motivů) nebo v „Custom Studio”.
5. Obsah přidávejte v modulech (tlačítko „+ Přidat”; poznámky přijímají Markdown).
6. **Chcete-li si data zachovat:** stiskněte „💾 Uložit” (nebo Nastavení → Uložit); stáhne se nový soubor HTML se všemi daty. Od té doby používejte tento soubor.
7. Záloha: Nastavení → „Export JSON”; obnova importem JSON v Nastavení.
8. Chcete-li aplikaci vynulovat a vybrat jazyk: Nastavení → „Clean Quine”.
9. Karty dashboardu lze přeskupit pomocí „✏️ Edit Mode” (poté „Done”).

## Soukromí a síť

- **Úložiště:** hlavní datový objekt je v souboru HTML; navíc `localStorage` používá klíč `omnihost_db` (po „Uložit” se automaticky obnoví, aby jej kopie `.fff.json` mohla zahrnout). Pokud jej neexportujete šifrovaně, kopie `.fff.json` obsahuje hesla a tajemství aplikace jako prostý text: použijte export chráněný heslem.
- **Síť:** kód obsahuje několik volání třetích stran, omezených politikou CSP (`connect-src`) na čtyři hostitele; všechna odcházejí až po vaší akci:
  - `geocoding-api.open-meteo.com` a `api.open-meteo.com` — karta počasí na Dashboardu je **VÝCHOZÍ VYPNUTÁ**; po kliknutí na „Show local weather” (dobrovolné, zapamatované v nastavení v souboru; lze vypnout pomocí „Turn weather off”) se město odvozené z časového pásma prohlížeče odešle k geokódování, poté souřadnice pro předpověď; výsledky se ukládají do mezipaměti na 30 minut. Bez kliknutí se při načtení neodešle žádný požadavek;
  - `api.dictionaryapi.dev` — pouze když použijete vyhledávání ve slovníku (hledané slovo; případně zvuk výslovnosti od stejného hostitele);
  - `api.mymemory.translated.net` — pouze když použijete překlad v Utilities (text k přeložení).
- **Hesla a tajemství:** moduly Security/Passwords/TOTP uchovávají data jako prostý text v objektu JSON v souboru a v `localStorage` (`omnihost_db`); modul „Encrypt” je samostatný. Ochrana v prohlížeči je pouze kosmetická (poznámka se zobrazuje i na stránce Passwords). Ukázkové položky jsou veřejné testovací přihlašovací údaje (klíče Stripe z dokumentace byly nahrazeny zástupným textem). Neukládejte sem důležitá hesla na sdíleném počítači a uložený soubor nešiřte.
- Odkazy na jiné weby (např. github.com, trade-free.org, apps.yunohost.org) se otevírají pouze po kliknutí.
- Žádná analytika, účet ani vlastní server.

## Upozornění

Osobní organizační nástroj, pouze pro informaci. Moduly ve skupinách „Health” a „Finance” (deník příznaků, alergie, doplňky stravy, finanční kalkulačky, odhad daně atd.) neposkytují lékařské ani finanční poradenství a nenahrazují odborníka. Citáty a ukázkové texty ve wiki jsou demonstrační obsah a nebyla u nich ověřována atribuce.

## Spuštění lokálně / offline

Stáhněte `index.html` (a složku `vendor/`, která obsahuje `jsQR.js` pro čtečku QR kódů) a otevřete jej v prohlížeči. Téměř všechny moduly fungují bez internetu; počasí, slovník a překlad potřebují připojení.

## Licence

MIT — viz soubor LICENSE. Stránka „Licenses” v aplikaci, hlavička souboru a texty wiki uvádějí totéž (MIT). Komponenty třetích stran (např. jsQR, qrcodejs) zůstávají pod vlastními licencemi uvedenými na stránce „Licenses”. NOTICE: úplný seznam vložených komponent třetích stran (jsQR 1.4.0 Apache-2.0; písma JetBrains Mono, DM Sans, Playfair Display pod SIL OFL 1.1; logo Trade-Free; online služby) s verzemi a autorskými právy je v [NOTICE.md](NOTICE.md).

## Audit

10. 10. 2026: ověřeno v prohlížeči (0 chyb JS; k tomuto datu existoval automatický požadavek na Open-Meteo, nyní odstraněný). Opraven uložený XSS (pole `priority` úkolů a `module` kanálu), který bylo možné spustit zákeřným importem JSON, a přístupnost (názvy ovládacích prvků, kontrast, seznamy Markdown). Kolo 2 (11. 10. 2026): licence sjednocena na CC0 (stránka „Licenses”, wiki, kartička); počasí na Dashboardu je nyní dobrovolné (žádný automatický požadavek při načtení); statický text „nic se nikam neodesílá” na kartě About byl sladěn s textem v i18n; testovací klíče Stripe nahrazeny zástupným textem.

## Historie / Changelog

### 2.2.0 — 2026-10-27
- Líné načítání 71 jazykových balíčků rozhraní jiných než angličtina (inertní bloky JSON čtené při prvním použití přes getter), při zachování jednoho souboru, offline; obsah shodný s 2.1.0, ověřeno pomocí `tests/lazy-i18n.test.mjs` (16 kontrol). Soubor 5,45 → 4,04 MB. Líné načítání samotného kódu modulů zůstává plánováno.

### 2.1.0 — 2026-10-27
- Nová prohlídka s průvodcem (tlačítko 🧭, 6 kroků, 8 jazyků), dobrovolná; test `tests/tour.test.mjs` (38 kontrol, desktop a 360 px).
- README: vyhledávání modulů a pracovní prostory uvedeny jako již existující; rozpis velikosti (údaj „~4 MB” byl zastaralý: soubor má ~5,4 MB); líné načítání modulů zdokumentováno jako plánované, s důvodem.
- Texty v 8 jazycích (fr/it/es/pt/de/hu jsou automatické, bez ověření rodilým mluvčím).

### 2.0.0 — 2026-10-26

- **Pracovní prostory** (tlačítko 🗂 v horní liště): profily modulů — All, Home, Office, School — plus vaše vlastní, uložené z aktuální viditelnosti (max. 12). Pracovní prostor pouze skrývá stránky bočního panelu; žádná data se nemažou a Dashboard a Settings zůstávají vždy viditelné. Oprava: skryté moduly se nyní při spuštění znovu uplatňují.
- **Rozšířený příkazový řádek Ctrl/Cmd+K**: přepíná pracovní prostory a prohledává (tolerantně k překlepům, bez ohledu na diakritiku) místní data v ~35 kolekcích, nejen poznámky a deník. Hesla, zabezpečené poznámky a zdravotní údaje jsou vyloučeny. Moduly na skrytých stránkách se již v seznamu skoků nezobrazují.

### 1.3.10 — 2026-10-23

- Přístupnost: na dotykových obrazovkách (`pointer:coarse`) mají malá tlačítka, výběry, textová pole a navigace bočního panelu alespoň 44×44 px (dříve 23–36 px). Na desktopu beze změny.

### 1.3.9 — 2026-10-22

Zabezpečení: žádné inline obslužné funkce, přísné CSP, volitelné hlavní heslo.

- **Delegování událostí:** všech 1 395 inline obslužných funkcí (`onclick=`, `onchange=`, `oninput=` atd., ve statickém HTML i v šablonách JS) bylo nahrazeno atributy `data-act` / `data-a1…` a jediným dispečerem na `document`, který volá funkce z tabulky povolených (455 akcí). Chování je nezměněno (ověřeno automatickým čtečem ekvivalence: 1 190 z 1 191 různých míst shodných, jediným rozdílem je generátor náhodných hesel).
- **Přísné CSP:** `'unsafe-inline'` bylo odstraněno ze `script-src` (pouze `'self' blob:` a hashe sha256 skutečných inline skriptů); výjimka byla odstraněna z `fff.config.json`; `fixcsp`, `info` a přísná kontrola `check` procházejí bez výjimek. „Save Minified” již skripty nepřepisuje (zneplatnilo by to hashe). `style-src` stále povoluje `'unsafe-inline'`.
- **Volitelné hlavní heslo** (Nastavení): šifruje citlivá pole (hesla, klíče 2FA, položky trezoru) pomocí AES-256-GCM, PBKDF2-SHA256 600 000 iterací, samostatná sůl/IV pro každé pole; vyžádá se při prvním přístupu k modulu, uchovává se pouze v paměti po dobu relace (automatické zamčení po 15 min nečinnosti); změna, vypnutí, migrace z prostého textu; zprávy v 8 jazycích. Kopie `.fff.json` tato pole uchovává zašifrovaná. Obnova neexistuje: ztracené hlavní heslo nelze obnovit jinak než smazáním chráněných dat.
- Nativní dialogy `confirm`/`prompt` byly nahrazeny dialogy na stránce (sdílený modul `dialog`); překlady rozhraní dokončeny (parita i18n).
- Přidán `NOTICE.md` (komponenty třetích stran). Opraveno: stahování Scratchpadu omylem používalo `document.URL`.
- Testy: `tests/master-pw.test.mjs` (nový), `audit-r10`, `fff-r8` a `restore-r6` aktualizovány/prochází.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle a velikost textu opraveny.

- 1.3.7 — 2026-10-22: zabezpečení. Data (localStorage, kopie vložená v souboru a každý importovaný JSON nebo záloha `.fff.json`) se nyní validují podle schématu: ID musí odpovídat `^[A-Za-z0-9_-]{1,64}$`, kontrolují se typy a velikosti, nebezpečné klíče (`__proto__` …) a texty se opravují nebo odstraňují, se zprávou v 8 jazycích. Každá hodnota pocházející z dat a vložená do inline obslužné funkce nebo šablony je escapována (`jsa()`/`esc()`), takže nepřátelská záloha již nemůže spustit kód ani číst `localStorage.omnihost_db`. Nešifrovaná kopie `.fff.json` ze sady již neobsahuje hesla, klíče 2FA ani položky trezoru (kopie vytvořená s heslem zůstává úplná a šifrovaná); poznámka v Nastavení to vysvětluje. Neprovedeno: CSP stále obsahuje `'unsafe-inline'` (zbývá asi 1 390 inline obslužných funkcí; jejich migrace na `addEventListener` je větší refaktoring). Nový test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu
- 1.3.1 — 2026-10-19: rychlý přepínač modulů (`Ctrl/Cmd+K`, tlačítko 🔍) s vyhledáváním v poznámkách a deníku, automatické přístupné názvy pro ovládací prvky bez popisku a háčky „poslední zálohy” kopie `.fff.json` (vše popsáno výše) jsou přítomny v aktuální verzi: byly omylem odstraněny při dřívějším úklidu a byly obnoveny, s texty nyní v 8 jazycích. Opraveno: hashe skriptů přidané do CSP stránky vedle `'unsafe-inline'` způsobily, že prohlížeč blokoval každou inline obslužnou funkci (`onclick=` atd.); hashe byly odstraněny a CSP ponechává `script-src 'self' 'unsafe-inline' blob:` jako dříve.

- 1.1.0 — 2026-10-14: nepřesné vyhledávání v poznámkách a deníku v `Ctrl/Cmd+K` (FFF.search); kopie `.fff.json` prostřednictvím sdílených modulů (core, label, bundle, search); nové testy: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci (první číslovaná verze; v bočním panelu, se štítkem přeloženým do 71 jazyků).

**Kolo 7 — 11. října 2026**.
- Opraveno: na úzkých obrazovkách banner s výzvou k daru zakrýval poznámku v zápatí otevřeného bočního panelu (upozornění „Personal organizer, informational only…”); boční panel má nyní dole místo pro banner (a pokud je banner skrytý, místo ztrácí).
- Ověřeno, nereprodukováno: zpoždění události `load` offline (v testu se `load` spustí asi za 0,9 s, síť blokována).
- Beze změny: inline obslužné funkce zůstávají (důvod z Kola 6 platí).

**Kolo 6 — 11. října 2026**.
- Nové: rychlý přepínač modulů — `Ctrl/Cmd+K` nebo tlačítko 🔍 v horní liště; prohledává 141 modulů podle názvu nebo skupiny, navigace pomocí ↑↓, Enter otevře. Klávesa `Esc` nyní zavře jakýkoli dialog.
- Encrypt / Decrypt: viditelný stav (s `aria-live`) pod výstupním polem pro úspěch/selhání, nejen toast.
- Horní lišta se na úzkých obrazovkách láme do dvou řádků (již neořezává tlačítka); obsah má dole místo pro tlačítko daru.
- Beze změny: inline obslužné funkce (~1400) zůstávají — soubor se ukládá jako „quine” přes `outerHTML` a „minify” přepisuje skript, takže by CSP založené na hashích zneplatnilo uložené soubory.

**Kolo 5 — 11. října 2026**.
- Dešifrování s chybným heslem nyní vyprázdní výstupní pole (starý text již nezůstává).
- Zpráva o daru již nezakrývá tlačítko úprav dashboardu (tlačítko bylo posunuto výše; obsah má dole místo); zpráva je orientační bod `complementary`.
- Přístupnost: název pro výběr jazyka, správné pořadí nadpisů v kalendáři; axe-core = 0 porušení při 1280 a 360 px.
- Beze změny: 1377 inline obslužných funkcí (`onclick=` atd.) zůstává; kvalitu překladů do 71 jazyků nelze ověřit.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Souhrn

OmniHost je osobní produktivní sada „quine” v jediném souboru (poznámky, plánovač, finance, učení, nástroje, zabezpečení a další; 30 motivů; rozhraní v 71 jazycích). Data jsou uvnitř souboru HTML a v localStorage (`omnihost_db`); „Uložit” stáhne kopii s vloženými daty. Využití sítě je omezeno na Open-Meteo (počasí na dashboardu, dobrovolné), dictionaryapi.dev (slovník) a MyMemory (překlad). Licence MIT.

### 1.3.5 — 2026-10-22
- Přístupnost a mobil: pouze jeden H1 na stránce (nadpisy Markdown se stanou H2), texty o velikosti alespoň 12 px a dotykové cíle alespoň 24 px.

### 1.3.4 — 2026-10-22
- Zbývající anglické popisky a texty v jiných jazycích jsou přeloženy (popisy modulů, bezpečnostní kontrolní seznam, reference HTTP, názvy měsíců v kalendáři, kategorie a stavy, cvičení a jídla, text profilu) a přístupné názvy výběrů jazyka Translator a Dictionary nyní následují jazyk rozhraní. Vlastní jména, citáty, kód a identifikátory zůstávají tak, jak byly napsány.

### 1.3.3 — 2026-10-22
- Dokumentace modulů (průvodci a přehledy) je nyní přeložena do všech 8 jazyků a uvítací obsah (úkoly, deník, kontakty, cíle, recepty, kartičky a další ukázková data) následuje jazyk rozhraní, i když jej později přepnete. Upravené položky zůstávají nedotčeny; přeloženo bylo také několik popisků modulů (citáty si ponechávají původní jazyk a atribuci).

### 1.3.2 — 2026-10-22
- Upozornění v bočním panelu se nyní zobrazuje v jediném jazyce a uvítací úkoly, ukázkový kanál aktivit a několik popisků a štítků byly přeloženy do jazyků rozhraní (texty citátů a ostatní ukázková data zůstávají tak, jak byla napsána).
