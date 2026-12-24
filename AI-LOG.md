# AI-LOG.md — Yapay zeka kullanım günlüğü

Kullanılan araç: **Claude (claude.ai, ajan modu — dosya okuma/yazma, terminal, başsız tarayıcı)**.
Her kayıt: amaç → istem (özet) → çıktı değerlendirmesi → yapılan düzeltmeler.

> Not (Elif): 1–14 numaralı kayıtlar projenin Claude ile Nuxt'a taşınmasını, 15–17 sonraki düzeltmeleri, 18 ise benim kararlarımı ve teslim sürecini belgeler.

---

### 1. Gereksinim analizi
- **İstem:** “Projemi (HTTrack ile alınmış uk.coach.com aynası + sıfır bağımlılıklı Node sunucusu + vanilla JS mağaza) proje gereksinimleri PDF'ine göre kontrol et, uymayan yerleri değiştir.”
- **Çıktı:** Eski proje Nuxt/TypeScript/Pinia/Firebase/Express/Atomic Design içermiyordu; ayrıca hedef siteden otomatik indirme (HTTrack + `fetch-images.js` ile scene7 görselleri) ve hedef sitenin fontları/ürün metinleri kullanılıyordu — belgenin “etik ve telif” bölümüne aykırı. Karar: projeyi Nuxt 3 ile sıfırdan kurmak; indirilen ayna ve görseller teslimden tamamen çıkarıldı.
- **Değerlendirme:** Doğru tespit; eski koddan yalnızca renk tokenları ve demo hesap/indirim kodu fikri korundu.

### 2. Plan önce, kod sonra
- **İstem:** Klasör yapısı, tip modeli, render dağılımı ve sayısal asgarileri karşılayan bileşen listesinin planı.
- **Çıktı:** 29 sayfa / 4 layout / 17 atom / 20 molecule / 20 organism / 8 store / 9 composable / 4 middleware planı.
- **Değerlendirme:** Plan gereksinim tablosuyla karşılaştırıldı; mağaza bulucu ve kampanya geri sayımı hedef siteye benzerlik için eklendi.

### 3. Merkezi tipler (`types/index.ts`)
- **Çıktı:** 42 tip/arayüz; `ApiResponse<T>` ayrık birleşim (discriminated union) olarak tanımlandı, para birimi peni cinsinden.
- **Düzeltme:** `IconName` tipi önce `Icon.vue`'nun `<script setup>` bloğundan export ediliyordu; `<script setup>` içinden export güvenilir olmadığı için `types/index.ts`'e taşındı.

