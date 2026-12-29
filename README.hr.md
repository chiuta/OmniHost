# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.3 · **Zadnje ažuriranje:** 22. 11. 2026.

**Status:** stabilno · **Izvan mreže:** treba internet za vremensku prognozu, rječnik i prijevod (samo na zahtjev)

Osobni paket za produktivnost u jednoj HTML datoteci („quine”): bilješke, planer, financije, učenje, alati i mnogi moduli, inspirirano YunoHostom.

**Uživo:** https://chiuta.github.io/OmniHost/

![Snimka zaslona](screenshot.en.png)

## Što je to

OmniHost je datoteka `index.html` (~4,0 MB) koja radi kao potpuna osobna aplikacija, bez poslužitelja i bez korisničkog računa. Podaci se čuvaju u JSON objektu unutar datoteke (`omnihost-store`); gumb „Spremi” preuzima kopiju aplikacije sa svim ugrađenim podacima. Sučelje prikazuje „141 modul”, a opis na stranici naziva ga „Single-File Sovereignty”. Zadano sučelje je na engleskom.

## Značajke

Bočne trake grupiraju module (s brojem stavki prikazanim u aplikaciji):

- **Pregled:** Nadzorna ploča (kartica s pozdravom, satom, vremenskom prognozom, citatom, brzim statistikama, kalendarom, zadacima / Kanbanom, odbrojavanjem, aktivnošću, „O OmniHostu”), Life Stats, Stats, Export.
- **Stvaranje:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Organizacija:** Planner (kalendar, tjedan, godina, rutine, obroci, čišćenje, sprint), Finance, People, Collections.
- **Produktivnost**, **Zdravlje**, **Učenje** (uključujući kartice za učenje).
- **Alati:** Dev Toolkit, Creative Studio, Utilities (uključujući rječnik i prijevod, generator i čitač QR kodova), Documents.
- **Sigurnost:** Security (uključujući ključeve). **Meta:** Activity, Settings.
- Vremenske crte (Svemir, Galaksija, Sunčev sustav, geološka, povijesna itd.) i ugrađeni wiki s vodičima za module, u Notes.
- 30 vizualnih tema i „Custom Studio”; način uređivanja nadzorne ploče (promjena redoslijeda povlačenjem, promjena veličine).
- Sučelje na 71 jeziku, uključujući rumunjski.
- Brzi izbornik modula (`Ctrl/Cmd+K`).
- JSON izvoz / uvoz, vraćanje na „Clean Quine”, prikaz izvornog koda i stranica „Licenses” (zasluge za komponente, uključujući jsQR i qrcodejs).
- **Vođeni obilazak (2.1.0):** gumb 🧭 u gornjoj traci pokreće obilazak od 6 koraka (8 jezika; na ostalima engleski): grupirana bočna traka, radni prostori, `Ctrl/Cmd+K`, tema i jezik, Spremi (gdje se nalaze vaši podaci) i privatnost. Neobavezan je, samo ističe postojeće kontrole, ništa ne sprema i ništa ne šalje; Esc ili „Close tour” završava ga; radi na zaslonima širine telefona (dijaloški okvir postaje donji list). Odgovara na zabrinutost da 141 modul može obeshrabriti početnika: počnite s nadzornom pločom i bilješkama, a ostalo sakrijte radnim prostorom.
- **Pretraživanje modula - već postoji, nepromijenjeno:** `Ctrl/Cmd+K` (ili 🔍) pretražuje 141 modul po nazivu i grupi (od 1.3.1) te, od 2.0.0, i vaše lokalne podatke; *radni prostori* (2.0.0) sakrivaju stranice koje ne koristite.
- **O veličini (~5,4 MB u 2.1.0, ~4,0 MB od 2.2.0), izmjereno na 2.0.0 po rasponima redaka (približno):** oko 3,8 MB je skripta (uključujući prijevode sučelja), 0,7 MB prevedeni početni sadržaj wikija, 0,3 MB ugrađeni fontovi, 0,3 MB HTML stranica, 0,1 MB vaši podaci i 0,1 MB zajednički komplet; `vendor/jsQR.js` (0,26 MB) je zasebno.
- **Lijeno učitavanje jezičnih paketa sučelja (2.2.0):** od ~3,5 MB skripte, oko 2,3 MB (65 %) bili su prijevodi sučelja za 72 jezika, svi parsirani i izvršeni pri svakom pokretanju. Sada je kodom samo engleski (zamjenski jezik); ostalih 71 jezika su inertni JSON blokovi (`<script type="application/json" id="oh-lp-xx">`) u istoj datoteci, učitani i parsirani pri prvom čitanju `I18N.xx` (na primjer kad promijenite jezik), putem svojstva getter, tako da se nijedan drugi kod nije mijenjao. I dalje **jedna datoteka, izvan mreže, bez mreže, bez `eval`, bez dodatnog sloja dekompresije**; „Spremi” zadržava blokove u spremljenoj kopiji. Provjereno pomoću `tests/lazy-i18n.test.mjs`: svih 72 jezika identično je 2.1.0 (isti ključevi, vrijednosti i redoslijed ključeva, provjereno otiscima izračunanima na datoteci 2.1.0), također u kopiji spremljenoj pomoću „Spremi”. Izmjereno (headless Chromium na vrlo opterećenom zajedničkom spremniku, dakle samo okvirno; ponovite na svom računalu): datoteka 5,45 → 4,04 MB; JS hrpa pri učitavanju 8,4 → 4,8 MB; medijan DOMContentLoaded otprilike 9-9,5 s → 4-6,5 s u istim bučnim uvjetima (vrijeme skripte ~1,4-1,8 s → ~1,2 s).
- **Planirano (nije implementirano): lijeno učitavanje samog koda modula.** Kod ~140 modula (oko 0,7 MB funkcija), rječnik dodataka sučelja (`UIX_DICT`, ~0,2 MB) i prevedeni početni sadržaj wikija (0,7 MB JSON-a) i dalje se parsiraju pri pokretanju. Razdvajanje koda modula u jednodatotečnom „quineu” zahtijevalo bi učitavač za odgođene blokove i pažljivu reviziju ovisnosti među modulima (globalno stanje, popis dopuštenih inline rukovatelja `OH_ACT`), što se u ovom krugu nije moglo sigurno učiniti. Radni prostori i dalje smanjuju ono što vidite, a ne ono što preglednik parsira.

