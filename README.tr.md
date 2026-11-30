# OmniHost

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.3 · **Son güncelleme:** 22 Kasım 2026

**Durum:** kararlı · **Çevrimdışı:** hava durumu, sözlük ve çeviri için internet gerekir (yalnızca istek üzerine)

Tek bir HTML dosyasında ("quine") kişisel bir üretkenlik paketi: notlar, planlayıcı, finans, öğrenme, araçlar ve birçok modül; YunoHost'tan esinlenilmiştir.

**Canlı:** https://chiuta.github.io/OmniHost/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

OmniHost, sunucu ve hesap gerektirmeden eksiksiz bir kişisel uygulama olarak çalışan bir `index.html` dosyasıdır (~4,0 MB). Veriler, dosyanın içindeki bir JSON nesnesinde (`omnihost-store`) tutulur; "Kaydet" düğmesi, tüm veriler gömülü olarak uygulamanın bir kopyasını indirir. Arayüz "141 Modül" gösterir ve sayfadaki açıklama bunu "Single-File Sovereignty" olarak adlandırır. Varsayılan arayüz dili İngilizcedir.

## Özellikler

Kenar çubukları modülleri gruplar (öğe sayısı uygulamada gösterildiği gibidir):

- **Genel bakış:** Dashboard (selamlama, saat, hava durumu, alıntı, hızlı istatistikler, takvim, görevler / Kanban, geri sayım, etkinlik, "About OmniHost" içeren bir kart), Life Stats, Stats, Export.
- **Oluştur:** Writing Studio (Notes, Journal, Scratch, Blog, Meetings, Letters, Changelog, Knowledge, Citations, Editor, Prompts, Pipeline, Quotes).
- **Düzenle:** Planner (takvim, hafta, yıl, rutinler, yemekler, temizlik, sprint), Finance, People, Collections.
- **Üretkenlik**, **Sağlık**, **Öğrenme** (bilgi kartları dahil).
- **Araçlar:** Dev Toolkit, Creative Studio, Utilities (sözlük ve çeviri, QR oluşturucu ve tarayıcı dahil), Documents.
- **Güvenlik:** Security (anahtarlar dahil). **Meta:** Activity, Settings.
- Zaman çizelgeleri (Evren, Galaksi, Güneş Sistemi, jeolojik, tarihî vb.) ve Notes içinde modül kılavuzlarını içeren yerleşik bir wiki.
- 30 görsel tema ve bir "Custom Studio"; bir pano düzenleme modu (sürükleyerek yeniden sıralama, yeniden boyutlandırma).
- Romence dahil 71 dilde arayüz.
- Hızlı modül değiştirici (`Ctrl/Cmd+K`).
- JSON dışa / içe aktarma, "Clean Quine" durumuna sıfırlama, kaynak görünümü ve bir "Licenses" sayfası (jsQR ve qrcodejs dahil bileşenlerin atıfları).
- **Rehberli tur (2.1.0):** üst çubuktaki 🧭 düğmesi 6 adımlık bir tur başlatır (8 dil; diğerlerinde İngilizce): gruplanmış kenar çubuğu, çalışma alanları, `Ctrl/Cmd+K`, tema ve dil, Kaydet (verilerinizin bulunduğu yer) ve gizlilik. İsteğe bağlıdır, yalnızca mevcut denetimleri vurgular, hiçbir şey kaydetmez ve hiçbir şey göndermez; Esc veya "Close tour" turu sonlandırır; telefon genişliğindeki ekranlarda çalışır (iletişim kutusu alt sayfaya dönüşür). 141 modülün yeni gelen birini yıldırabileceği kaygısına yanıt verir: Dashboard ve Notes ile başlayın, geri kalanını bir çalışma alanıyla gizleyin.
- **Modül araması - zaten mevcut, değişmedi:** `Ctrl/Cmd+K` (veya 🔍) 141 modülü ada ve gruba göre arar (1.3.1'den beri) ve 2.0.0'dan beri yerel verilerinizi de arar; *çalışma alanları* (2.0.0) kullanmadığınız sayfaları gizler.
- **Boyut hakkında (2.1.0'da ~5,4 MB, 2.2.0'dan beri ~4,0 MB), 2.0.0 üzerinde satır aralıklarıyla ölçülmüştür (yaklaşık):** yaklaşık 3,8 MB betiktir (arayüz çevirileri dahil), 0,7 MB çevrilmiş wiki başlangıç içeriği, 0,3 MB gömülü yazı tipleri, 0,3 MB sayfaların HTML'si, 0,1 MB verileriniz ve 0,1 MB ortak kit; `vendor/jsQR.js` (0,26 MB) ayrıdır.
- **Arayüz dil paketlerinin tembel yüklenmesi (2.2.0):** ~3,5 MB betiğin yaklaşık 2,3 MB'ı (%65) 72 dilin arayüz çevirileriydi ve her başlangıçta hepsi ayrıştırılıp çalıştırılıyordu. Artık yalnızca İngilizce (yedek dil) koddur; diğer 71 dil aynı dosyada etkin olmayan JSON bloklarıdır (`<script type="application/json" id="oh-lp-xx">`) ve `I18N.xx` ilk okunduğunda (örneğin dili değiştirdiğinizde) bir özellik alıcısı (getter) aracılığıyla yüklenip ayrıştırılır; böylece başka hiçbir kod değişmedi. Hâlâ **tek dosya, çevrimdışı, ağsız, `eval` yok, ek sıkıştırma açma katmanı yok**; "Kaydet" blokları kaydedilen kopyada tutar. `tests/lazy-i18n.test.mjs` ile doğrulandı: 72 dilin tümü 2.1.0 ile aynıdır (aynı anahtarlar, değerler ve anahtar sırası; 2.1.0 dosyası üzerinde hesaplanan parmak izleriyle denetlendi), "Kaydet" ile kaydedilmiş bir kopyada da. Ölçüm (çok yüklü paylaşımlı bir kapsayıcıda başsız Chromium, bu nedenle yalnızca gösterge niteliğinde; kendi makinenizde tekrarlayın): dosya 5,45 → 4,04 MB; yüklemede JS yığını 8,4 → 4,8 MB; aynı gürültülü koşullarda ortanca DOMContentLoaded yaklaşık 9-9,5 sn → 4-6,5 sn (betik süresi ~1,4-1,8 sn → ~1,2 sn).
- **Planlanan (uygulanmadı): modül kodunun kendisinin tembel yüklenmesi.** ~140 modülün kodu (yaklaşık 0,7 MB işlev), arayüz ekstralarının sözlüğü (`UIX_DICT`, ~0,2 MB) ve çevrilmiş wiki başlangıç içeriği (0,7 MB JSON) hâlâ başlangıçta ayrıştırılır. Modül kodunu tek dosyalı bir "quine" içinde bölmek, ertelenmiş bloklar için bir yükleyici ve modüller arasındaki bağımlılıkların (genel durum, satır içi işleyici beyaz listesi `OH_ACT`) dikkatli bir denetimini gerektirirdi; bu tur içinde güvenli biçimde yapılamadı. Çalışma alanları hâlâ gördüklerinizi azaltır, tarayıcının ayrıştırdıklarını değil.

## Yeni özellikler (1.1.0)

- `Ctrl/Cmd+K` değiştiricisinde **notlarda ve günlükte arama**: modül listesinin altında "In notes and journal" bölümü görünür (BM25, yazım hatası toleransı, aksanlar yok sayılır); tıklama veya Enter notu ya da günlük girdisini açar.
- `.fff.json` yedeği (ortak "fff-kit" modülü, yerel, ağsız): altbilgideki sürüme tıkladığınızda görünen iletişim kutusundan açılır (dışa aktarma, parolayla şifrelenmiş dışa aktarma, onaylı içe aktarma, uygulama verilerinin silinmesi). Yedek, uygulama veritabanını (`omnihost_db`) kapsar; içe aktarmada, içe aktarılan kopya dosyadaki verilere göre önceliklidir. Bir dışa aktarma "son yedek"i işaretler.
- Değiştirici iletişim kutusu artık iletişim kutusu (dialog) rolüne sahiptir (erişilebilirlik). Mevcut satır içi işleyiciler değiştirilmedi.
- Değiştiricinin ve not/günlük aramasının metinleri (ve otomatik üretilen erişilebilir adların sonekleri) 8 dilde mevcuttur (ro, en, fr, it, es, pt, de, hu; dil uygulama ayarlarından alınır); arayüzün diğer dillerinde İngilizce görünürler. fr/it/es/pt/de/hu çevirileri otomatiktir ve **anadili konuşan biri tarafından doğrulanmamıştır.**
- `fff.config.json` uygulamayı "kendini değiştiren" olarak işaretler (Kaydet düğmesi verilerin gömülü olduğu bir kopya indirir); kitin iletişim kutusu, kaydedilen kopyanın karmasının (hash) farklı olduğu konusunda uyarır.

## Kullanım kılavuzu

1. `index.html` dosyasını açın. Dashboard'da "Tasks" listesindeki keşif görevlerini gözden geçirin.
2. Modüller arasında kenar çubuğundan gezinin (dar ekranlarda ☰).
3. Dili üst çubuktaki dil seçicisinden veya Settings'ten değiştirin.
4. Temayı "Theme" düğmesinden (30 tema) veya "Custom Studio"dan seçin.
5. Modüllerde içerik ekleyin ("+ Add" düğmesi; notlar Markdown kabul eder).
6. **Verilerinizi saklamak için:** "💾 Save"e (veya Settings → Save) basın; tüm verileri içeren yeni bir HTML dosyası indirilir. Bundan sonra o dosyayı kullanın.
7. Yedek: Settings → "Export JSON"; Settings'teki JSON içe aktarma ile geri yükleyin.
8. Uygulamayı sıfırlayıp dili seçmek için: Settings → "Clean Quine".
9. Pano kartları "✏️ Edit Mode" ile yeniden sıralanabilir (sonra "Done").

## Gizlilik ve ağ

- **Depolama:** ana veri nesnesi HTML dosyasındadır; ayrıca `localStorage` `omnihost_db` anahtarını kullanır ("Save"den sonra otomatik olarak yeniden oluşturulur, böylece `.fff.json` kopyası onu içerebilir). Şifreli olarak dışa aktarmadığınız sürece `.fff.json` kopyası uygulamanın parolalarını ve gizli bilgilerini düz metin olarak içerir: parolayla şifrelenmiş dışa aktarmayı kullanın.
- **Ağ:** kod, CSP politikasıyla (`connect-src`) dört ana bilgisayarla sınırlandırılmış birkaç üçüncü taraf çağrısı içerir; hepsi yalnızca sizin bir eyleminizden sonra çıkar:
  - `geocoding-api.open-meteo.com` ve `api.open-meteo.com` — Dashboard'daki hava durumu kartı **varsayılan olarak KAPALIDIR**; "Show local weather"a tıkladığınızda (isteğe bağlı, dosyadaki ayarlarda hatırlanır; "Turn weather off" ile kapatılabilir), tarayıcının saat diliminden çıkarılan şehir coğrafi kodlama için, ardından koordinatlar tahmin için gönderilir; sonuçlar 30 dakika önbelleğe alınır. Tıklama olmadan, yüklemede hiçbir istek çıkmaz;
  - `api.dictionaryapi.dev` — yalnızca sözlük aramasını kullandığınızda (aranan sözcük; muhtemelen aynı ana bilgisayardan telaffuz sesi);
  - `api.mymemory.translated.net` — yalnızca Utilities'teki çeviriyi kullandığınızda (çevrilecek metin).
- **Parolalar ve gizli bilgiler:** Security/Passwords/TOTP modülleri verileri dosyadaki JSON nesnesinde ve `localStorage` içinde (`omnihost_db`) düz metin olarak tutar; "Encrypt" modülü ayrıdır. Tarayıcıdaki koruma yalnızca görseldir (not Passwords sayfasında da görünür). Örnek girdiler herkese açık test kimlik bilgileridir (belgelerdeki Stripe anahtarları bir yer tutucuyla değiştirildi). Paylaşımlı bir bilgisayarda önemli parolaları burada saklamayın ve kaydedilen dosyayı dağıtmayın.
- Diğer sitelere bağlantılar (ör. github.com, trade-free.org, apps.yunohost.org) yalnızca tıklamayla açılır.
- Analitik, hesap veya kendi sunucusu yoktur.

## Uyarı

Yalnızca bilgi amaçlı kişisel bir organizasyon aracı. "Health" ve "Finance" gruplarındaki modüller (belirti günlüğü, alerjiler, takviyeler, finansal hesaplayıcılar, vergi tahmincisi vb.) tıbbi veya finansal tavsiye vermez ve bir uzmanın yerini tutmaz. Wiki'deki alıntılar ve örnek metinler gösterim içeriğidir ve atıf bakımından denetlenmemiştir.

## Yerelde / çevrimdışı çalıştırma

`index.html` dosyasını (ve QR tarayıcısı için `jsQR.js` içeren `vendor/` klasörünü) indirin ve bir tarayıcıda açın. Neredeyse tüm modüller internetsiz çalışır; hava durumu, sözlük ve çeviri bağlantı gerektirir.

## Lisans

MIT — LICENSE dosyasına bakın. Uygulamadaki "Licenses" sayfası, dosya başlığı ve wiki metinleri aynısını söyler (MIT). Üçüncü taraf bileşenler (ör. jsQR, qrcodejs) kendi lisansları altında kalır ve "Licenses" sayfasında listelenir. NOTICE: gömülü üçüncü taraf bileşenlerin tam listesi (jsQR 1.4.0 Apache-2.0; SIL OFL 1.1 altındaki JetBrains Mono, DM Sans, Playfair Display yazı tipleri; Trade-Free logosu; çevrimiçi hizmetler) sürümleri ve telif haklarıyla birlikte [NOTICE.md](NOTICE.md) dosyasındadır.

## Denetim

2026-10-10: tarayıcıda doğrulandı (0 JS hatası; o tarihte Open-Meteo'ya otomatik bir istek vardı, artık kaldırıldı). Kötü amaçlı bir JSON içe aktarmasıyla tetiklenebilecek depolanmış bir XSS (görevlerin `priority` alanları ve akışın `module` alanı) ile erişilebilirlik (denetim adları, kontrast, Markdown listeleri) düzeltildi. 2. tur (2026-10-11): lisans CC0 olarak birleştirildi ("Licenses" sayfası, wiki, bilgi kartı); Dashboard'daki hava durumu artık isteğe bağlıdır (yüklemede otomatik istek yok); About kartındaki "nothing is sent anywhere" statik metni i18n'deki metinle hizalandı; Stripe test anahtarları bir yer tutucuyla değiştirildi.

## Geçmiş / Değişiklik günlüğü

### 2.2.0 — 2026-10-27
- İngilizce olmayan 71 arayüz dil paketinin tembel yüklenmesi (ilk kullanımda bir getter aracılığıyla okunan etkin olmayan JSON blokları); tek dosya, çevrimdışı korunur; içerik 2.1.0 ile aynıdır, `tests/lazy-i18n.test.mjs` ile denetlendi (16 denetim). Dosya 5,45 → 4,04 MB. Modül kodunun kendisinin tembel yüklenmesi planlı kalmaktadır.

### 2.1.0 — 2026-10-27
- Yeni rehberli tur (🧭 düğmesi, 6 adım, 8 dil), isteğe bağlı; `tests/tour.test.mjs` testi (38 denetim, masaüstü ve 360 px).
- README: modül araması ve çalışma alanları zaten mevcut olarak not edildi; boyut dökümü ("~4 MB" rakamı eskimişti: dosya ~5,4 MB'dır); modüllerin tembel yüklenmesi nedeniyle birlikte planlı olarak belgelendi.
- 8 dilde metinler (fr/it/es/pt/de/hu otomatiktir, anadili konuşan biri tarafından doğrulanmamıştır).

### 2.0.0 — 2026-10-26

- **Çalışma alanları** (üst çubukta 🗂 düğmesi): modül profilleri — All, Home, Office, School — ve geçerli görünürlükten kaydedilen kendi profilleriniz (en fazla 12). Bir çalışma alanı yalnızca kenar çubuğu sayfalarını gizler; hiçbir veri silinmez ve Dashboard ile Settings her zaman görünür kalır. Düzeltme: gizli modüller artık başlangıçta yeniden uygulanır.
- **Genişletilmiş Ctrl/Cmd+K komut çubuğu**: çalışma alanlarını değiştirir ve yalnızca notlarda ve günlükte değil, ~35 koleksiyondaki yerel verilerde arama yapar (yazım hatasına toleranslı, aksanlara duyarsız). Parolalar, güvenli notlar ve sağlık verileri hariç tutulur. Gizli sayfalardaki modüller artık atlama listesinde görünmez.

### 1.3.10 — 2026-10-23

- Erişilebilirlik: dokunmatik ekranlarda (`pointer:coarse`) küçük düğmeler, seçim kutuları, metin alanları ve kenar çubuğu gezintisi en az 44×44 px'tir (önceden 23–36 px idi). Masaüstünde değişiklik yok.

### 1.3.9 — 2026-10-22

Güvenlik: satır içi işleyici yok, sıkı CSP, isteğe bağlı ana parola.

- **Olay devri (event delegation):** statik HTML'deki ve JS şablonlarındaki tüm 1.395 satır içi işleyici (`onclick=`, `onchange=`, `oninput=` vb.) `data-act` / `data-a1…` öznitelikleriyle ve `document` üzerindeki, bir beyaz liste tablosundaki (455 eylem) işlevleri çağıran tek bir dağıtıcıyla değiştirildi. Davranış değişmedi (otomatik bir denklik okuyucusuyla denetlendi: 1.191 farklı yerin 1.190'ı aynı, tek fark rastgele parola üretecidir).
- **Sıkı CSP:** `script-src` içinden `'unsafe-inline'` kaldırıldı (yalnızca `'self' blob:` ve gerçek satır içi betiklerin sha256 karmaları); istisna `fff.config.json` içinden kaldırıldı; `fixcsp`, `info` ve sıkı `check` istisnasız geçer. "Save Minified" artık betikleri yeniden yazmaz (karmaları geçersiz kılardı). `style-src` hâlâ `'unsafe-inline'`a izin verir.
- **İsteğe bağlı ana parola** (Settings): hassas alanları (parolalar, 2FA anahtarları, kasa girdileri) AES-256-GCM, PBKDF2-SHA256 600.000 yineleme ve alan başına ayrı tuz/IV ile şifreler; modüle ilk erişimde sorulur, oturum boyunca yalnızca bellekte tutulur (15 dk boşta kalınca otomatik kilit); değiştirme, devre dışı bırakma, düz metinden geçiş; mesajlar 8 dilde. `.fff.json` kopyası bu alanları şifreli tutar. Kurtarma yoktur: kaybedilen bir ana parola, korunan verileri silmekten başka yolla sıfırlanamaz.
- Yerel `confirm`/`prompt` iletişim kutuları sayfa içi iletişim kutularıyla değiştirildi (ortak `dialog` modülü); arayüz çevirileri tamamlandı (i18n eşitliği).
- `NOTICE.md` eklendi (üçüncü taraf bileşenler). Düzeltildi: Scratchpad indirmesi yanlışlıkla `document.URL` kullanıyordu.
- Testler: `tests/master-pw.test.mjs` (yeni), `audit-r10`, `fff-r8` ve `restore-r6` güncellendi/geçiyor.

### 1.3.8 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri ve metin boyutu düzeltildi.

- 1.3.7 — 2026-10-22: güvenlik. Veriler (localStorage, dosyaya gömülü kopya ve içe aktarılan her JSON veya `.fff.json` yedeği) artık bir şemaya göre doğrulanır: kimlikler `^[A-Za-z0-9_-]{1,64}$` ile eşleşmelidir, türler ve boyutlar denetlenir, güvenli olmayan anahtarlar (`__proto__` …) ve metinler onarılır veya kaldırılır, 8 dilde bir mesajla. Veriden gelen ve satır içi işleyiciye ya da şablona konan her değer kaçışlanır (`jsa()`/`esc()`), böylece düşmanca bir yedek artık kod çalıştıramaz veya `localStorage.omnihost_db` verisini okuyamaz. Kitin şifrelenmemiş `.fff.json` kopyası artık parolaları, 2FA anahtarlarını veya kasa girdilerini içermez (parolayla yapılan kopya tam ve şifreli kalır); Settings'teki bir not bunu açıklar. Yapılmadı: CSP hâlâ `'unsafe-inline'` içeriyor (yaklaşık 1.390 satır içi işleyici kaldı; bunların `addEventListener`'a taşınması daha büyük bir yeniden düzenlemedir). Yeni test: `tests/audit-r10.test.mjs`.
- 1.3.6 — 2026-10-22: fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama saldırısı (clickjacking) koruması
- 1.3.1 — 2026-10-19: hızlı modül değiştirici (`Ctrl/Cmd+K`, 🔍 düğmesi) ile not ve günlükte arama, etiketsiz denetimler için otomatik erişilebilir adlar ve `.fff.json` kopyasının "son yedek" kancaları (hepsi yukarıda açıklanmıştır) geçerli sürümde mevcuttur: önceki bir temizlikte yanlışlıkla kaldırılmışlardı ve metinleri artık 8 dilde olacak şekilde geri yüklendi. Düzeltildi: sayfanın CSP'sine `'unsafe-inline'` yanına eklenen betik karmaları tarayıcının her satır içi işleyiciyi (`onclick=` vb.) engellemesine yol açıyordu; karmalar kaldırıldı ve CSP eskisi gibi `script-src 'self' 'unsafe-inline' blob:` olarak kalıyor.

- 1.1.0 — 2026-10-14: `Ctrl/Cmd+K` içinde not ve günlükte bulanık arama (FFF.search); ortak modüller (core, label, bundle, search) aracılığıyla `.fff.json` kopyası; yeni testler: `tests/fff-r8.test.mjs`.

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir (ilk numaralı sürüm; kenar çubuğunda, 71 dile çevrilmiş bir etiketle).

**7. tur — 11 Ekim 2026**.
- Düzeltildi: dar ekranlarda, bağış başlığı açılan kenar çubuğunda altbilgi notunu kapatıyordu ("Personal organizer, informational only…" uyarısı); kenar çubuğunun altında artık başlık için yer var (başlık gizlenirse bu yer de kalkar).
- Doğrulandı, yeniden üretilemedi: çevrimdışıyken `load` olayının gecikmesi (testte `load` ~0,9 sn'de tetiklenir, ağ engellenmiş).
- Değişmedi: satır içi işleyiciler kalıyor (6. turdaki gerekçe geçerlidir).

**6. tur — 11 Ekim 2026**.
- Yeni: hızlı modül değiştirici — `Ctrl/Cmd+K` veya üst çubuktaki 🔍 düğmesi; 141 modül arasında ada veya gruba göre arar, ↑↓ ile gezinilir, Enter açar. `Esc` tuşu artık her iletişim kutusunu kapatır.
- Encrypt / Decrypt: çıktı alanının altında yalnızca bir toast değil, başarı/başarısızlık için görünür bir durum (`aria-live` ile).
- Üst çubuk dar ekranlarda iki satıra bölünür (artık düğmeleri kesmez); içeriğin altında bağış düğmesi için yer vardır.
- Değişmedi: satır içi işleyiciler (~1400) kalıyor — dosya `outerHTML` aracılığıyla bir "quine" olarak kaydedilir ve "minify" betiği yeniden yazar, bu nedenle karma tabanlı bir CSP kaydedilmiş dosyaları geçersiz kılardı.

**5. tur — 11 Ekim 2026**.
- Yanlış parolayla şifre çözme artık çıktı alanını boşaltır (eski metin artık kalmaz).
- Bağış mesajı artık pano düzenleme düğmesini kapatmaz (düğme daha yukarı taşındı; içeriğin altında yer var); mesaj bir `complementary` işaret noktasıdır.
- Erişilebilirlik: dil seçicisi için bir ad, takvimde doğru başlık sırası; axe-core = 1280 ve 360 px'te 0 ihlal.
- Değişmedi: 1377 satır içi işleyici (`onclick=` vb.) kalıyor; 71 dile yapılan çevirilerin kalitesi doğrulanamaz.

## Yazar

Alexio — Alexandru-Ionuț Chiuță. İletişim: alexio@trom.tf

## Özet

OmniHost, tek dosyalı bir "quine" kişisel üretkenlik paketidir (notlar, planlayıcı, finans, öğrenme, araçlar, güvenlik ve daha fazlası; 30 tema; 71 dilde arayüz). Veriler HTML dosyasının içinde ve localStorage'da (`omnihost_db`) bulunur; "Save" verileri gömülü bir kopya indirir. Ağ kullanımı Open-Meteo (pano hava durumu, isteğe bağlı), dictionaryapi.dev (sözlük) ve MyMemory (çeviri) ile sınırlıdır. MIT lisansı.

### 1.3.5 — 2026-10-22
- Erişilebilirlik ve mobil: sayfada tek bir H1 (Markdown başlıkları H2 olur), en az 12 px metinler ve en az 24 px dokunma hedefleri.

### 1.3.4 — 2026-10-22
- Diğer dillerdeki kalan İngilizce etiketler ve metinler çevrildi (modül açıklamaları, güvenlik kontrol listesi, HTTP başvurusu, takvim ay adları, kategoriler ve durumlar, egzersizler ve yemekler, profil metni) ve Translator ile Dictionary dil seçicilerinin erişilebilir adları artık arayüz dilini izliyor. Özel adlar, alıntılar, kod ve tanımlayıcılar yazıldığı gibi kalır.

### 1.3.3 — 2026-10-22
- Modül belgeleri (kılavuzlar ve genel bakışlar) artık 8 dilin tümüne çevrildi ve karşılama içeriği (görevler, günlük, kişiler, hedefler, tarifler, bilgi kartları ve diğer demo veriler) daha sonra değiştirseniz bile arayüz dilini izler. Düzenlenmiş öğelere dokunulmaz; birkaç modül etiketi de çevrildi (alıntılar özgün dillerini ve atıflarını korur).

### 1.3.2 — 2026-10-22
- Kenar çubuğu uyarısı artık tek bir dilde gösterilir ve karşılama görevleri, demo etkinlik akışı ve birkaç araç ipucu ile etiket arayüz dillerine çevrildi (alıntı metinleri ve diğer demo veriler yazıldığı gibi kalır).

