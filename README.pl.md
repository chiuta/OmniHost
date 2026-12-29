# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilny · **Offline:** wymaga internetu dla pogody, słownika i tłumaczenia (tylko na życzenie)

Osobisty pakiet produktywności w jednym pliku HTML („quine"): notatki, planer, finanse, nauka, narzędzia i wiele modułów, zainspirowany YunoHost.

**Na żywo:** https://chiuta.github.io/OmniHost/

![Zrzut ekranu](screenshot.en.png)

## Czym jest

OmniHost to plik `index.html` (~4,0 MB), który działa jako kompletna aplikacja osobista, bez serwera i bez konta. Dane są przechowywane w obiekcie JSON wewnątrz pliku (`omnihost-store`); przycisk „Zapisz" pobiera kopię aplikacji z osadzonymi wszystkimi danymi. Interfejs pokazuje „141 modułów", a opis na stronie nazywa go „Single-File Sovereignty" („suwerenność jednego pliku"). Domyślny interfejs jest w języku angielskim.

## Funkcje

Paski boczne grupują moduły (z liczbą pozycji pokazaną w aplikacji):

- **Przegląd:** Pulpit (karta z powitaniem, zegarem, pogodą, cytatem, szybkimi statystykami, kalendarzem, zadaniami / Kanban, odliczaniem, aktywnością, „O OmniHost"), Statystyki życia, Statystyki, Eksport.
- **Tworzenie:** Studio pisania (Notatki, Dziennik, Brudnopis, Blog, Spotkania, Listy, Dziennik zmian, Wiedza, Cytaty, Edytor, Prompty, Pipeline, Cytaty).
- **Organizacja:** Planer (kalendarz, tydzień, rok, rutyny, posiłki, sprzątanie, sprint), Finanse, Ludzie, Kolekcje.
- **Produktywność**, **Zdrowie**, **Nauka** (w tym fiszki).
- **Narzędzia:** Zestaw narzędzi dla programistów, Studio kreatywne, Narzędzia użytkowe (w tym słownik i tłumaczenie, generator i skaner kodów QR), Dokumenty.
- **Bezpieczeństwo:** Bezpieczeństwo (w tym klucze). **Meta:** Aktywność, Ustawienia.
- Osie czasu (Wszechświat, Galaktyka, Układ Słoneczny, geologiczna, historyczna itd.) oraz wbudowana wiki z przewodnikami po modułach, w Notatkach.
- 30 motywów wizualnych i „Custom Studio"; tryb edycji pulpitu (zmiana kolejności przez przeciąganie, zmiana rozmiaru).
- Interfejs w 71 językach, w tym rumuńskim.
- Szybki przełącznik modułów (`Ctrl/Cmd+K`).
- Eksport / import JSON, reset do „Clean Quine", podgląd źródła i strona „Licencje" (informacje o autorach komponentów, w tym jsQR i qrcodejs).
- **Wycieczka z przewodnikiem (2.1.0):** przycisk 🧭 na górnym pasku uruchamia 6-krokową wycieczkę (8 języków; w pozostałych angielski): pogrupowany pasek boczny, przestrzenie robocze, `Ctrl/Cmd+K`, motyw i język, Zapisz (gdzie znajdują się twoje dane) oraz prywatność. Jest opcjonalna, tylko wyróżnia istniejące kontrolki, niczego nie zapisuje i niczego nie wysyła; Esc lub „Zamknij wycieczkę" ją kończy; działa na ekranach o szerokości telefonu (okno staje się dolnym panelem). Odpowiada na obawę, że 141 modułów może zniechęcać nowicjusza: zacznij od Pulpitu i Notatek, resztę ukryj za pomocą przestrzeni roboczej.
- **Wyszukiwanie modułów – już istniejące, bez zmian:** `Ctrl/Cmd+K` (lub 🔍) przeszukuje 141 modułów według nazwy i grupy (od 1.3.1), a od 2.0.0 także twoje dane lokalne; *przestrzenie robocze* (2.0.0) ukrywają strony, z których nie korzystasz.
- **O rozmiarze (~5,4 MB w 2.1.0, ~4,0 MB od 2.2.0), zmierzonym w 2.0.0 według zakresów linii (w przybliżeniu):** około 3,8 MB to skrypt (w tym tłumaczenia interfejsu), 0,7 MB przetłumaczone dane startowe wiki, 0,3 MB osadzone czcionki, 0,3 MB HTML stron, 0,1 MB twoje dane i 0,1 MB wspólny zestaw; `vendor/jsQR.js` (0,26 MB) jest osobno.
- **Leniwe ładowanie pakietów językowych interfejsu (2.2.0):** z ~3,5 MB skryptu około 2,3 MB (65%) stanowiły tłumaczenia interfejsu w 72 językach, wszystkie parsowane i wykonywane przy każdym uruchomieniu. Teraz kodem jest tylko angielski (język zapasowy); pozostałe 71 języków to nieaktywne bloki JSON (`<script type="application/json" id="oh-lp-xx">`) w tym samym pliku, ładowane i parsowane przy pierwszym odczycie `I18N.xx` (na przykład przy zmianie języka), przez getter właściwości, więc żaden inny kod nie został zmieniony. Nadal **jeden plik, offline, bez sieci, bez `eval`, bez dodatkowej warstwy dekompresji**; „Zapisz" zachowuje bloki w zapisanej kopii. Zweryfikowano testem `tests/lazy-i18n.test.mjs`: wszystkie 72 języki są identyczne jak w 2.1.0 (te same klucze, wartości i kolejność kluczy, sprawdzone odciskami obliczonymi na pliku 2.1.0), także w kopii zapisanej przyciskiem „Zapisz". Zmierzono (headless Chromium na bardzo obciążonym współdzielonym kontenerze, więc tylko orientacyjnie; powtórz na swoim komputerze): plik 5,45 → 4,04 MB; sterta JS przy ładowaniu 8,4 → 4,8 MB; mediana DOMContentLoaded z grubsza 9–9,5 s → 4–6,5 s w tych samych zaszumionych warunkach (czas skryptu ~1,4–1,8 s → ~1,2 s).
- **Planowane (niezaimplementowane): leniwe ładowanie samego kodu modułów.** Kod ~140 modułów (około 0,7 MB funkcji), słownik dodatków interfejsu (`UIX_DICT`, ~0,2 MB) i przetłumaczone dane startowe wiki (0,7 MB JSON) są nadal parsowane przy starcie. Podział kodu modułów w jednoplikowym „quine" wymagałby loadera dla bloków odroczonych i starannego audytu zależności między modułami (stan globalny, lista dozwolonych procedur obsługi inline `OH_ACT`), czego nie dało się bezpiecznie zrobić w tej rundzie. Przestrzenie robocze nadal zmniejszają to, co widzisz, a nie to, co parsuje przeglądarka.

## Nowe funkcje (1.1.0)

- **Wyszukiwanie w notatkach i dzienniku** w przełączniku `Ctrl/Cmd+K`: pod listą modułów pojawia się sekcja „W notatkach i dzienniku" (BM25, tolerancja literówek, ignorowanie znaków diakrytycznych); kliknięcie lub Enter otwiera notatkę lub wpis dziennika.
- Kopia zapasowa `.fff.json` (wspólny moduł „fff-kit", lokalny, bez sieci): otwiera się z okna, które pojawia się po kliknięciu wersji w stopce (eksport, eksport szyfrowany hasłem, import z potwierdzeniem, usunięcie danych aplikacji). Kopia obejmuje bazę danych aplikacji (`omnihost_db`); przy imporcie zaimportowana kopia ma pierwszeństwo przed danymi w pliku. Eksport oznacza „ostatnią kopię zapasową".
- Okno przełącznika ma teraz rolę dialogu (dostępność). Istniejące procedury obsługi inline nie zostały zmodyfikowane.
- Teksty przełącznika i wyszukiwania w notatkach/dzienniku (oraz przyrostki automatycznie generowanych dostępnych nazw) są dostępne w 8 językach (ro, en, fr, it, es, pt, de, hu; język jest pobierany z ustawień aplikacji); w pozostałych językach interfejsu pojawiają się po angielsku. Tłumaczenia fr/it/es/pt/de/hu są automatyczne i **nie zostały zweryfikowane przez native speakera.**
- `fff.config.json` oznacza aplikację jako „samomodyfikującą się" (przycisk Zapisz pobiera kopię z osadzonymi danymi); okno zestawu ostrzega, że skrót (hash) zapisanej kopii jest inny.

## Instrukcja użytkownika

1. Otwórz `index.html`. Na Pulpicie przejdź przez zadania odkrywcze z listy „Zadania".
2. Przechodź między modułami z paska bocznego (☰ na wąskich ekranach).
3. Zmień język za pomocą selektora języka na górnym pasku lub w Ustawieniach.
4. Wybierz motyw przyciskiem „Motyw" (30 motywów) lub w „Custom Studio".
5. Dodawaj treści w modułach (przycisk „+ Dodaj"; notatki akceptują Markdown).
6. **Aby zachować dane:** naciśnij „💾 Zapisz" (lub Ustawienia → Zapisz); zostanie pobrany nowy plik HTML ze wszystkimi danymi. Od tej pory używaj tego pliku.
7. Kopia zapasowa: Ustawienia → „Eksportuj JSON"; przywracanie za pomocą importu JSON w Ustawieniach.
8. Aby zresetować aplikację i wybrać język: Ustawienia → „Clean Quine".
9. Karty pulpitu można przestawiać w „✏️ Tryb edycji" (następnie „Gotowe").

## Prywatność i sieć

- **Przechowywanie:** główny obiekt danych znajduje się w pliku HTML; dodatkowo `localStorage` używa klucza `omnihost_db` (po „Zapisz" jest odbudowywany automatycznie, aby kopia `.fff.json` mogła go zawierać). Jeśli nie wyeksportujesz jej w postaci zaszyfrowanej, kopia `.fff.json` zawiera hasła i sekrety aplikacji jako zwykły tekst: użyj eksportu szyfrowanego hasłem.
- **Sieć:** kod zawiera kilka wywołań do stron trzecich, ograniczonych polityką CSP (`connect-src`) do czterech hostów; wszystkie wychodzą dopiero po twojej akcji:
  - `geocoding-api.open-meteo.com` i `api.open-meteo.com` — karta pogody na Pulpicie jest **domyślnie WYŁĄCZONA**; po kliknięciu „Pokaż pogodę lokalną" (opt-in, zapamiętane w ustawieniach w pliku; można wyłączyć przyciskiem „Wyłącz pogodę") miasto wywnioskowane ze strefy czasowej przeglądarki jest wysyłane do geokodowania, a następnie współrzędne do prognozy; wyniki są buforowane przez 30 minut. Bez kliknięcia przy ładowaniu nie wychodzi żadne żądanie;
  - `api.dictionaryapi.dev` — tylko gdy korzystasz ze słownika (wyszukiwane słowo; ewentualnie dźwięk wymowy z tego samego hosta);
  - `api.mymemory.translated.net` — tylko gdy korzystasz z tłumaczenia w Narzędziach użytkowych (tekst do przetłumaczenia).
- **Hasła i sekrety:** moduły Bezpieczeństwo/Hasła/TOTP przechowują dane jako zwykły tekst w obiekcie JSON w pliku i w `localStorage` (`omnihost_db`); moduł „Szyfruj" jest osobny. Ochrona w przeglądarce jest jedynie kosmetyczna (uwaga pojawia się także na stronie Haseł). Przykładowe wpisy to publiczne dane testowe (klucze Stripe z dokumentacji zastąpiono symbolem zastępczym). Nie przechowuj tu ważnych haseł na wspólnym komputerze i nie rozpowszechniaj zapisanego pliku.
- Linki do innych stron (np. github.com, trade-free.org, apps.yunohost.org) otwierają się tylko po kliknięciu.
- Bez analityki, konta i własnego serwera.

## Ostrzeżenie

Osobiste narzędzie organizacyjne, wyłącznie informacyjne. Moduły z grup „Zdrowie" i „Finanse" (dziennik objawów, alergie, suplementy, kalkulatory finansowe, szacowanie podatku itd.) nie stanowią porady medycznej ani finansowej i nie zastępują specjalisty. Cytaty i przykładowe teksty w wiki to treści demonstracyjne i nie zostały sprawdzone pod kątem przypisania autorstwa.

## Uruchamianie lokalne / offline

Pobierz `index.html` (oraz folder `vendor/`, który zawiera `jsQR.js` dla skanera QR) i otwórz w przeglądarce. Prawie wszystkie moduły działają bez internetu; pogoda, słownik i tłumaczenie wymagają połączenia.

## Licencja

MIT — zob. plik LICENSE. Strona „Licencje" w aplikacji, nagłówek pliku i teksty wiki mówią to samo (MIT). Komponenty stron trzecich (np. jsQR, qrcodejs) pozostają na własnych licencjach, wymienionych na stronie „Licencje". NOTICE: pełna lista osadzonych komponentów stron trzecich (jsQR 1.4.0 Apache-2.0; czcionki JetBrains Mono, DM Sans, Playfair Display na licencji SIL OFL 1.1; logo Trade-Free; usługi online) z wersjami i prawami autorskimi znajduje się w [NOTICE.md](NOTICE.md).

## Audyt

2026-10-10: zweryfikowano w przeglądarce (0 błędów JS; w tamtej dacie istniało automatyczne żądanie do Open-Meteo, obecnie usunięte). Naprawiono przechowywany XSS (pola `priority` zadań i `module` kanału), który mógł zostać wywołany przez złośliwy import JSON, a także dostępność (nazwy kontrolek, kontrast, listy Markdown). Runda 2 (2026-10-11): licencję ujednolicono do CC0 (strona „Licencje", wiki, fiszka); pogoda na Pulpicie jest teraz opt-in (bez automatycznego żądania przy ładowaniu); statyczny tekst „nic nie jest nigdzie wysyłane" na karcie „O programie" dostosowano do tego z i18n; testowe klucze Stripe zastąpiono symbolem zastępczym.

## Historia / Dziennik zmian

### 2.2.0 — 2026-10-27
- Leniwe ładowanie 71 nieangielskich pakietów językowych interfejsu (nieaktywne bloki JSON odczytywane przy pierwszym użyciu przez getter), z zachowaniem jednego pliku, offline; zawartość identyczna z 2.1.0, sprawdzona testem `tests/lazy-i18n.test.mjs` (16 kontroli). Plik 5,45 → 4,04 MB. Leniwe ładowanie samego kodu modułów pozostaje planowane.

### 2.1.0 — 2026-10-27
- Nowa wycieczka z przewodnikiem (przycisk 🧭, 6 kroków, 8 języków), opcjonalna; test `tests/tour.test.mjs` (38 kontroli, desktop i 360 px).
- README: wyszukiwanie modułów i przestrzenie robocze odnotowane jako już istniejące; zestawienie rozmiaru (wartość „~4 MB" była nieaktualna: plik ma ~5,4 MB); leniwe ładowanie modułów udokumentowane jako planowane, wraz z powodem.
- Teksty w 8 językach (fr/it/es/pt/de/hu są automatyczne, bez weryfikacji przez native speakera).

### 2.0.0 — 2026-10-26

- **Przestrzenie robocze** (przycisk 🗂 na górnym pasku): profile modułów — Wszystko, Dom, Biuro, Szkoła — oraz własne, zapisywane z bieżącej widoczności (maks. 12). Przestrzeń robocza tylko ukrywa strony paska bocznego; żadne dane nie są usuwane, a Pulpit i Ustawienia zawsze pozostają widoczne. Poprawka: ukryte moduły są teraz ponownie stosowane przy uruchomieniu.
- **Rozszerzony pasek poleceń Ctrl/Cmd+K**: przełącza przestrzenie robocze i przeszukuje (z tolerancją literówek i ignorowaniem znaków diakrytycznych) dane lokalne w ~35 kolekcjach, nie tylko notatki i dziennik. Hasła, notatki zabezpieczone i dane zdrowotne są wyłączone. Moduły na ukrytych stronach nie pojawiają się już na liście skoków.

### 1.3.10 — 2026-10-23

- Dostępność: na ekranach dotykowych (`pointer:coarse`) małe przyciski, listy wyboru, pola tekstowe i nawigacja paska bocznego mają co najmniej 44×44 px (wcześniej 23–36 px). Bez zmian na komputerze stacjonarnym.

### 1.3.9 — 2026-10-22

Bezpieczeństwo: koniec z procedurami obsługi inline, ścisłe CSP, opcjonalne hasło główne.

- **Delegowanie zdarzeń:** wszystkie 1395 procedur obsługi inline (`onclick=`, `onchange=`, `oninput=` itd., w statycznym HTML i w szablonach JS) zastąpiono atrybutami `data-act` / `data-a1…` i jednym dyspozytorem na `document`, który wywołuje funkcje z tabeli dozwolonych (455 akcji). Zachowanie jest niezmienione (sprawdzone automatycznym czytnikiem równoważności: 1190 z 1191 różnych miejsc identycznych, jedyną różnicą jest generator losowych haseł).
- **Ścisłe CSP:** `'unsafe-inline'` usunięto z `script-src` (tylko `'self' blob:` i skróty sha256 rzeczywistych skryptów inline); wyjątek usunięto z `fff.config.json`; `fixcsp`, `info` i ścisłe `check` przechodzą bez wyjątków. „Zapisz zminimalizowane" nie przepisuje już skryptów (unieważniłoby to skróty). `style-src` nadal zezwala na `'unsafe-inline'`.
- **Opcjonalne hasło główne** (Ustawienia): szyfruje pola wrażliwe (hasła, klucze 2FA, wpisy sejfu) algorytmem AES-256-GCM, PBKDF2-SHA256 600 000 iteracji, osobna sól/IV dla każdego pola; wymagane przy pierwszym dostępie do modułu, przechowywane tylko w pamięci na czas sesji (automatyczna blokada po 15 min bezczynności); zmiana, wyłączenie, migracja z zwykłego tekstu; komunikaty w 8 językach. Kopia `.fff.json` zachowuje te pola zaszyfrowane. Nie ma odzyskiwania: utraconego hasła głównego nie można zresetować inaczej niż przez usunięcie chronionych danych.
- Natywne okna `confirm`/`prompt` zastąpiono oknami na stronie (wspólny moduł `dialog`); uzupełniono tłumaczenia interfejsu (parytet i18n).
- Dodano `NOTICE.md` (komponenty stron trzecich). Naprawiono: pobieranie Brudnopisu błędnie używało `document.URL`.
- Testy: `tests/master-pw.test.mjs` (nowy), `audit-r10`, `fff-r8` i `restore-r6` zaktualizowane/przechodzą.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe i rozmiar tekstu.

- 1.3.7 — 2026-10-22: bezpieczeństwo. Dane (localStorage, kopia osadzona w pliku i każdy importowany JSON lub kopia `.fff.json`) są teraz walidowane względem schematu: identyfikatory muszą pasować do `^[A-Za-z0-9_-]{1,64}$`, sprawdzane są typy i rozmiary, niebezpieczne klucze (`__proto__` …) i teksty są naprawiane lub usuwane, z komunikatem w 8 językach. Każda wartość pochodząca z danych i umieszczona w procedurze obsługi inline lub szablonie jest escapowana (`jsa()`/`esc()`), więc wrogia kopia zapasowa nie może już uruchomić kodu ani odczytać `localStorage.omnihost_db`. Niezaszyfrowana kopia `.fff.json` zestawu nie zawiera już haseł, kluczy 2FA ani wpisów sejfu (kopia wykonana z hasłem pozostaje kompletna i zaszyfrowana); notatka w Ustawieniach to wyjaśnia. Niezrobione: CSP nadal ma `'unsafe-inline'` (pozostało około 1390 procedur obsługi inline; ich migracja do `addEventListener` to większy refaktor). Nowy test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem
- 1.3.1 — 2026-10-19: szybki przełącznik modułów (`Ctrl/Cmd+K`, przycisk 🔍) z wyszukiwaniem w notatkach i dzienniku, automatyczne dostępne nazwy dla kontrolek bez etykiety oraz haki „ostatniej kopii zapasowej" kopii `.fff.json` (wszystko opisane powyżej) są obecne w bieżącej wersji: zostały omyłkowo usunięte we wcześniejszym porządkowaniu i przywrócone, a ich teksty są teraz w 8 językach. Naprawiono: skróty skryptów dodane do CSP strony obok `'unsafe-inline'` sprawiały, że przeglądarka blokowała każdą procedurę obsługi inline (`onclick=` itd.); skróty usunięto, a CSP zachowuje `script-src 'self' 'unsafe-inline' blob:` jak wcześniej.

- 1.1.0 — 2026-10-14: rozmyte wyszukiwanie w notatkach i dzienniku w `Ctrl/Cmd+K` (FFF.search); kopia `.fff.json` przez wspólne moduły (core, label, bundle, search); nowe testy: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (pierwsza numerowana wersja; na pasku bocznym, z etykietą przetłumaczoną na 71 języków).

**Runda 7 — 11 października 2026**.
- Naprawiono: na wąskich ekranach baner darowizn zasłaniał notatkę w stopce otwartego paska bocznego (ostrzeżenie „Osobisty organizer, wyłącznie informacyjny…"); pasek boczny ma teraz miejsce na dole na baner (i traci je, jeśli baner jest ukryty).
- Zweryfikowano, nie odtworzono: opóźnienie zdarzenia `load` offline (w teście `load` występuje po ~0,9 s, sieć zablokowana).
- Bez zmian: procedury obsługi inline pozostają (powód z Rundy 6 nadal obowiązuje).

**Runda 6 — 11 października 2026**.
- Nowe: szybki przełącznik modułów — `Ctrl/Cmd+K` lub przycisk 🔍 na górnym pasku; przeszukuje 141 modułów według nazwy lub grupy, nawigacja ↑↓, Enter otwiera. Klawisz `Esc` zamyka teraz każde okno dialogowe.
- Szyfruj / Odszyfruj: widoczny stan (z `aria-live`) pod polem wyniku dla powodzenia/niepowodzenia, nie tylko toast.
- Górny pasek zawija się na dwa wiersze na wąskich ekranach (nie ucina już przycisków); treść ma miejsce na dole na przycisk darowizny.
- Bez zmian: procedury obsługi inline (~1400) pozostają — plik jest zapisywany jako „quine" przez `outerHTML`, a „minify" przepisuje skrypt, więc CSP oparte na skrótach unieważniłoby zapisane pliki.

**Runda 5 — 11 października 2026**.
- Odszyfrowanie z błędnym hasłem opróżnia teraz pole wyniku (stary tekst już nie pozostaje).
- Komunikat o darowiźnie nie zasłania już przycisku edycji pulpitu (przycisk przesunięto wyżej; treść ma miejsce na dole); komunikat jest punktem orientacyjnym `complementary`.
- Dostępność: nazwa selektora języka, poprawna kolejność nagłówków w kalendarzu; axe-core = 0 naruszeń przy 1280 i 360 px.
- Bez zmian: 1377 procedur obsługi inline (`onclick=` itd.) pozostaje; jakości tłumaczeń na 71 języków nie można zweryfikować.

## Autor

Alexio — Alexandru-Ionuț Chiuță. Kontakt: alexio@trom.tf

## Podsumowanie

OmniHost to jednoplikowy osobisty pakiet produktywności typu „quine" (notatki, planer, finanse, nauka, narzędzia, bezpieczeństwo i inne; 30 motywów; interfejs w 71 językach). Dane znajdują się wewnątrz pliku HTML i w localStorage (`omnihost_db`); „Zapisz" pobiera kopię z wbudowanymi danymi. Użycie sieci ogranicza się do Open-Meteo (pogoda na pulpicie, opt-in), dictionaryapi.dev (słownik) i MyMemory (tłumaczenie). Licencja MIT.

### 1.3.5 — 2026-10-22
- Dostępność i urządzenia mobilne: jeden H1 na stronie (nagłówki Markdown stają się H2), teksty o rozmiarze co najmniej 12 px i cele dotykowe co najmniej 24 px.

### 1.3.4 — 2026-10-22
- Pozostałe angielskie etykiety i teksty w innych językach zostały przetłumaczone (opisy modułów, lista kontrolna bezpieczeństwa, odniesienie HTTP, nazwy miesięcy w kalendarzu, kategorie i statusy, ćwiczenia i posiłki, tekst profilu), a dostępne nazwy selektorów języka Tłumacza i Słownika podążają teraz za językiem interfejsu. Nazwy własne, cytaty, kod i identyfikatory pozostają bez zmian.

### 1.3.3 — 2026-10-22
- Dokumentacja modułów (przewodniki i przeglądy) jest teraz przetłumaczona na wszystkie 8 języków, a treści powitalne (zadania, dziennik, kontakty, cele, przepisy, fiszki i inne dane demonstracyjne) podążają za językiem interfejsu, także gdy zmienisz go później. Edytowane pozycje pozostają nietknięte; przetłumaczono też kilka etykiet modułów (cytaty zachowują język oryginału i atrybucję).

### 1.3.2 — 2026-10-22
- Zastrzeżenie na pasku bocznym jest teraz wyświetlane w jednym języku, a powitalne zadania, demonstracyjny kanał aktywności oraz kilka podpowiedzi i etykiet są przetłumaczone na języki interfejsu (teksty cytatów i pozostałe dane demonstracyjne pozostają w oryginale).