## Nove značajke (1.1.0)

- **Pretraživanje bilješki i dnevnika** u izborniku `Ctrl/Cmd+K`: ispod popisa modula pojavljuje se odjeljak „U bilješkama i dnevniku” (BM25, tolerancija na pogreške u tipkanju, dijakritici se zanemaruju); klik ili Enter otvara bilješku ili zapis dnevnika.
- Sigurnosna kopija `.fff.json` (zajednički modul „fff-kit”, lokalno, bez mreže): otvara se iz dijaloga koji se pojavi klikom na verziju u podnožju (izvoz, izvoz zaštićen lozinkom, uvoz uz potvrdu, brisanje podataka aplikacije). Kopija obuhvaća bazu podataka aplikacije (`omnihost_db`); pri uvozu uvezena kopija ima prednost pred podacima u datoteci. Izvoz označava „zadnju sigurnosnu kopiju”.
- Dijalog izbornika sada ima ulogu dijaloga (pristupačnost). Postojeći inline rukovatelji nisu mijenjani.
- Tekstovi izbornika i pretraživanja bilješki/dnevnika (te nastavci automatski generiranih pristupačnih naziva) dostupni su na 8 jezika (ro, en, fr, it, es, pt, de, hu; jezik se preuzima iz postavki aplikacije); na ostalim jezicima sučelja prikazuju se na engleskom. Prijevodi fr/it/es/pt/de/hu su automatski i **nije ih provjerio izvorni govornik.**
- `fff.config.json` označava aplikaciju kao „samoizmjenjujuću” (gumb Spremi preuzima kopiju s ugrađenim podacima); dijalog kompleta upozorava da se hash spremljene kopije razlikuje.

## Korisnički vodič

