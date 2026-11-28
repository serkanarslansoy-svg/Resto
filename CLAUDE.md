# CLAUDE.md — RESTO / Palatino proje hafızası

Bu dosya projenin **kalıcı hafızasıdır**. Kullanıcı farklı Claude hesaplarıyla ve yeni oturumlarla çalışıyor; sohbet geçmişi taşınmıyor. Bu yüzden işe başlamadan önce bu dosyanın tamamını oku. Önemli bir karar, yeni bir tercih ya da açık kalan bir iş çıktığında **bu dosyayı güncelle ve commit et**. Dosya güncel kalmazsa hafıza kaybolur.

Son güncelleme: 2026-11-28

---

## 0. Yeni oturum / yeni hesap: önce bunu yap

Bu proje birden fazla Claude hesabıyla, sohbet geçmişi olmadan devam ediyor. Kullanıcıya "proje nedir, nerede kalmıştık" diye **sorma**; her şey bu dosyada.

1. Repo yoksa ekle ve klonla: `add_repo` (owner `serkanarslansoy-svg`, repo `Resto`, access `push`) → `git clone https://github.com/serkanarslansoy-svg/resto /home/user/resto`.
2. Bu dosyayı baştan sona oku. Sonra `git log --oneline | head -20` ile son işlere bak.
3. Ortamı doğrula (1–2 dk):
   ```bash
   cd /home/user/resto
   python3 -c "import PIL" || pip install pillow
   python3 tools/build.py >/dev/null && git status --short   # temiz olmalı (build çıktısı commit'tekiyle aynı)
   node tests/e2e6.js $PWD /tmp && node tests/e2e8.js $PWD     # ikisi de OK
   ```
4. Kullanıcıya kısa bir Türkçe cümleyle hazır olduğunu söyle ve isteğine geç. Yeni karar veya tercih çıkarsa bu dosyayı güncelle (§2, §9, §12) ve commit + push et.

**Altın kurallar:** Türkçe ve kısa yaz · sadece `src/app.html`'i düzenle, sonra build · her işin sonunda `main` + `gh-pages` push ve canlı kontrol · tahminleri "örnek/tahmini" diye belirt · §2'deki kararları yeniden tartışma · §9'daki bırakılmış konulara kendiliğinden dokunma.

---

## 1. Kullanıcı ve çalışma şekli

- **Dil:** Kullanıcıyla **Türkçe** konuş. Kısa, net yaz; teknik jargonu azalt. Kullanıcı yazılımcı değil; restoran işletmesi bakış açısıyla bakıyor.
- **Ne istiyor:** Restoranlar için QR menü + sipariş SaaS'ı (çalışma adı **RESTO**). İlk müşteri: **Palatino Ristorante Pizzeria**, Via IV Marzo 9, 10122 Torino.
- **Aşama:** Şu an **yalnızca demo / tasarım aşaması**. Gerçek yazılım (sunucu, veritabanı, ödeme) henüz başlamadı. Kullanıcı açıkça "şimdilik sadece demo, sadece HTML yeterli" dedi.
- **Tipik istek:** Kullanıcı yemek afişleri ve "patlatılmış" içindekiler görselleri (PNG/JPG) gönderir ve "güncelle" der. Beklenen: görselleri menüye ekle, derle, test et, `main` ve `gh-pages`'e gönder, canlı sitede doğrula, kısa Türkçe özet ver.
- **İş bitince her zaman:** commit + `main` push + `gh-pages` push (canlı site). Kullanıcı yayında görmek istiyor. Push için ayrıca onay beklemeye gerek yok; bu oturumlarda yerleşik iş akışı bu.
- **Dürüstlük:** Tahmin ettiğin her şeyi (fiyat, kalori, alerjen) "örnek/tahmini" diye belirt. Görsellerde gördüğün hataları (yazım hatası, yanlış etiket, gerçek marka) kullanıcıya bildir ama kendiliğinden düzeltme; kullanıcı isterse düzelt.

## 2. Alınmış kararlar (tekrar tartışma)