### 4. Örnek veri üretici
- **Çıktı:** Deterministik (tohumlu) üretici: 120 ürün, 12 kategori, 8 koleksiyon, ~350 yorum. İsimler kurgusaldı (kayıt 17'de gerçek COACH ürünleriyle değiştirildi).
- **Düzeltme:** İlk sürümde cüzdanlara da “26/28” gibi çanta beden ekleri geliyordu (“Coin Wallet 33”); beden eki yalnızca çanta kategorilerine verildi.

### 5. Express API
- **Çıktı:** 19 GET ucu, `parseQuery` ile doğrulama, tutarlı hata gövdesi, CORS, facet hesaplama.
- **Değerlendirme:** `curl` ile sağlık, filtre+sıralama+sayfalama, geçersiz `sort` (400) ve bilinmeyen uç (404) test edildi.
- **Düzeltme:** API `tsconfig`'inde `NodeNext` çözümlemesi `.js` uzantısız tip importlarını reddetti; `Bundler` çözümlemesine geçildi (çalıştırma `tsx` ile).

### 6. Firebase katmanı ve demo modu
- **Çıktı:** `UserBackend` arayüzü + `firebaseBackend.ts` + `demoBackend.ts` (localStorage, Firestore ile aynı koleksiyon yapısı).
- **Değerlendirme:** Değerlendirmede “temiz kurulumdan sonra çalışmıyorsa not en fazla 50” kuralı nedeniyle `.env` olmadan da çalışabilmesi için demo modu bilinçli bir karar.
- **Düzeltme:** Firebase SDK ilk sürümde her zaman paketleniyordu; yalnızca yapılandırma varsa `await import()` ile tembel yüklenecek şekilde değiştirildi.

### 7. Form doğrulama composable'ı
- **Düzeltme:** `nuxt typecheck` generic `reactive<Record<K,…>>` indekslemesinde hata verdi; `Record<string,…>` ile oluşturulup `Record<K,…>`'ya daraltıldı. Kayıt formundaki “şifre tekrarı” kuralı formun kendisine başvurduğu için TS7022 (döngüsel tip) hatası verdi; ayrı bir `ref` ile çözüldü.

### 8. `useSeoMeta` tipi
- **Düzeltme:** `ogType: 'product'` Nuxt'un izin verdiği değerler arasında değil (tip hatası). `website` kullanıldı; ürün bilgisi bunun yerine JSON-LD `Product` şemasıyla verildi.

### 9. Prerender hatası (önemli)
- **Sorun:** `nuxt build` “Prerendered 0 routes” dedi. Neden: `nitro.prerender.ignore: ['/']` dizgesi **önek** olarak eşleştiği için TÜM rotaları dışlıyordu.
- **Düzeltme:** `ignore: [/^\/$/]` (yalnızca kök). Ardından SSG sayfaları üretildi ve `_payload.json` 404'leri kayboldu.

### 10. Hidrasyon uyuşmazlığı (önemli)
- **Sorun:** Girişli kullanıcıyla SSR sayfası (ürün listesi) açılınca konsolda “Hydration completed but contains mismatches”.
- **Neden:** Kullanıcı durumu `app:mounted` kancasında store'a yazılıyordu; ancak `await useAsyncData` kullanan sayfalar Suspense ile daha geç hidrate olduğu için durum hidrasyondan önce değişiyordu.
- **Düzeltme:** Kanca `app:suspense:resolve` olarak değiştirildi. Başsız tarayıcı testiyle konsolun temiz olduğu doğrulandı.

### 11. Ödeme formu
- **Düzeltme:** Son kullanma tarihi “1229” yapıştırılınca “12/29”a dönüşmüyordu (yalnızca 2 hane yazılınca `/` ekleniyordu). Rakamlar 2'den fazlaysa her zaman `MM/YY` biçimine çevrilecek şekilde düzeltildi. Kart numarası Luhn ile doğrulanıyor, yalnızca son 4 hane saklanıyor.

### 12. Responsive düzeltmeler
- **Sorun:** Mobilde bölüm başlıkları kenara yapışıktı; tablette “Filter” butonunda ikon ve yazı alt alta düşüyordu.
- **Neden/Düzeltme:** `.section { padding: … 0 }` kısaltması `.container`'ın yatay dolgusunu eziyordu → yalnızca dikey dolgu; buton etiketine `inline-flex` verildi.

### 13. Uçtan uca test
- **İstem:** Playwright ile arama önerisi → arama → ürün → sepete ekle → mini sepet → misafir ödeme (hatalı + doğru form) → sipariş onayı → kayıt → adres modalı → favori → hızlı bakış → yorum → çıkış → korumalı sayfa yönlendirmesi → demo girişi; mobil menü ve mobil filtre.
- **Sonuç:** Tüm adımlar geçti, konsol hatası yok. (Test sırasında iki adım, testin yanlış öğeyi seçmesi yüzünden başarısız oldu — “Calculated at checkout” metni “Checkout” butonuyla karıştı; uygulama hatası değildi.)

### 14. Birim testleri ve atomik kural denetimi
- **Çıktı:** Vitest ile 9 test (toplam/kargo/promosyon, Luhn/posta kodu/e-posta/şifre, API sorgu mantığı).
- **Denetim:** `grep` ile atom/molecule içinde store/API kullanımı, atom içinde başka bileşen, molecule içinde organism, layout içinde veri çekme olmadığı doğrulandı.

---

### 15. Hocanın görsel açıklaması → gerçek ürün fotoğrafları
- **Bağlam:** Hoca, “hedef siteden resim almayın” maddesini kastetmediğini, sitedeki resimlerin veya benzerlerinin kullanılması gerektiğini söyledi (araba satan siteye eşek koymak gibi uymaz).
- **İstem:** “Hocanın dediklerini yap.”
- **Çıktı:** Eski projedeki hazır fotoğraflar (yeni indirme yapılmadan) `prepare-images.py` ile 800×1000'e getirildi, 56 renk setine ayrıldı. Katalog bu fotoğraflara göre yeniden kuruldu (çanta, ayakkabı, giyim, aksesuar, parfüm → 105 ürün). `ProductVariant.images` eklendi; renk seçilince galeri değişiyor, kartta hover'da ikinci fotoğraf. Yeni atom: `ProductImage`.
- **Değerlendirme:** Tip kontrolü, testler, build ve tarayıcı taraması yeniden geçti. PNG'lerin beyaz zemini diğerlerinin grisine çekildi; aynı fotoğraflı ürünler listede yan yana gelmesin diye üretim sırası karıştırıldı.

### 16. Demo videosu: kod + arayüz, 7:30
- **Bağlam:** Hoca videoda “mobilya mağazasındaki tezgâhtar gibi” hem arayüzün hem kodun (store'lar, molecule'ler, hangi sayfa/template'te kullanıldığı) gösterilmesini istedi; süre 7,5 dakika.
- **Çıktı:** Her özellik önce arayüzde gösterilip ardından ilgili dosyaya geçen bir kayıt: vurgulanan satırlar + projede otomatik taranan “Kullanıldığı yerler” listesi (ProductCard, ProductGrid, useProducts, Express sorgusu, cart store, DrawerShell, checkout layout'u, middleware'ler, form doğrulama, Firebase eklentisi, firestore.rules, addresses store, ReviewSection, tipler). Süre kapanış kartıyla tam 450 sn'ye sabitlendi.
- **Düzeltme:** İlk denemelerde içerik 5:32'de kaldı; kayıt formu, SSS/iletişim (SSG), mağaza bulucu, marka/kampanya sayfaları, yorum yazma ve profil güncelleme eklendi. Okunması zor (>19 karakter/sn) altyazılar kısaltıldı.

### 17. Site ve video orijinal mağazaya göre yeniden düzenlendi
- **İstem:** “Siteyi sana attığım şekilde, Coach çantalarla yap; videoyu kendi kafana göre değil.”
- **Sorun:** Önceki sürümde koleksiyonlar (Harbor, Meridian …) ve metinler uydurmaydı, tasarım orijinal mağazadan farklıydı.
- **Çıktı:** Orijinal mağaza (eski `backend/public/store`) çalıştırılıp ekran görüntüleri alındı ve Nuxt sürümü buna göre uyarlandı:
  üst bant, solda SHOP/SHOULDER BAGS/TABBY/STORES/CONTACT menüsü, ortada Garamond logo, “Quiet luxury, made for every day.” hero,
  Shop by style, New & noteworthy, “An icon, reimagined.”, The Tabby family, hizmet şeridi ve aynı footer; liste sayfasında
  STYLE/COLLECTION/MATERIAL/COLOUR/PRICE filtreleri; “Your bag (n)” çekmecesi. Temel 16 ürün `source-products.json`'dan birebir;
  ek fotoğraflar bu ürünlere renk varyantı olarak bağlandı (ör. Tabby 26 → Brass/Chalk, Brass/Saddle, Brass/Burgundy). Kargo kuralı
  orijinaldeki gibi £250 üzeri ücretsiz, altı £4.95. Video bu sürüm üzerinde yeniden kaydedildi (tam 7:30).
- **Düzeltme:** Kaynak veride materyal yazımı tutarsızdı (LEATHER/Leather/Other) → normalize edildi. Demo siparişte kalan uydurma ürün adı Tabby 26 ile değiştirildi.

### 18. Benim kararlarım ve teslim (Elif)
- **Tasarım:** İlk sürümde koleksiyon adları (Harbor, Meridian …) ve tasarım uydurmaydı. Kabul etmedim; sitenin kendi gönderdiğim mağazaya göre ve gerçek Coach çantalarıyla yeniden yapılmasını istedim (sonucu kayıt 17'de).
- **Video:** Sürenin 7,5 dakika olmasını istedim. Hocanın mesajlarını ileterek kodun ve arayüzün birlikte gösterilmesini sağladım. Seslendirme yapamadığım için başa bir not ekletip anlatımı altyazılı bıraktım.
- **GitHub:** Depoyu açıp dosyaları tarayıcıdan parça parça yükledim. 41 fotoğraf yanlış klasöre gitti (`products` içinde ikinci bir `public` oluştu) ve noktayla başlayan iki dosya atlandı.
- **Düzeltme:** Yapay zeka depoyu projeyle karşılaştırıp eksikleri buldu; benim onayımla web editöründe fotoğrafları doğru klasöre taşıdı, `.gitignore` ve `.env.example` dosyalarını ekledi. Son kontrolde depo projeyle birebir aynıydı.
- **Bu kayıt:** Metni bu oturumdaki kararlarıma dayanarak yapay zeka yazdı, ben onayladım.

### 19. Gerçek Firebase projesine bağlama
- **İstem:** “Yapak bunu” (Firebase'i gerçekten bağlayalım).
- **Kim ne yaptı:** Firebase projesini ben açıp koşulları kabul ettim. Yapay zeka benim tarayıcımda e-posta/şifre girişini açtı, Firestore'u kurdu, `firestore.rules`'u yayınladı ve web uygulamasını ekledi. Siteyi kendi bilgisayarımda çalıştırdım; deneme hesabının şifresini ben girdim.
- **Bulunan hatalar:** kayıttan sonra profil boş kalabiliyordu ve girişten hemen sonra hesap sayfası girişe geri atabiliyordu (`stores/auth.ts`); kurallar bir adresin başka kullanıcıya aktarılmasına izin veriyordu; veri yüklenemezse sayfalar bekleyebiliyordu (`plugins/firebase.client.ts`); seed betiği ikinci çalıştırmada hata veriyordu; hesap sayfaları geliştirme modunda Vue uyarısı veriyordu (`pages/account.vue`).
- **Doğrulama:** `tests/auth.test.ts` eklendi (iki test eski kodda kaldı, yenisinde geçti). Gerçek Firebase'de seed, kayıt, misafir sepetinin hesaba geçmesi, adres, favori, yorum, misafir ve üye siparişi denendi. Başkasının siparişini/profilini okuma, siparişi değiştirme ve adresi başkasına aktarma denemeleri `permission-denied` ile reddedildi.
- **Sınır:** `.env` depoya konmadı; bu yüzden temiz kurulum demo modunda açılır. Demo videosu da demo modunda kaydedildi (kayıt 20'de Firebase bölümü eklendi).

### 20. Videoya karşılaştırma ve Firebase bölümü
- **İstem:** Videoda gerçek siteyle yan yana karşılaştırma ve gerçek Firebase de olsun.
- **Çıktı:** Benim tarayıcımda uk.coach.com ile projenin ana sayfa, kategori, arama ve ürün sayfaları aynı boyutta çekilip yan yana kondu. Gerçek Firebase'de verilen bir sipariş, sipariş onayında ve Firebase panelinde aynı numarayla gösterildi. Süre 7:30'da kalsın diye marka, kampanya, iletişim, mağaza ve bazı kod sahneleri çıkarıldı.
- **Bulunan hata:** Karşılaştırma sırasında “tabby 26” aramasında öneri çıkmadığı görüldü; öneriler artık kelime kelime arıyor (`server-api/src/routes/catalog.ts`).
- **Sınır:** Bu iki bölüm ekran görüntüsüdür; diğer akışlar demo modunda ekran kaydıdır.