1. Otvorite `index.html`. Na nadzornoj ploči prođite zadatke otkrivanja na popisu „Zadaci”.
2. Krećite se među modulima pomoću bočne trake (☰ na uskim zaslonima).
3. Promijenite jezik pomoću izbornika jezika u gornjoj traci ili u Postavkama.
4. Odaberite temu gumbom „Tema” (30 tema) ili u „Custom Studio”.
5. Dodajte sadržaj u module (gumb „+ Dodaj”; bilješke prihvaćaju Markdown).
6. **Da biste zadržali svoje podatke:** pritisnite „💾 Spremi” (ili Postavke → Spremi); preuzima se nova HTML datoteka sa svim podacima. Odsad koristite tu datoteku.
7. Sigurnosna kopija: Postavke → „Export JSON”; vraćanje uvozom JSON-a u Postavkama.
8. Za vraćanje aplikacije na početno stanje i odabir jezika: Postavke → „Clean Quine”.
9. Kartice nadzorne ploče mogu se preslagati pomoću „✏️ Edit Mode” (zatim „Done”).

## Privatnost i mreža

- **Pohrana:** glavni objekt podataka nalazi se u HTML datoteci; uz to `localStorage` koristi ključ `omnihost_db` (nakon „Spremi” automatski se ponovno gradi kako bi kopija `.fff.json` mogla uključivati i njega). Osim ako ga ne izvezete šifriranog, kopija `.fff.json` sadrži lozinke i tajne aplikacije kao običan tekst: koristite izvoz zaštićen lozinkom.
- **Mreža:** kod sadrži nekoliko poziva trećim stranama, ograničenih politikom CSP (`connect-src`) na četiri poslužitelja; svi odlaze tek nakon vaše radnje:
  - `geocoding-api.open-meteo.com` i `api.open-meteo.com` — kartica s vremenskom prognozom na nadzornoj ploči **ZADANO JE ISKLJUČENA**; klikom na „Show local weather” (izbor, pamti se u postavkama u datoteci; može se isključiti s „Turn weather off”) grad zaključen iz vremenske zone preglednika šalje se radi geokodiranja, zatim koordinate radi prognoze; rezultati se predmemoriraju 30 minuta. Bez klika pri učitavanju ne odlazi nijedan zahtjev;
  - `api.dictionaryapi.dev` — samo kad koristite pretraživanje rječnika (tražena riječ; eventualno zvuk izgovora s istog poslužitelja);
  - `api.mymemory.translated.net` — samo kad koristite prijevod u Utilities (tekst za prevođenje).
- **Lozinke i tajne:** moduli Security/Passwords/TOTP čuvaju podatke kao običan tekst u JSON objektu u datoteci i u `localStorage` (`omnihost_db`); modul „Encrypt” je zaseban. Zaštita u pregledniku samo je kozmetička (napomena se pojavljuje i na stranici Passwords). Primjeri unosa javni su probni vjerodajnici (Stripe ključevi iz dokumentacije zamijenjeni su rezerviranim tekstom). Ne pohranjujte važne lozinke ovdje na zajedničkom računalu i ne distribuirajte spremljenu datoteku.
- Poveznice na druga web-mjesta (npr. github.com, trade-free.org, apps.yunohost.org) otvaraju se samo klikom.
- Bez analitike, korisničkog računa i vlastitog poslužitelja.

## Upozorenje

Osobni alat za organizaciju, samo informativno. Moduli u grupama „Health” i „Finance” (dnevnik simptoma, alergije, dodaci prehrani, financijski kalkulatori, procjena poreza itd.) ne pružaju medicinske ni financijske savjete i ne zamjenjuju stručnjaka. Citati i primjeri tekstova u wikiju demonstracijski su sadržaj i nije im provjereno navođenje izvora.

## Pokretanje lokalno / izvan mreže

Preuzmite `index.html` (i mapu `vendor/`, koja sadrži `jsQR.js` za čitač QR kodova) i otvorite ga u pregledniku. Gotovo svi moduli rade bez interneta; vremenska prognoza, rječnik i prijevod trebaju vezu.

## Licenca