| Karar | Ayrıntı |
|---|---|
| Stitch'i bırak | Google Stitch MCP/API bağlanamadı (API anahtarı yok). Kullanıcı "Stitch bağlantısı gereksiz" dedi. Tasarım artık doğrudan HTML'de yapılıyor. |
| Tema: **fildişi** | Zemin `#F6F2E9`, ana renk Bosco yeşili `#172C2A`, terracotta yazı `#904C2D` / dolgu `#BD704E`, taş `#D8D1C3`. Ayrıntı: `docs/DESIGN-ivory.md`. |
| Her kullanıcıya ayrı sayfa | `guest.html` (QR'ın açtığı), `staff.html`, `kitchen.html`, `admin.html`, `platform.html`. Misafir sayfasında personel ekranlarının **kodu hiç yok**. |
| Açılış = misafir | Misafir QR okutmuş gibi başlar → "Menüyü aç" → menü. İsim isteğe bağlı. |
| **Resimler dosyanın içinde kalsın** | Kullanıcı "kalsın, resimleri görmek istiyorum" dedi. Resimler base64 olarak HTML'e gömülü; dosya tek başına (telefonda dosya olarak) açılınca da görünür. `guest.html` ~8–9 MB. Dışarı alma önerisi **reddedildi**, tekrar önerme (kullanıcı kendisi sormadıkça). |
| "Şefin önerileri" kaldırıldı | Menüde üstte afiş şeridi yok. |
| Menü başlıkları kapalı açılır | Kategoriye dokununca açılır (akordeon). Arama/filtre yapınca eşleşenler kendiliğinden açılır. |
| Küçük resim + büyütme | Satırda küçük resim; dokununca pencere: büyük afiş, "Tabak / İçindekiler" geçişi (patlatılmış görsel varsa), içindekiler listesi, **tahmini kalori**, alerjenler, Ekle. |
| Afişler kırpılmadan | Kullanıcı "yemekleri olduğu gibi yapıştır" dedi. Afiş dosyası olduğu gibi kullanılır (sadece 900 px genişliğe küçültülür). |
| Şaraplar | Hem **kadeh** hem **şişe (0,75 l)** fiyatı. Barbera 6/26, Nebbiolo 7/32, Dolcetto 5/24 € (örnek). |
| Online ödeme yok (V1) | Hesap masada/kasada: kart, NFC, Satispay, nakit. |
| Diller | Arayüz IT / EN / TR (varsayılan TR). Yemek adları İtalyanca kalır; içindekiler İtalyanca + seçili dilde altyazı. |

## 3. Depo, yayın, adresler

- **Repo:** https://github.com/serkanarslansoy-svg/Resto (herkese açık). Yeni oturumda yoksa `add_repo` ile ekle (owner `serkanarslansoy-svg`, repo `Resto`, push erişimi), `/home/user/resto`'ya klonla.
- **Dallar:** `main` = kaynak. `gh-pages` = canlı site (GitHub Pages bu daldan yayınlıyor). Her zaman ikisi aynı commit'te olmalı:
  ```bash
  git push origin main && git push origin main:gh-pages
  ```
- **Canlı:**
  - Misafir: https://serkanarslansoy-svg.github.io/Resto/guest.html
  - Hepsi (bağlantı sayfası): https://serkanarslansoy-svg.github.io/Resto/
  - Garson `staff.html`, mutfak `kitchen.html`, yönetim `admin.html`, platform `platform.html`
- Push'tan sonra yayının oturması ~30–60 sn. Doğrulama: `sleep 50; curl -s https://serkanarslansoy-svg.github.io/Resto/guest.html | grep -c '<yeni-dosya-adı>'` → 0'dan büyük olmalı.
- Commit mesajları İngilizce, kısa başlık + gerekirse madde işaretli gövde (geçmişteki stil).

## 4. Demo girişleri

| Rol | Giriş |
|---|---|
| Salon / mutfak (PIN) | Sara 1111 (maître) · Luca 2222 (garson) · Giorgia 3333 · Davide 4444 (şef) · Elena 5555 (pizza) · Titolare 9999 |
| Restoran yönetimi | `titolare@palatino.demo` / `Palatino2026` |
| RESTO platformu | `ops@resto.demo` / `Resto2026`, 2FA `246810` |

Yalnızca demo; doğrulama tarayıcıda.

## 5. Mimari

### Dosyalar
```
src/app.html          TEK kaynak (HTML+CSS+JS, ~1950 satır). Sadece bunu düzenle.
tools/build.py        src/app.html + assets/ → guest/staff/kitchen/admin/platform.html + index.html
guest.html ...        ÜRETİLMİŞ dosyalar. Elle düzenleme; build her seferinde baştan yazar. Ama commit edilir (Pages için).
index.html            Demo bağlantı sayfası (uygulama kodu yok), build üretir.
assets/posters/       Yemek/içecek afişleri, <slug>.jpg, 900 px genişlik, JPEG q84
assets/exploded/      Patlatılmış içindekiler görselleri, <slug>.jpg
assets/brand/         palatino-mark.jpg (logo amblemi), palatino-wordmark.jpg
assets/fonts/         Newsreader + Plus Jakarta Sans woff2 + fonts.css (build gömer)
assets/icons/material-symbols.json   Material Symbols ikonları SVG path olarak (outlined + filled)
docs/                 DESIGN-ivory.md (tasarım sistemi), design-review.md (Stitch incelemesi)
design/stitch-export/ Stitch'ten alınan orijinal 12 ekran (referans, kullanılmıyor)
tests/e2e*.js         Playwright testleri
```

### Build
```bash
pip install pillow          # yoksa
python3 tools/build.py      # çıktıyı head/tail ile KESME (BrokenPipe ile yarım kalır); >/dev/null kullan
```
- `src/app.html` içindeki `/* ====` başlıklı bölümler (`GUEST APP`, `STAFF (floor) APP`, `KITCHEN DISPLAY (KDS)` …) `build.py` içindeki `SECTIONS` tablosuna göre sayfalara dağıtılır. **Yeni bölüm eklersen `SECTIONS`'a da ekle**, yoksa build "unknown section" hatası verir.
- Bir fonksiyon başka bir sayfada da çağrılıyorsa, o sayfaya giren bir bölümde olmalı (örn. `dishMedia` misafir bölümünde). Aksi halde o sayfada "X is not defined" olur. `tests/e2e6.js` her sayfanın yalnızca kendi ekranlarını içerdiğini kontrol eder.
- Build her sayfaya `window.APP` ve `window.ASSETS` (resim yolu → data URI) koyar. Kod resimleri `asset(path)` ile çözer.
- Yazı tipleri ve ikonlar gömülü: sayfa internetsiz çalışır. **Yeni ikon** kullanırsan `assets/icons/material-symbols.json`'a ekle (aşağıda komut), yoksa ikon boş çıkar ve konsola `icon missing` yazar.

### Uygulama içi önemli parçalar (`src/app.html`)
- `R` — restoran bilgileri (isim, adres, telefon, saatler; Pazartesi kapalı, Cumartesi saati belirsiz).
- `CATS` — kategoriler: `anti, primi, secondi, pizze, dolci, vini, bevande`.
- `OPTS` — seçenekler: `porz` (porsiyon), `imp` (pizza hamuru: klasik/tam buğday/glutensiz), `vino` (kadeh/şişe; şişe fiyatı ürünün `bottle` alanı).
- `SEED_MENU` — menü. Ürün alanları:
  - `id` (a1, p1, s1, z1, d1, v1, b1 …), `cat`, `st` (istasyon: `cucina` / `pizzeria` / `bar`), `name`, `price`
  - `alg` (alerjen anahtarları: glu, lat, uova, pesce, cro, mol, sed, sen, noci, sol), `algTbd: true` → "doğrulanacak" uyarısı
  - `tags` (tradizione, casa, veg, gf, piccante, condividere), `opt`, `bottle`
  - `poster: "assets/posters/<slug>.jpg"`, `explode: "assets/exploded/<slug>.jpg"`
  - `ing: [[it, en, tr], …]` içindekiler (yoksa `NUTRI` içindekine düşer)
  - `d: [it, en, tr]` açıklama
- `NUTRI` — ürün başına tahmini kcal (şarapta kadeh başı) ve `ing` olmayanlar için içindekiler.
- `seed()` — demo verisi (masalar, siparişler, rezervasyonlar, personel, işletmeler). `s1` (Bollito) demoda kasıtlı olarak **tükendi**.
- **Kayıtlı veri:** `localStorage` anahtarı `KEY = "resto.palatino.vN"` ve `seed()` içinde `v: N`. `load()` yalnızca aynı `v`'yi kabul eder.
  - Yükleme sonrası `syncCatalogue()` çalışır: `poster, explode, ing, d, bottle, opt, algTbd` alanları **her zaman `SEED_MENU`'den** gelir; menüde olmayan yeni ürünler eklenir. Fiyat/mevcutluk ve yönetimden yapılan düzenlemeler korunur.
  - Yani yeni afiş/ürün eklemek için **sürüm artırmak gerekmez**. Sürümü (`KEY`, `load()` içindeki `j.v ===`, `seed()` içindeki `v:`, ve `tests/*.js` içindeki `resto.palatino.vN`) **yalnızca** masalar/siparişler gibi demo verisinin yapısını değiştirirsen artır.
- **Yönlendirme:** ekran `curHash` değişkeninde tutulur; adres çubuğu yalnızca ayna (`setHash`). Sebep: telefondaki dosya görüntüleyiciler sayfayı korumalı çerçevede açıyor ve `history.replaceState` hata verip sayfayı boş bırakıyordu. **`location.hash`/`history`'yi doğrudan kullanma**, `go()` / `setHash()` kullan.
- `APP` — sayfa kimliği; `view()` sayfayı kendi rolünde tutar, başka role giden link ilgili `.html` dosyasını açar.
- `STORAGE_OK` — depolama yoksa (korumalı görüntüleyici) demo bellekte çalışır, uyarı göstermez.

## 6. Sık iş: yeni afiş / patlatılmış görsel ekleme

Kullanıcının yüklediği dosyalar `/root/.claude/uploads/<oturum>/…` altında olur ve **oturum bitince silinir**. Orijinaller saklanmıyor; repoda yalnızca 900 px kopyalar var.

1. Görsele bak: hangi ürün, afiş mi (başlıklı tabak fotoğrafı) yoksa patlatılmış görsel mi (uçan katmanlar + etiketler)?
2. Slug seç (küçük harf, tire): mevcut adlarla tutarlı ol (`ls assets/posters assets/exploded`).
3. Kaydet:
   ```bash
   cd /home/user/resto && python3 -I - <<'EOF'
   from PIL import Image
   im = Image.open('/root/.claude/uploads/<oturum>/<dosya>').convert('RGB')
   im.thumbnail((900, 1700)); im.save('assets/posters/<slug>.jpg', quality=84, optimize=True, progressive=True)
   EOF
   ```
4. `src/app.html` → `SEED_MENU` içinde ürünün satırına `poster:` / `explode:` ekle. Patlatılmış görsel için görseldeki etiketlerden `ing: [[it, en, tr], …]` yaz; **"Piatto", "Tagliere" gibi yenmeyen etiketleri listeye koyma**.
5. Afişteki alt yazı uygulamadaki açıklamadan farklıysa `d[0]`'ı (İtalyanca) afişe göre güncelle; EN/TR'yi de uyumlu yap.
6. Görselde yeni bir alerjen görünüyorsa (ceviz, çam fıstığı …) `alg`'a ekle ve kullanıcıya söyle.
7. Ürün menüde yoksa yeni satır ekle (id serisine uy, örn. `a6`, `s9`), fiyatı örnek ver, `algTbd: true`, `NUTRI`'ye kcal ekle.
8. `python3 tools/build.py >/dev/null`, testler, commit, `main` + `gh-pages` push, canlı doğrulama.
9. Kullanıcıya: ne eklendi, görsellerde gördüğün hatalar, tahmin olan şeyler.

### Yeni ikon ekleme
```bash
cd /home/user/resto && python3 -I - <<'EOF'
import json, re, subprocess
p = 'assets/icons/material-symbols.json'; j = json.load(open(p))
for n in ['ICON_ADI']:
    for kind, var in [('outlined', 'default'), ('filled', 'fill1')]:
        svg = subprocess.run(['curl', '-s', '-f', f'https://fonts.gstatic.com/s/i/short-term/release/materialsymbolsoutlined/{n}/{var}/24px.svg'], capture_output=True, text=True).stdout
        j[kind][n] = " ".join(re.findall(r'<path d="([^"]+)"', svg))
json.dump(j, open(p, 'w'), separators=(',', ':'))
EOF
```

## 7. Testler

Playwright kurulu (Chromium hazır; `playwright install` çalıştırma). Hepsi repo klasörünü argüman alır:
```bash
O=/tmp/shots; mkdir -p $O
for t in e2e e2e2 e2e3 e2e5 e2e6 e2e7 e2e8; do echo "$t: $(node tests/$t.js $PWD $O 2>&1 | tail -1)"; done
node tests/e2e4.js $PWD $O $PWD/tests/fixtures
```
- Beklenen: her biri `OK`. **`e2e.js` son satırda `INFO it title: Benvenuti` yazar, bu da başarı demek.**
- `e2e4.js` için test resimleri `tests/fixtures/` içinde (dish.png, logo.png).
- Kapsam: e2e = sipariş→mutfak→garson→hesap→rezervasyon · e2e2 = girişler, garson siparişi, hesap bölme · e2e3 = KDS ses/senkron, raporlar · e2e4 = marka, fotoğraf yükleme, kat planı, tablet · e2e5 = menü akordeonu, büyütme penceresi, patlatılmış görünüm · e2e6 = internetsiz derleme, sayfa ayrımı, eksik ikon · e2e7 = telefon görüntüleyicisi gibi korumalı çerçeve · e2e8 = eski kayıtlı verinin yeni afişlerle güncellenmesi.
- Menü değiştikçe sayı kontrolleri değişebilir (örn. e2e5'te "secondi rows", patlatılmış görsel sayısı). Testi gerçeğe göre güncelle, testi atlama.
- Ekran görüntüsü almak gerekirse Playwright ile `deviceScaleFactor: 2`, 390×844 kullan; kullanıcıya `SendUserFile` ile gönder.

## 8. Menü durumu (2026-11-28)

31 ürünün **hepsinin afişi var**. Patlatılmış görseli olanlar (12): Tometta boscaiola, Agnolotti al Castelmagno, Bollito misto, Tagliata, Filetto al Vermouth, Stinco, Milanese, Grigliata di mare, Margherita, Diavola, Piemontese, Ortolana.

Patlatılmış görseli olmayanlar (isteğe bağlı, içindekiler listesi var): Vitello tonnato, Tagliere, Tris di tomini, Insalata di polpo, Agnolotti al sugo d'arrosto, Spaghetti cozze e vongole, Paccheri, Polenta, Fritto di mare, Brasato, Bonet, Panna cotta, Zabaione, Barbera, Nebbiolo.

Fiyatlar, kaloriler, çoğu alerjen **tahmin/örnek**; restoranla doğrulanmadı.

## 9. Açık konular / kullanıcıya bildirilmiş ama bekleyenler

Kullanıcı son olarak "Agnolottiyi düzelt, gerisi kalsın" dedi; aşağıdakiler **bilerek bırakıldı**, kendiliğinden düzeltme:
- Su afişinde gerçek markalar (Acqua Panna, S.Pellegrino) ve Türkçe alt yazı ("Sade veya maden suyu.").
- Bollito patlatılmış görselinde "Rapa" iki kez (biri havucu gösteriyor).
- Margherita patlatılmış görselinde "Crosta" etiketi domates sosunu gösteriyor.
- Piemontese patlatılmış görselinde "Fior di latte" iki kez.
- Ortolana: patlatılmış görselde domates var, afiş alt yazısında yok (listede domates bırakıldı).
- Vitello tonnato afişinde tabakta tomini benzeri peynirler var.
- Bollito (`s1`) demoda "tükendi" görünüyor (tükenen ürün örneği). Kullanıcı isterse `seed()` içindeki `avail: d.id !== "s1"` kaldırılır.
- `guest.html` büyük (~8–9 MB); kullanıcı bilerek kabul etti.

Daha önce düzeltilenler: tagliata "Bocce→Bacche di ginepro", milanese "Patatined→Patatine fritte", Agnolotti al sugo d'arrosto afişindeki silik eski Türkçe yazı (asset dosyaları düzeltilmiş halde).

## 10. Gerçek yazılım aşamasına geçince (henüz başlamadı)

- Sayfalar arası paylaşım şu an sadece aynı tarayıcıda `localStorage` ile. Farklı telefonlar (misafir ↔ garson ↔ mutfak) için sunucu + gerçek zamanlı bağlantı gerekecek.
- Girişler/şifreler sahte, tarayıcıda kontrol ediliyor.
- Resimlerin dosya dışına alınması (hız) o aşamada yeniden değerlendirilebilir.
- Tasarım kaynağı: `docs/DESIGN-ivory.md` + bu prototip.

## 11. Ortam notları (Claude Code bulut oturumu)

- Çalışma klasörü genelde `/home/user/resto`. Yoksa repoyu ekle ve klonla (bkz. §3).
- Geçici dosyalar için oturumun scratchpad klasörünü kullan; repoya test çıktısı koyma.
- `rm` ile değişken genişletmeli silme (`rm $X/*`) güvenlik kontrolüne takılır; mutlak yol kullan.
- GitHub işlemleri `git` (push/pull) ve GitHub MCP araçlarıyla; `gh` CLI yok.
- Google Stitch'e erişim yok ve gerekmiyor.

## 12. Proje geçmişi (kronolojik)

Kullanıcının istekleri ve sonuçları; yeni oturum ne yapıldığını buradan görür. Yeni önemli adımları sona ekle.

1. **Stitch tasarım incelemesi.** Kullanıcı Google Stitch'teki "RESTO Hospitality SaaS Platform" projesini (ID 10106627068251065279) incelettirmek istedi. Stitch MCP/API erişimi olmadı; kullanıcı ZIP dışa aktarmasını yükledi. 12 ekranın hepsi müşteri tarafıydı (Locanda San Frediano, Masa 08); restoran yönetimi, mutfak ve SaaS ekranı yoktu. Bulgular: renk token'ları ile açıklama çelişkisi, karışık fiyat formatı, ekranlar arası veri tutarsızlıkları. → `docs/design-review.md`.
2. **Palatino'ya uyarlama.** Kullanıcı Google Maps linki verdi (Palatino, Via IV Marzo 9, Torino); "eksikleri tamamla, HTML olsun, app gibi açılsın". Restoran bilgileri italia.it/Sluurpy'den alındı; misafir, salon, mutfak, yönetim, SaaS uygulamaları tek HTML prototipte yapıldı.
3. **Tema kararı: fildişi.** → `docs/DESIGN-ivory.md`.
4. **Ek özellikler:** garsonun sipariş girmesi + servis sırası ("marcia"), hesap bölme (tek / eşit / herkes kendi), PIN ve e-posta girişleri + 2FA, KDS sesli uyarı ve istasyon senkronu, raporlar + CSV, marka ayarları, yemek fotoğrafı yükleme, sürükle-bırak kat planı, tablet salon görünümü.
5. **GitHub'a taşındı** (`serkanarslansoy-svg/Resto`); Stitch bağlantısı kullanıcı kararıyla bırakıldı.
6. **Afişler ve patlatılmış görseller** eklenmeye başlandı; kullanıcı "kırpma, olduğu gibi koy" dedi. İki görseldeki yazım hatası ve Agnolotti afişindeki silik yazı istek üzerine görüntü işlemeyle düzeltildi.
7. **Telefonda iç içe görünme** sorunu: ikon fontu/resimler yüklenmiyordu → ikonlar SVG, yazı tipleri ve resimler HTML'e gömüldü (tek dosya çalışır). Açılış sadece misafir akışı yapıldı.
8. **Her kullanıcıya ayrı sayfa:** guest/staff/kitchen/admin/platform.html; misafir sayfasında personel kodu yok.
9. **Telefon görüntüleyicisinde boş sayfa** ("Script error") düzeltildi: korumalı çerçevede `history` kullanılamıyordu → bellek içi yönlendirme.
10. **GitHub Pages yayını** açıldı (`gh-pages` dalı).
11. **Menü düzeni:** şefin önerileri kaldırıldı, kapanır başlıklar, küçük resim → büyütme penceresi (içindekiler + tahmini kalori). Şaraplara kadeh + şişe fiyatı.
12. **Tüm 31 ürünün afişi tamamlandı.** Resimlerin dışarı alınması önerildi, kullanıcı reddetti ("kalsın").
13. **2026-11-28:** Bu CLAUDE.md yazıldı (kullanıcının Claude hesabı değişecek). Eski kayıtlı verili tarayıcılarda yeni afişlerin görünmemesi hatası `syncCatalogue()` ile düzeltildi.

