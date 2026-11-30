# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.3 · **Soñki yañartma:** 2026 senesi 22 noyabr

**Telefon:** mustaqil · **Oflayn:** hava, lugat ve tercime içün internet kerek (faqat talap üzerine)

Bir tek HTML dosyasında ("quine") şahsiy mahsuldarlıq paketi: notlar, planlayıcı, maliye, öğrenüv, aletler ve çoq modül; YunoHost'tan ilham alınğan.

**Canlı:** https://chiuta.github.io/OmniHost/

![Ekran körüntüsi](screenshot.en.png)

## Bu nedir

OmniHost — server ve hesapsız, tam bir şahsiy ilâve olaraq çalışqan `index.html` dosyasıdır (~4,0 MB). Malümat dosya içindeki bir JSON nesnesinde (`omnihost-store`) saqlanır; "Saqla" düymesi ilâvenin barça malümat ile birlikte bir nusqasını indirir. Arayüz "141 Modul" köstere, sayfadaki tasvir ise onı "Single-File Sovereignty" dep adlandırır. Kelişken arayüz tili inglizcedir.

## İmkânlar

Yan panellerde modüller toplanğandır (ilâvede köstergen unsur sayısı ile):

- **Umumiy baqış:** Dashboard (selâmlama, saat, hava, sözlem, tez statistika, taqvim, vazifeler / Kanban, keri sayım, faaliyet, "About OmniHost" olğan kart), Life Stats, Stats, Export.
- **Yaratmaq:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Tertipke qoymaq:** Planner (taqvim, afta, sene, rutinler, taamlar, temizlik, sprint), Finance, People, Collections.
- **Mahsuldarlıq**, **Saylıq**, **Öğrenüv** (flashcards dail).
- **Aletler:** Dev Toolkit, Creative Studio, Utilities (lugat ve tercime, QR yaratıcı ve oqucı dail), Documents.
- **Emniyet:** Security (açarlar dail). **Meta:** Activity, Settings.
- Zaman çizgileri (Kâinat, Galaktika, Küneş sistemi, geologik, tarihiy ve ilâh.) ve Notes içinde modül qılavuzlı bir yerleşik viki.
- 30 körünüş teması ve "Custom Studio"; panel tahrir rejimi (sürüklep yañıdan tizüv, ölçüsini deñiştirüv).
- Rumın tili dail, 71 tilde arayüz.
- Tez modül deñiştirici (`Ctrl/Cmd+K`).
- JSON eksport / import, "Clean Quine"ge sıfırlama, menba körünüşi ve "Licenses" sayfası (jsQR ve qrcodejs dail, komponentlerniñ minnetdarlıqları).
- **Yol kösterici ekskursiya (2.1.0):** üst panelde 🧭 düymesi 6 adımlı bir ekskursiyanı başlatır (8 til; qalğanlarında inglizce): toplanğan yan panel, çalışma alanları, `Ctrl/Cmd+K`, tema ve til, Saqla (malümatıñız neredeki) ve mahremiyet. İhtiyariy, faqat bar olğan idare unsurlarını işaretleyip köstere, hiç bir şey saqlamay ve hiç bir şey yibermey; Esc yaki "Close tour" onı tamamlay; telefon enindeki ekranlarda çalışa (diyalog alt sayfağa evrilir). 141 modül yañı kelgenni qorqutuvı mümkün degen endişege cevap bere: Dashboard ve Notes ile başlañız, qalğanını çalışma alanı ile gizleñiz.
- **Modül qıdıruvı — evelden bar, deñişmegen:** `Ctrl/Cmd+K` (yaki 🔍) 141 modülni ad ve topar boyunca qıdıra (1.3.1'den berli) ve 2.0.0'dan berli yerli malümatıñıznı da qıdıra; *çalışma alanları* (2.0.0) qullanmağan sayfalarnı gizley.
- **Ölçü aqqında (2.1.0'da ~5,4 MB, 2.2.0'dan berli ~4,0 MB), 2.0.0'da satır aralıqları ile ölçülgen (taqribiy):** taqriben 3,8 MB — skript (arayüz tercimeleri dail), 0,7 MB — tercime etilgen viki başlanğıç mundericesi, 0,3 MB — içine yerleştirilgen şriftler, 0,3 MB — sayfalarnıñ HTML'si, 0,1 MB — malümatıñız ve 0,1 MB — umumiy takım; `vendor/jsQR.js` (0,26 MB) ayrıdır.
- **Arayüz til paketlerini keç yüklev (2.2.0):** ~3,5 MB skriptniñ taqriben 2,3 MB'ı (%65) 72 tilniñ arayüz tercimeleri edi ve her başlanğıçta barçası tahlil etilip icra etile edi. Endi faqat inglizce (yedek) kod, qalğan 71 til aynı dosyada faal olmağan JSON bloklarıdır (`<script type="application/json" id="oh-lp-xx">`) ve `I18N.xx` ilk oqulğanda (meselâ tilni deñiştirgeniñizde) bir hasiyet alıcısı (getter) vastasınen yüklenip tahlil etile; bunıñ içün başqa kod deñişmedi. Yine de **bir dosya, oflayn, şebekesiz, `eval` yoq, qoşma açma qatlamı yoq**; "Saqla" blokları saqlanğan nusqada qaldıra. `tests/lazy-i18n.test.mjs` ile tekşerilgen: 72 tilniñ barçası 2.1.0 ile aynıdır (aynı açarlar, qıymetler ve açar tertibi; 2.1.0 dosyasında esaplanğan barmaq izleri ile tekşerilgen), "Saqla" ile saqlanğan nusqada da. Ölçülgen (pek yüklengen paylaşılğan qabda başsız Chromium, onıñ içün faqat işaret olaraq; öz kompüteriñizde tekrarlañız): dosya 5,45 → 4,04 MB; yüklengende JS yığını 8,4 → 4,8 MB; aynı gürültülü şartlarda medianalıq DOMContentLoaded taqriben 9–9,5 san → 4–6,5 san (skript vaqtı ~1,4–1,8 san → ~1,2 san).
- **Planlanğan (yapılmağan): modül kodunıñ özünü keç yüklev.** ~140 modülniñ kodu (taqriben 0,7 MB funktsiya), arayüz qoşmalarınıñ lugatı (`UIX_DICT`, ~0,2 MB) ve tercime etilgen viki başlanğıç mundericesi (0,7 MB JSON) endi de başlanğıçta tahlil etile. Modül kodunı bir tek dosyalı "quine"de bölmek keçiktirilgen bloklar içün yükleyici ve modüller arasındaki bağlılıqlarnıñ (umumiy halet, satır içi işleyici aq tizimi `OH_ACT`) dikqatlı denetlevini talap etken olur edi; bu devirde emniyetli yapmaq mümkün olmadı. Çalışma alanları endi de seniñ körgenlerinı azalta, brauzer tahlil etkenlerini degil.

## Yañı imkânlar (1.1.0)

- `Ctrl/Cmd+K` deñiştiricisinde **notlarda ve gündelikte qıdıruv**: modül tizimi altında "In notes and journal" bölüği peyda ola (BM25, yañlışlıqqa tözümlilik, diakritikalar közge alınmay); basuv yaki Enter notnı yaki gündelik yazısını aça.
- `.fff.json` yedegi (umumiy "fff-kit" modülü, yerli, şebekesiz): alt satırdaki versiyağa basqanda çıqqan diyalogtan açıla (eksport, parol ile şifrelengen eksport, tasdıq ile import, ilâve malümatını silüv). Yedek ilâve malümat bazasını (`omnihost_db`) qapsay; importta, import etilgen nusqa dosyadaki malümattan üstün tuta. Eksport "soñki yedek"ni işaretley.
- Deñiştirici diyalogı endi diyalog rolüne (erişilebilirlik) saip. Bar olğan satır içi işleyiciler deñiştirilmedi.
- Deñiştirici ve not/gündelik qıdıruvınıñ metinleri (ve avtomatik yaratılğan erişilebilir adlarnıñ soñekleri) 8 tilde mevcut (ro, en, fr, it, es, pt, de, hu; til ilâve sazlamalarından alına); arayüzniñ başqa tillerinde inglizce körüne. fr/it/es/pt/de/hu tercimeleri avtomatikdir ve **ana tilli bir şahıs tarafından tekşerilmegendir.**
- `fff.config.json` ilâveni "özünü deñiştirgen" dep işaretley ("Saqla" düymesi malümat içine yerleştirilgen nusqanı indire); takımnıñ diyalogı saqlanğan nusqanıñ haşınıñ (hash) farqlı olğanını añdıra.

## Qullanıcı qılavuzı

1. `index.html` dosyasını açıñız. Dashboard'da "Tasks" tizimindeki keşif vazifelerini bitiriñiz.
2. Modüller arasında yan panelden keçiñiz (dar ekranlarda ☰).
3. Tilni üst paneldeki til saylavcısından yaki Settings'ten deñiştiriñiz.
4. Temanı "Theme" düymesinden (30 tema) yaki "Custom Studio"dan saylañız.
5. Modüllerge mundericeni qoşuñız ("+ Add" düymesi; notlar Markdown qabul eter).
6. **Malümatıñıznı saqlamaq içün:** "💾 Save"ge (yaki Settings → Save) basıñız; barça malümat ile yañı HTML dosyası indirile. Bundan soñ şu dosyanı qullanıñız.
7. Yedek: Settings → "Export JSON"; Settings'teki JSON import ile keri yüklenir.
8. İlâveni sıfırlap tilni saylamaq içün: Settings → "Clean Quine".
9. Panel kartlarını "✏️ Edit Mode"da yañıdan tizmek mümkün (soñra "Done").

## Mahremiyet ve şebeke

- **Saqlav:** esas malümat nesnesi HTML dosyasındadır; bundan ğayrı, `localStorage` `omnihost_db` açarını qullana ("Save"den soñ avtomatik yañıdan quruła, `.fff.json` nusqası onı qapsap olsun dep). Şifrelenip eksport etmeseñiz, `.fff.json` nusqası ilâveniñ parollarını ve sırlarını açıq metin olaraq özünde tuta: parol ile şifrelengen eksportnı qullanıñız.
- **Şebeke:** kodda CSP siyaseti (`connect-src`) ile dört hostqa çegaralanğan bir qaç üçünci taraf çağırışı bar; barçası faqat siziñ bir areketiñizden soñ çıqa:
  - `geocoding-api.open-meteo.com` ve `api.open-meteo.com` — Dashboard'daki hava kartı **kelişken olaraq QAPALIDIR**; "Show local weather"ge basqanda (ihtiyariy, dosyadaki sazlamalarda hatırlanıla; "Turn weather off" ile qapatılabile), brauzerniñ saat quşağından çıqarılğan şeer geokodlama içün, soñra koordinatlar tahmin içün yiberile; neticeler 30 daqqa keşte saqlana. Basmasañız, yüklengende hiç bir talap çıqmay;
  - `api.dictionaryapi.dev` — faqat lugat qıdıruvını qullanğanda (qıdırılğan söz; mümkün, aynı hosttan telâffuz sesi);
  - `api.mymemory.translated.net` — faqat Utilities'teki tercimeni qullanğanda (tercime etilecek metin).
- **Parollar ve sırlar:** Security/Passwords/TOTP modülleri malümatnı dosyadaki JSON nesnesinde ve `localStorage`'de (`omnihost_db`) açıq metin olaraq saqlay; "Encrypt" modülü ayrıdır. Brauzerdeki qorçalav faqat körünüş içündir (añdırma Passwords sayfasında da körüne). Nümüne yazılar umumiy sınav kimlik malümatlarıdır (belgelerdeki Stripe açarları bir yer tutqıçqa deñiştirildi). Paylaşılğan kompüterde ehemiyetli parollarnı bu yerde saqlamañız ve saqlanğan dosyanı yaymañız.
- Başqa saytlarğa bağlantılar (meselâ, github.com, trade-free.org, apps.yunohost.org) faqat basqanda açıla.
- Analitika, hesap yaki öz serveri yoq.

## Tenbi

Faqat malümat içün şahsiy tertiplev aleti. "Health" ve "Finance" toparlarındaki modüller (alâmet gündeligi, allergiyalar, qoşmalar, maliye hesaplağıçları, vergi baalayıcı ve ilâh.) tıbbiy yaki maliye tavsiyesi bermey ve mutahassısnıñ yerini almay. Vikidegi sözlemler ve nümüne metinler körsetüv mundericesidir ve müellifligi tekşerilmegendir.

## Yerli / oflayn çalıştırmaq

`index.html` dosyasını (ve QR oqucı içün `jsQR.js` olğan `vendor/` bukçasını) indiriñiz ve brauzerde açıñız. Deyerli barça modül internetsiz çalışa; hava, lugat ve tercime bağlantı talap eter.

## Lisenziya

MIT — LICENSE dosyasına baqıñız. İlâvedeki "Licenses" sayfası, dosya serlevhası ve viki metinleri aynısını aytalar (MIT). Üçünci taraf komponentler (meselâ, jsQR, qrcodejs) öz lisenziyaları altında qala ve "Licenses" sayfasında körsetile. NOTICE: içine yerleştirilgen üçünci taraf komponentlerniñ tam tizimi (jsQR 1.4.0 Apache-2.0; SIL OFL 1.1 altındaki JetBrains Mono, DM Sans, Playfair Display şriftleri; Trade-Free logosı; onlayn hizmetler) versiyaları ve müellif aqları ile [NOTICE.md](NOTICE.md) dosyasındadır.

## Denetlev

2026-10-10: brauzerde tekşerildi (0 JS hatası; o tarihte Open-Meteo'ğa avtomatik talap bar edi, endi çıqarıldı). Zararlı JSON import ile tetiklenebilgen saqlanğan XSS (vazifelerniñ `priority` ve lentanıñ `module` sahaları) ve erişilebilirlik (idare unsurlarınıñ adları, qontrast, Markdown tizimleri) tüzetildi. 2. devir (2026-10-11): lisenziya CC0'ğa birleştirildi ("Licenses" sayfası, viki, flashcard); Dashboard'daki hava endi ihtiyariydir (yüklengende avtomatik talap yoq); About kartındaki "nothing is sent anywhere" statik metni i18n'deki ile deñkeştirildi; Stripe sınav açarları yer tutqıçqa deñiştirildi.

## Tarih / Deñişiklikler jurnalı

### 2.2.0 — 2026-10-27
- İnglizce olmağan 71 arayüz til paketini keç yüklev (ilk qullanuvda getter vastasınen oqulğan faal olmağan JSON blokları), bir dosya, oflayn saqlanıp; munderice 2.1.0 ile aynıdır, `tests/lazy-i18n.test.mjs` ile tekşerildi (16 tekşerüv). Dosya 5,45 → 4,04 MB. Modül kodunıñ özünü keç yüklev planlı qala.

### 2.1.0 — 2026-10-27
- Yañı yol kösterici ekskursiya (🧭 düymesi, 6 adım, 8 til), ihtiyariy; `tests/tour.test.mjs` sınavı (38 tekşerüv, masaüstü ve 360 px).
- README: modül qıdıruvı ve çalışma alanları evelden bar dep işaretlendi; ölçü bölüştirüvi ("~4 MB" rakamı eskirgen edi: dosya ~5,4 MB'dır); modüllerni keç yüklev sebebi ile birlikte planlı olaraq tasvirlendi.
- 8 tilde metinler (fr/it/es/pt/de/hu avtomatikdir, ana tilli şahıs tarafından tekşerilmegen).

### 2.0.0 — 2026-10-26

- **Çalışma alanları** (üst panelde 🗂 düymesi): modül profilleri — All, Home, Office, School — ve cari körünüvden saqlanğan öz profilleriñiz (azamiy 12). Çalışma alanı faqat yan panel sayfalarını gizley; hiç bir malümat silinmey, Dashboard ve Settings daima körüne. Tüzetme: gizlengen modüller endi başlanğıçta yañıdan tatbiq etile.
- **Kenişletilgen Ctrl/Cmd+K komanda paneli**: çalışma alanlarını deñiştire ve faqat notlarda ve gündelikte degil, ~35 cıyındıdaki yerli malümatta qıdıra (yañlışlıqqa tözümli, diakritikalarğa duyğusız). Parollar, emniyetli notlar ve saylıq malümatı çıqarılğan. Gizlengen sayfalardaki modüller endi keçiş tizimine çıqmay.

### 1.3.10 — 2026-10-23

- Erişilebilirlik: sensor ekranlarda (`pointer:coarse`) küçük düymeler, saylavlar, metin sahaları ve yan panel navigatsiyası eñ az 44×44 px (evelden 23–36 px edi). Masaüstünde deñişiklik yoq.

### 1.3.9 — 2026-10-22

Emniyet: satır içi işleyiciler yoq, qatı CSP, ihtiyariy esas parol.

- **Vaqıa deleğatsiyası (event delegation):** statik HTML'deki ve JS şablonlarındaki barça 1.395 satır içi işleyici (`onclick=`, `onchange=`, `oninput=` ve ilâh.) `data-act` / `data-a1…` atributları ve `document` üstündeki, aq tizim cedveli (455 areket) funktsiyalarını çağıran bir tek dağıtıcı ile deñiştirildi. Davranış deñişmedi (avtomatik deñlik oqucı ile tekşerildi: 1.191 farqlı yerniñ 1.190'ı aynı, tek farq tesadüfiy parol yaratıcısıdır).
- **Qatı CSP:** `script-src` içinden `'unsafe-inline'` çıqarıldı (faqat `'self' blob:` ve hakiyqiy satır içi skriptlerniñ sha256 haşleri); istisna `fff.config.json` içinden çıqarıldı; `fixcsp`, `info` ve qatı `check` istisnasız keçe. "Save Minified" endi skriptlerni yañıdan yazmay (haşlerni keçersiz eter edi). `style-src` endi de `'unsafe-inline'`ğa izin bere.
- **İhtiyariy esas parol** (Settings): nazik sahalarnı (parollar, 2FA açarları, qasa yazıları) AES-256-GCM, PBKDF2-SHA256 600.000 tekrarlama ve her saha içün ayrı tuz/IV ile şifrley; modülge ilk kirgende soralır, sessiya devamında faqat hafızada tutula (15 daqqa boş tursa avtomatik qılıtlama); deñiştirüv, ayrıştırmaq, açıq metinden köçüv; mesajlar 8 tilde. `.fff.json` nusqası bu sahalarnı şifreli saqlay. Keri qaytaruv yoq: yoqalğan esas parolnı qorçalanğan malümatnı silmekten ğayrı sıfırlamaq mümkün degil.
- Yerli `confirm`/`prompt` diyalogları sayfa içi diyaloglar ile deñiştirildi (umumiy `dialog` modülü); arayüz tercimeleri tamamlandı (i18n paritet).
- `NOTICE.md` qoşuldı (üçünci taraf komponentler). Tüzetildi: Scratchpad indirmesi yañlışlıqla `document.URL` qullana edi.
- Sınavlar: `tests/master-pw.test.mjs` (yañı), `audit-r10`, `fff-r8` ve `restore-r6` yañartıldı/keçe.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: tutunuv maqsatları ve eñ küçük metin ölçüsi; tutunuv maqsatları ve metin ölçüsi tüzetildi.

- 1.3.7 — 2026-10-22: emniyet. Malümat (localStorage, dosyağa yerleştirilgen nusqa ve her import etilgen JSON yaki `.fff.json` yedegi) endi şema boyunca tekşerile: kimlikler `^[A-Za-z0-9_-]{1,64}$`ğa uyğun olmalı, türler ve ölçüler tekşerile, emniyetsiz açarlar (`__proto__` …) ve metinler tüzetile yaki çıqarıla, 8 tilde mesaj ile. Malümattan kelip satır içi işleyiciğe yaki şablonğa qoyulğan her qıymet qaçırıla (`jsa()`/`esc()`), şunıñ içün duşmanlıq yedek endi kod icra ete yaki `localStorage.omnihost_db`'nı oqıy bilmey. Takımnıñ şifrelenmegen `.fff.json` nusqası endi parollarnı, 2FA açarlarını yaki qasa yazılarını özünde tutmay (parol ile yapılğan nusqa tam ve şifreli qala); Settings'teki añdırma bunı añlata. Yapılmağan: CSP endi de `'unsafe-inline'`ni özünde tuta (taqriben 1.390 satır içi işleyici qaldı; olarnıñ `addEventListener`ge köçürülüvi büyükçe refaktoringdir). Yañı sınav: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 tekrarlama, clickjacking'ge qarşı qorçalav
- 1.3.1 — 2026-10-19: tez modül deñiştirici (`Ctrl/Cmd+K`, 🔍 düymesi) not ve gündelikte qıdıruv ile, etiketsiz idare unsurları içün avtomatik erişilebilir adlar ve `.fff.json` nusqasınıñ "soñki yedek" qarmaqları (barçası yuqarıda tasvirlengen) cari versiyada bar: evelki bir temizlikte yañlışlıqla çıqarılğan edi ve metinleri endi 8 tilde olaraq keri qaytarıldı. Tüzetildi: sayfa CSP'sine `'unsafe-inline'` yanına qoşulğan skript haşleri brauzerniñ her satır içi işleyicini (`onclick=` ve ilâh.) bloklamasına sebep ola edi; haşler çıqarıldı ve CSP evelki kibi `script-src 'self' 'unsafe-inline' blob:` olaraq qala.

- 1.1.0 — 2026-10-14: `Ctrl/Cmd+K`'de not ve gündelikte bulanıq qıdıruv (FFF.search); umumiy modüller (core, label, bundle, search) vastasınen `.fff.json` nusqası; yañı sınavlar: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilâvede köstere (ilk numeralı versiya; yan panelde, 71 tilge tercime etilgen etiket ile).

**7. devir — 2026 senesi 11 oktyabr**.
- Tüzetildi: dar ekranlarda, ianeler serlevhası açılğan yan panelde alt satır añdırmasını yaba ("Personal organizer, informational only…" tenbisi); yan panelniñ endi serlevha içün altta yeri bar (serlevha gizlense, o da yoq ola).
- Tekşerildi, tekrar etilmedi: oflayn `load` vaqıasınıñ keçiküvi (sınavda `load` ~0,9 san'de çıqa, şebeke bloklanğan).
- Deñişmegen: satır içi işleyiciler qala (6. devirdeki sebep qüvetinde).

**6. devir — 2026 senesi 11 oktyabr**.
- Yañı: tez modül deñiştirici — `Ctrl/Cmd+K` yaki üst paneldeki 🔍 düymesi; 141 modül arasında ad yaki topar boyunca qıdıra, ↑↓ ile keçile, Enter aça. `Esc` tuşı endi her diyalognı qapata.
- Encrypt / Decrypt: çıqış sahası altında faqat toast degil, muvaffaqiyet/muvaffaqiyetsizlik içün körünür halet (`aria-live` ile).
- Üst panel dar ekranlarda eki satırğa bölüne (endi düymelerni kesmey); munderice altında ianeler düymesi içün yer bar.
- Deñişmegen: satır içi işleyiciler (~1400) qala — dosya `outerHTML` vastasınen "quine" olaraq saqlana ve "minify" skriptni yañıdan yaza, şunıñ içün haş esaslı CSP saqlanğan dosyalarnı keçersiz eter edi.

**5. devir — 2026 senesi 11 oktyabr**.
- Yañlış parol ile şifrelevni açuv endi çıqış sahasını boşata (eski metin qalmay).
- İane mesajı endi panel tahrir düymesini yabmay (düyme yuqarığa köçürildi; munderice altında yer bar); mesaj `complementary` işaret yeridir.
- Erişilebilirlik: til saylavcısı içün bir ad, taqvimde doğru serlevha tertibi; axe-core = 1280 ve 360 px'te 0 muhalefet.
- Deñişmegen: 1377 satır içi işleyici (`onclick=` ve ilâh.) qala; 71 tilge tercimelerniñ sıfatı tekşerilmey.

## Müellif

Alexio — Alexandru-Ionuț Chiuță. Alâqa: alexio@trom.tf

## Hulâsa

OmniHost — bir tek dosyalı "quine" şahsiy mahsuldarlıq paketi (notlar, planlayıcı, maliye, öğrenüv, aletler, emniyet ve daa çoğu; 30 tema; 71 tilde arayüz). Malümat HTML dosyası içinde ve localStorage'de (`omnihost_db`) yaşay; "Save" malümat yerleştirilgen nusqanı indire. Şebeke qullanuvı Open-Meteo (panel havası, ihtiyariy), dictionaryapi.dev (lugat) ve MyMemory (tercime) ile çegaralanğan. MIT lisenziyası.

### 1.3.5 — 2026-10-22
- Erişilebilirlik ve mobil: sayfada bir tek H1 (Markdown serlevhaları H2 ola), eñ az 12 px metinler ve eñ az 24 px tutunuv maqsatları.

### 1.3.4 — 2026-10-22
- Başqa tillerdeki qalğan inglizce etiketler ve metinler tercime etildi (modül tasvirleri, emniyet qontrol tizimi, HTTP maruzası, taqvim ay adları, kategoriyalar ve haletler, meşqler ve taamlar, profil metni) ve Translator ile Dictionary til saylavcılarınıñ erişilebilir adları endi arayüz tilini taqip ete. Hususiy adlar, sözlemler, kod ve tanıştırıcılar yazılğanı kibi qala.

### 1.3.3 — 2026-10-22
- Modül belgeleri (qılavuzlar ve baqışlar) endi barça 8 tilge tercime etildi ve qarşılav mundericesi (vazifeler, gündelik, alâqalar, maqsatlar, reçeteler, flashcards ve diger demo malümat) arayüz tilini taqip ete, soñra deñiştirgeniñizde de. Tahrir etilgen unsurlarğa deñilmey; bir qaç modül etiketi de tercime etildi (sözlemler asıl tilini ve müellifligini saqlay).

### 1.3.2 — 2026-10-22
- Yan panel tenbisi endi bir tilde köstere ve qarşılav vazifeleri, demo faaliyet lentası ve bir qaç ipucu ile etiket arayüz tillerine tercime etildi (sözlem metinleri ve diger demo malümat yazılğanı kibi qala).