MIT — pogledajte datoteku LICENSE. Stranica „Licenses” u aplikaciji, zaglavlje datoteke i tekstovi wikija kažu isto (MIT). Komponente trećih strana (npr. jsQR, qrcodejs) ostaju pod vlastitim licencama, navedenima na stranici „Licenses”. NOTICE: potpuni popis ugrađenih komponenti trećih strana (jsQR 1.4.0 Apache-2.0; fontovi JetBrains Mono, DM Sans, Playfair Display pod SIL OFL 1.1; logotip Trade-Free; internetske usluge) s verzijama i autorskim pravima nalazi se u [NOTICE.md](NOTICE.md).

## Revizija

10. 10. 2026.: provjereno u pregledniku (0 JS pogrešaka; na taj datum postojao je automatski zahtjev prema Open-Meteo, sada uklonjen). Ispravljen pohranjeni XSS (polja `priority` zadataka i `module` feeda) koji se mogao pokrenuti zlonamjernim JSON uvozom, uz pristupačnost (nazivi za kontrole, kontrast, Markdown popisi). Krug 2 (11. 10. 2026.): licenca ujednačena na CC0 (stranica „Licenses”, wiki, kartica za učenje); vremenska prognoza na nadzornoj ploči sada je opcionalna (bez automatskog zahtjeva pri učitavanju); statični tekst „ništa se nigdje ne šalje” u kartici About usklađen je s onim u i18n; probni Stripe ključevi zamijenjeni su rezerviranim tekstom.

## Povijest / Dnevnik promjena

### 2.2.0 — 2026-10-27
- Lijeno učitavanje 71 jezičnog paketa sučelja koji nisu engleski (inertni JSON blokovi čitaju se pri prvoj uporabi putem gettera), uz zadržavanje jedne datoteke, izvan mreže; sadržaj identičan 2.1.0, provjereno pomoću `tests/lazy-i18n.test.mjs` (16 provjera). Datoteka 5,45 → 4,04 MB. Lijeno učitavanje samog koda modula i dalje je planirano.

### 2.1.0 — 2026-10-27
- Novi vođeni obilazak (gumb 🧭, 6 koraka, 8 jezika), neobavezan; test `tests/tour.test.mjs` (38 provjera, radna površina i 360 px).
- README: pretraživanje modula i radni prostori navedeni kao već postojeći; raščlamba veličine (podatak „~4 MB” bio je zastario: datoteka je ~5,4 MB); lijeno učitavanje modula dokumentirano kao planirano, s razlogom.
- Tekstovi na 8 jezika (fr/it/es/pt/de/hu su automatski, bez provjere izvornog govornika).

### 2.0.0 — 2026-10-26

- **Radni prostori** (gumb 🗂 u gornjoj traci): profili modula — All, Home, Office, School — plus vaši vlastiti, spremljeni iz trenutne vidljivosti (najviše 12). Radni prostor samo skriva stranice bočne trake; nijedan podatak se ne briše, a Dashboard i Settings uvijek ostaju vidljivi. Ispravak: skriveni moduli sada se ponovno primjenjuju pri pokretanju.
- **Prošireni naredbeni redak Ctrl/Cmd+K**: mijenja radne prostore i pretražuje (tolerantno na pogreške u tipkanju, neosjetljivo na dijakritike) lokalne podatke u ~35 zbirki, ne samo bilješke i dnevnik. Lozinke, sigurne bilješke i zdravstveni podaci isključeni su. Moduli na skrivenim stranicama više se ne pojavljuju na popisu za skok.

### 1.3.10 — 2026-10-23

- Pristupačnost: na zaslonima osjetljivima na dodir (`pointer:coarse`) mali gumbi, izbornici, tekstna polja i navigacija bočne trake veliki su najmanje 44×44 px (bili su 23–36 px). Bez promjene na radnoj površini.

### 1.3.9 — 2026-10-22

Sigurnost: nema više inline rukovatelja, stroga CSP, neobavezna glavna lozinka.

