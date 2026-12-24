# Kısa Rapor

**Proje:** COACH UK e-ticaret ön yüz klonu · **Öğrenci:** Elif Yılmazer (240101090)

## 1. Karşılaşılan zorluklar
- **Benzerlik ve kurallar.** İlk denememde siteyi HTTrack ile indirip üzerine bir arka uç eklemiştim; gereksinimlere (Nuxt, TypeScript, Pinia, Atomic Design) ve “scraping yasak” kuralına uymadığı için proje yapay zeka desteğiyle Nuxt 3'te sıfırdan kuruldu. Önce SVG çizimler kullanıldı; hoca hedef sitenin görsellerinin kullanılabileceğini açıklayınca eldeki ürün fotoğraflarına geçildi.
- **Tasarımın hedeften uzaklaşması.** Bir ara sürümde koleksiyon adları ve tasarım uydurmaydı. Sitenin benim gönderdiğim mağazaya göre, gerçek Coach çantalarıyla yeniden yapılmasını istedim.
- **GitHub'a yükleme.** Dosyaları tarayıcıdan parça parça yüklerken 41 fotoğraf yanlış klasöre gitti; depo projeyle karşılaştırılarak hata bulundu ve düzeltildi.
- **Hidrasyon uyuşmazlığı.** Sepet sayısı ve kullanıcı adı gibi kullanıcıya özel bilgiler SSR sayfalarında sunucu HTML'iyle çakıştı. Çözüm: bu durumu hidrasyon tamamen bittikten sonra (`app:suspense:resolve`) store'lara yazmak.
- **Prerender'ın sessizce çalışmaması.** `nitro.prerender.ignore: ['/']` önek eşleşmesi yüzünden hiç sayfa üretilmiyordu; regex ile düzeltildi.
- **Render modu seçimi.** Hangi sayfanın SSR, SSG veya CSR olacağına karar vermek; özellikle statik sayfaların API'ye bağımlı olmaması (SSS verisinin build sırasında yerel JSON'dan okunması).
- **Firebase olmadan da çalışabilmek.** Temiz kurulumda çalışmama riskine karşı aynı arayüzü uygulayan bir demo arka ucu yazıldı.

## 2. Yapay zekanın katkısı
- Gereksinim belgesini eski projeyle karşılaştırıp eksikleri ve etik sorunu tespit etti.
- Klasör yapısını, tip modelini ve bileşen hiyerarşisini planladı; kodun büyük bölümünü üretti.
- Tip kontrolü, build/generate, birim testleri ve başsız tarayıcıyla uçtan uca test çalıştırarak hataları buldu ve düzeltti (AI-LOG kayıt 3–14).
- Demo videosunu otomatik kaydedip altyazıladı.

## 3. Yapay zekanın yetersiz kaldığı noktalar
- İlk yazdığı kodda tip hataları, prerender yapılandırma hatası ve hidrasyon uyuşmazlığı vardı; bunlar ancak çalıştırıp test edince ortaya çıktı → “test etmeden commit yok” kuralının önemi.
- Yalnızca demo modunda test ettiği sürümde, gerçek Firebase'de çıkabilecek iki zamanlama hatası kalmıştı (kayıttan sonra boş profil, girişten sonra geri yönlendirme). Gerçek proje bağlanırken bulunup düzeltildi; kayıt, sepet, sipariş ve güvenlik kuralları gerçek Firebase'de denendi.
- Hedef siteye uzun süre erişemediği için tasarım, elimdeki önceki mağaza sürümüne bakılarak uyarlandı. Gerçek siteyle yan yana karşılaştırma ancak sonda, benim tarayıcımdan yapılabildi; menü, filtre yeri ve arama önerileri birebir aynı değil.
- İsteğimi açıkça belirtmediğim yerde kendi tasarımını uydurdu; istediğim sonuca ancak örneği gösterip düzeltme isteyince ulaşıldı.
