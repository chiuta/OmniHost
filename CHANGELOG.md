# Jurnal de modificări — OmniHost

Format: [SemVer](https://semver.org/lang/ro/) (MAJOR.MINOR.PATCH). Istoricul complet al versiunilor anterioare este în secțiunea „Istoric / Changelog” din [README.ro.md](README.ro.md).

## 2.5.2 — 2026-12-27

- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.5.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.5.0 — 2026-12-26

- Nou: anunț de versiune nouă. Pe http/https, la încărcare și la revenirea în filă, pagina compară versiunea ei cu cea din `app.json` de pe același server și, dacă există una mai nouă, afișează o bară cu „Actualizează” (reîncarcă ocolind cache-ul) și „Mai târziu”, în 8 limbi. Pe `file://` (deci și în copiile salvate deschise de pe disc) nu face nimic.
- Dacă datele din filă nu au putut fi păstrate în browser (cotă depășită, stocare blocată), primul clic pe „Actualizează” doar avertizează să salvezi fișierul.
- Copia salvată cu „Save” rămâne curată: bara stă într-un shadow root, pe care `outerHTML` nu îl serializează. Fără service worker; CSP neschimbată, în afară de hash-ul scriptului nou.

## 2.4.5 — 2026-12-13

- Reparat: aplicația nu mai pornea. După modificarea textului de licență din scriptul principal, hash-ul lui SHA-256 nu mai fusese recalculat în Content-Security-Policy, așa că browserul bloca tot scriptul aplicației (pagina rămânea goală, fără module). Hash-ul a fost recalculat (`fixcsp`); verificat în Chrome headless: fără încălcări CSP, fără erori în consolă.

## 2.4.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.4.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.4.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.4.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.4.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.3.8 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.3.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.3.1 — 2026-11-02

### Actualizat (surse, verificate la 2026-11-02)
- Fluxuri RSS din marcajele de pornire: Reuters World (`feeds.reuters.com`, oprit din iunie 2020) -> fluxul Google News filtrat pe reuters.com/world; NASA Image of the Day -> `https://www.nasa.gov/feeds/iotd-feed/`; FOSDEM -> `https://fosdem.org/2027/rss.xml` (ediția 2027, 30–31 ianuarie 2027); FLOSS Weekly -> `https://hackaday.com/floss-weekly/` și `https://feeds.libsyn.com/499093/rss` (emisiunea a părăsit TWiT).
- Verificate fără modificări: conturile de test Rebex (demo/password) și test.mosquitto.org (porturi 1883/8883/8080 etc.); limitele Open-Meteo (uz necomercial, sub 10 000 apeluri/zi) și MyMemory (5 000 de caractere/zi anonim).

## 2.3.0 — 2026-11-01

- Corectat: adaptorul «Trimite la…» nu mai aruncă eroare când kitul FFF lipsește (gardian pe fiecare bloc; găsit de testul «fără kit» din CI).

Nou: «Trimite la…» (fff-kit, modulul FFF.bridge) — după orice export de fișier (GPX, ICS, CSV, Markdown) apare butonul «Trimite la…» către aplicațiile compatibile, iar importul de fișiere al aplicației primește plicuri .fff.json trimise de ele, cu confirmare înainte de import. Fără rețea, fără telemetrie.

## 2.2.0 — 2026-10-27

### Adăugat
- Încărcare leneșă a pachetelor de limbă ale interfeței: din ~3,5 MB de script, ~2,3 MB erau traducerile în 72 de limbi (40 138 de chei, 39 699 de atribuiri `I18N['xx']['cheie']=…` împrăștiate prin cod, plus literalul `I18N`). Acum doar `en` rămâne cod; celelalte 71 de limbi sunt blocuri `<script type="application/json" id="oh-lp-xx">` inerte în același fișier, încărcate la prima citire a lui `I18N.xx` printr-un getter (`ohLazyI18N`), transparent pentru tot codul existent (inclusiv editorul de traduceri, `Object.keys(I18N)`, `DB._customI18N`). Un singur fișier, offline, fără rețea, fără `eval`; „Save” păstrează blocurile.
- Fișierul scade de la 5,45 MB la 4,04 MB; heap-ul JS la încărcare de la 8,4 la 4,8 MB (Chromium headless, container foarte încărcat: orientativ; DOMContentLoaded median ~9-9,5 s → ~4-6,5 s în aceleași condiții zgomotoase).
- Test nou `tests/lazy-i18n.test.mjs` (16 verificări): amprente ale tuturor celor 72 de limbi calculate pe fișierul 2.1.0 (chei, valori, ordinea cheilor identice), starea leneșă la pornire, schimbarea limbii, scrierea în limbi încărcate, copia salvată cu „Save” redeschisă, 0 cereri de rețea, 0 erori JS/CSP. Testele existente rulează neschimbate.

### Nu s-a implementat
- Încărcarea leneșă a codului modulelor propriu-zise (~0,7 MB de funcții), a dicționarului `UIX_DICT` (~0,2 MB) și a semințelor wiki (0,7 MB JSON): cer un încărcător pentru blocuri amânate și un audit al dependențelor dintre module (stare globală, lista albă `OH_ACT`) care nu s-a putut face în siguranță acum; planificat.
- Conținutul traducerilor nu s-a modificat; traducerile fr/it/es/pt/de/hu rămân automate, neverificate de vorbitori nativi.
- Verificat doar în Chromium headless.

## 2.1.0 — 2026-10-27

### Adăugat
- Tur ghidat opțional (butonul 🧭 din bara de sus): 6 pași care evidențiază bara laterală, spațiile de lucru, Ctrl/Cmd+K, tema și limba, Save și confidențialitatea. Nu salvează și nu trimite nimic; Esc îl închide; funcționează și pe ecran îngust. Texte în 8 limbi (traducerile fr/it/es/pt/de/hu sunt automate, neverificate de vorbitori nativi; în celelalte limbi ale interfeței apare engleza).
- Test nou `tests/tour.test.mjs` (38 de verificări: desktop și 360 px, tastatură, limbi, 0 cereri de rețea, date neschimbate).
- README: „Stare” și „Offline”, dimensiunea reală (~5,4 MB, cu descompunere aproximativă), notă că căutarea de module și spațiile de lucru existau deja.

### Nu s-a implementat
- Încărcarea leneșă a modulelor: cere împărțirea fișierului sau un strat de decompresie la rulare, ceea ce contrazice regula „un singur fișier, offline”; planificat, cu motivul în README.
- Căutarea de module: există deja (Ctrl/Cmd+K, din 1.3.1), neschimbată.

## 2.0.0 — 2026-10-26

Versiunea anterioară; vezi README.ro.md.