- **Delegiranje događaja:** svih 1395 inline rukovatelja (`onclick=`, `onchange=`, `oninput=` itd., u statičnom HTML-u i u JS predlošcima) zamijenjeno je atributima `data-act` / `data-a1…` i jednim dispečerom na `document` koji poziva funkcije iz tablice dopuštenih (455 radnji). Ponašanje je nepromijenjeno (provjereno automatskim čitačem ekvivalentnosti: 1190 od 1191 različitih mjesta identično, jedina razlika je generator slučajnih lozinki).
- **Stroga CSP:** `'unsafe-inline'` uklonjen je iz `script-src` (samo `'self' blob:` i sha256 hashevi stvarnih inline skripti); iznimka je uklonjena iz `fff.config.json`; `fixcsp`, `info` i stroga provjera `check` prolaze bez iznimki. „Save Minified” više ne prepisuje skripte (to bi poništilo hasheve). `style-src` i dalje dopušta `'unsafe-inline'`.
- **Neobavezna glavna lozinka** (Postavke): šifrira osjetljiva polja (lozinke, 2FA ključeve, unose trezora) pomoću AES-256-GCM, PBKDF2-SHA256 600 000 iteracija, zasebna sol/IV po polju; traži se pri prvom pristupu modulu, čuva se samo u memoriji za trajanje sesije (automatsko zaključavanje nakon 15 min mirovanja); promjena, onemogućivanje, migracija s običnog teksta; poruke na 8 jezika. Kopija `.fff.json` zadržava ta polja šifriranima. Nema oporavka: izgubljena glavna lozinka ne može se poništiti osim brisanjem zaštićenih podataka.
- Izvorni dijalozi `confirm`/`prompt` zamijenjeni su dijalozima na stranici (zajednički modul `dialog`); prijevodi sučelja dovršeni (i18n paritet).
- Dodan `NOTICE.md` (komponente trećih strana). Ispravljeno: preuzimanje Scratchpada greškom je koristilo `document.URL`.
- Testovi: `tests/master-pw.test.mjs` (novi), `audit-r10`, `fff-r8` i `restore-r6` ažurirani/prolaze.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: ciljevi dodira i najmanja veličina teksta; ciljevi dodira i veličina teksta ispravljeni.

- 1.3.7 — 2026-10-22: sigurnost. Podaci (localStorage, kopija ugrađena u datoteku i svaki uvezeni JSON ili sigurnosna kopija `.fff.json`) sada se provjeravaju prema shemi: ID-ovi moraju odgovarati `^[A-Za-z0-9_-]{1,64}$`, provjeravaju se tipovi i veličine, nesigurni ključevi (`__proto__` …) i tekstovi popravljaju se ili uklanjaju, uz poruku na 8 jezika. Svaka vrijednost koja dolazi iz podataka i stavlja se u inline rukovatelj ili predložak escapea se (`jsa()`/`esc()`), tako da zlonamjerna sigurnosna kopija više ne može izvršiti kod ni čitati `localStorage.omnihost_db`. Nešifrirana kopija `.fff.json` iz kompleta više ne sadrži lozinke, 2FA ključeve ni unose trezora (kopija izrađena s lozinkom ostaje potpuna i šifrirana); napomena u Postavkama to objašnjava. Nije učinjeno: CSP i dalje ima `'unsafe-inline'` (ostaje oko 1390 inline rukovatelja; njihova migracija na `addEventListener` veći je refaktoring). Novi test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracija, zaštita od clickjackinga
- 1.3.1 — 2026-10-19: brzi izbornik modula (`Ctrl/Cmd+K`, gumb 🔍) s pretraživanjem bilješki i dnevnika, automatski pristupačni nazivi za kontrole bez oznake i kuke „zadnje sigurnosne kopije” kopije `.fff.json` (sve opisano gore) prisutni su u trenutnoj verziji: bili su greškom uklonjeni pri ranijem čišćenju i vraćeni su, s tekstovima sada na 8 jezika. Ispravljeno: hashevi skripti dodani u CSP stranice uz `'unsafe-inline'` natjerali su preglednik da blokira svaki inline rukovatelj (`onclick=` itd.); hashevi su uklonjeni i CSP zadržava `script-src 'self' 'unsafe-inline' blob:` kao prije.

- 1.1.0 — 2026-10-14: neizrazito pretraživanje bilješki i dnevnika u `Ctrl/Cmd+K` (FFF.search); kopija `.fff.json` putem zajedničkih modula (core, label, bundle, search); novi testovi: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (prva numerirana verzija; u bočnoj traci, s oznakom prevedenom na 71 jezik).

**Krug 7 — 11. listopada 2026.**
- Ispravljeno: na uskim zaslonima baner za donacije prekrivao je napomenu u podnožju otvorene bočne trake (upozorenje „Personal organizer, informational only…”); bočna traka sada ima prostora pri dnu za baner (i gubi ga ako je baner skriven).
- Provjereno, nije reproducirano: kašnjenje događaja `load` izvan mreže (u testu `load` se aktivira na ~0,9 s, mreža blokirana).
- Nepromijenjeno: inline rukovatelji ostaju (razlog iz Kruga 6 i dalje vrijedi).

**Krug 6 — 11. listopada 2026.**
- Novo: brzi izbornik modula — `Ctrl/Cmd+K` ili gumb 🔍 u gornjoj traci; pretražuje među 141 modulom po nazivu ili grupi, navigacija pomoću ↑↓, Enter otvara. Tipka `Esc` sada zatvara svaki dijalog.
- Encrypt / Decrypt: vidljivo stanje (s `aria-live`) ispod izlaznog polja za uspjeh/neuspjeh, ne samo toast.
- Gornja traka na uskim zaslonima lomi se u dva reda (više ne odsijeca gumbe); sadržaj ima prostora pri dnu za gumb za donacije.
- Nepromijenjeno: inline rukovatelji (~1400) ostaju — datoteka se sprema kao „quine” putem `outerHTML`, a „minify” prepisuje skriptu, pa bi CSP temeljen na hashevima poništio spremljene datoteke.

**Krug 5 — 11. listopada 2026.**
- Dešifriranje s pogrešnom lozinkom sada prazni izlazno polje (stari tekst više ne ostaje).
- Poruka o donaciji više ne prekriva gumb za uređivanje nadzorne ploče (gumb je pomaknut više; sadržaj ima prostora pri dnu); poruka je orijentir `complementary`.
- Pristupačnost: naziv za izbornik jezika, ispravan redoslijed naslova u kalendaru; axe-core = 0 povreda na 1280 i 360 px.
- Nepromijenjeno: 1377 inline rukovatelja (`onclick=` itd.) ostaje; kvaliteta prijevoda na 71 jezik ne može se provjeriti.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Sažetak

OmniHost je osobni paket za produktivnost u jednoj datoteci, „quine” (bilješke, planer, financije, učenje, alati, sigurnost i više; 30 tema; sučelje na 71 jeziku). Podaci se nalaze unutar HTML datoteke i u localStorage (`omnihost_db`); „Spremi” preuzima kopiju s ugrađenim podacima. Upotreba mreže ograničena je na Open-Meteo (vremenska prognoza na nadzornoj ploči, po izboru), dictionaryapi.dev (rječnik) i MyMemory (prijevod). MIT licenca.

### 1.3.5 — 2026-10-22
- Pristupačnost i mobilni uređaji: samo jedan H1 na stranici (Markdown naslovi postaju H2), tekstovi od najmanje 12 px i ciljevi dodira od najmanje 24 px.

### 1.3.4 — 2026-10-22
- Preostale engleske oznake i tekstovi u drugim jezicima su prevedeni (opisi modula, sigurnosni popis za provjeru, HTTP referenca, nazivi mjeseci u kalendaru, kategorije i statusi, vježbe i obroci, tekst profila), a pristupačni nazivi izbornika jezika Translator i Dictionary sada slijede jezik sučelja. Vlastita imena, citati, kod i identifikatori ostaju kako su napisani.

### 1.3.3 — 2026-10-22
- Dokumentacija modula (vodiči i pregledi) sada je prevedena na svih 8 jezika, a pozdravni sadržaj (zadaci, dnevnik, kontakti, ciljevi, recepti, kartice za učenje i drugi demo podaci) prati jezik sučelja, i kad ga kasnije promijenite. Uređene stavke ostaju netaknute; prevedeno je i nekoliko oznaka modula (citati zadržavaju izvorni jezik i atribuciju).

### 1.3.2 — 2026-10-22
- Odricanje odgovornosti u bočnoj traci sada se prikazuje na jednom jeziku, a pozdravni zadaci, demo feed aktivnosti te nekoliko opisa alata i oznaka prevedeni su na jezike sučelja (tekstovi citata i ostali demo podaci ostaju kako su napisani).
