# COACH UK — E-Ticaret Ön Yüz Klonu (Web Programlama Dönem Projesi)

**Öğrenci:** Elif Yılmazer (240101090)
**Hedef site:** COACH UK — `uk.coach.com` (deri çanta, cüzdan, ayakkabı ve aksesuar)
**Yığın:** Nuxt 3 · Vue 3 (`<script setup lang="ts">`) · TypeScript (strict) · Pinia · Express (yerel JSON API) · Firebase Auth + Firestore · Atomic Design

> Eğitim amaçlı bir klondur; yayımlanmaz, ticari değildir, Coach/Tapestry Inc. ile bağlantısı yoktur.
> **Görseller:** Ders hocasının açıklamasına göre (hedef sitenin görselleri veya benzerleri kullanılabilir) ürün fotoğrafları
> hedef siteden alınmış görsellerdir; `server-api/scripts/prepare-images.py` ile 800×1000 boyutuna getirilip `public/images/` altına konmuştur.
> **Katalog ve tasarım öğrencinin orijinal COACH demo mağazasını izler:** temel 16 ürün (Tabby, Brooklyn, Chelsea, Jet) orijinal projedeki
> gerçek ad, fiyat, puan, yorum sayısı, renk ve stil numaralarıyla birebir aynıdır (`server-api/data/source-products.json`); katalog gerçek
> COACH serileriyle (Rowan, Coach Originals, Coachtopia, Charter, Signature …) 102 ürüne tamamlanmıştır. Düzen, metinler ve fontlar
> (`public/fonts/`) orijinal mağazadakiyle aynıdır; logo metin logodur. Fotoğraf yoksa `AtomsProductArt` SVG çizimi yedek olarak gösterilir.

## Hedef sitenin seçim gerekçesi

- Katalog derinliği: kadın/erkek/hediye ana kategorileri, alt kategoriler, koleksiyonlar ve kampanyalar → 15+ sayfa ve gerçek filtre/sıralama/sayfalama ihtiyacı.
- Belirgin ve sade bir görsel dil (siyah-beyaz-kum paleti, serif başlıklar, büyük harf menü) → “birebir benzerlik” kriterini ölçmeyi kolaylaştırır.
- Mini sepet çekmecesi, hızlı bakış, mobil filtre paneli, çok adımlı ödeme gibi zengin modal/çekmece davranışları.

## Kurulum ve çalıştırma

Gereksinim: **Node.js 20.12+** (22 önerilir).

```bash
npm install
cp .env.example .env        # Firebase alanları boş kalırsa "demo modu" (bkz. aşağı)

# 1. terminal — Express katalog API'si (http://localhost:3001/api)
npm run api
# 2. terminal — Nuxt geliştirme sunucusu (http://localhost:3000)
npm run dev

# veya ikisi birden tek komutla:
npm start
```

| Komut | Açıklama |
| --- | --- |
| `npm run api` | Express API (port `API_PORT`, varsayılan 3001) |
| `npm run dev` | Nuxt dev sunucusu |
| `npm run build` | Üretim derlemesi (SSR) → `node .output/server/index.mjs` |
| `npm run generate` | Statik çıktı: SSG sayfaları prerender edilir, diğerleri `200.html` SPA yedeğiyle çalışır |
| `npm run typecheck` | `vue-tsc` ile strict tip kontrolü |
| `npm run lint:types` | Uygulama + API tip kontrolü |
| `npm test` | Vitest birim testleri (toplam hesaplama, doğrulayıcılar, API sorgu mantığı) |
| `npm run api:seed` | Katalog JSON'larını yeniden üretir (102 ürün, 14 kategori, 9 koleksiyon, 56 fotoğraf seti) |
| `npm run firebase:seed` | Firebase'e test kullanıcısı + örnek sipariş ekler (`.env` dolu olmalı) |

### Firebase kurulumu

1. Firebase Console → yeni proje → **Authentication → Email/Password** etkinleştir → **Firestore** oluştur.
2. Proje ayarları → Web uygulaması ekle → yapılandırma değerlerini `.env` içine yaz.
3. Güvenlik kurallarını yükle: `firebase/firestore.rules` (Console → Firestore → Rules’a yapıştır veya `firebase deploy --only firestore:rules`).
4. `SEED_USER_PASSWORD` belirle ve `npm run firebase:seed` çalıştır → `demo@coach.test` kullanıcısı ve `ORD-DEMO01` siparişi oluşur.

### Demo modu (Firebase yapılandırılmamışsa)

`.env` içindeki Firebase alanları boşsa `plugins/firebase.client.ts` aynı `UserBackend` arayüzünü uygulayan
`services/demoBackend.ts`'i kullanır: koleksiyon/belge yapısı Firestore ile birebir aynıdır, veriler tarayıcıda
`localStorage`'da tutulur, şifreler SHA-256 özeti olarak saklanır. Böylece proje `npm install` sonrası her durumda çalışır.
Demo hesabı: **demo@coach.test / Demo1234** (örnek siparişi vardır). Firebase SDK'sı yalnızca yapılandırma varsa tembel yüklenir.

Ödeme test kartı: `4242 4242 4242 4242`, ileri bir tarih, herhangi bir 3 haneli kod. Promosyon kodları: `WELCOME10`, `COACH15` (£300 üzeri).

## Klasör yapısı

```
.
├── components/
│   ├── atoms/        (18) Button, Input, Textarea, Select, Checkbox, Radio, Label, Badge, Icon, Rating,
│   │                       Price, Tag, Spinner, Skeleton, ColorSwatch, Logo, ProductImage, ProductArt
│   ├── molecules/    (20) FormField, SearchBar, ProductPrice, QuantitySelector, Breadcrumb, CartItemRow,
│   │                       ColorPicker, SortSelect, Pagination, ProductCard, ReviewItem, AddressCard,
│   │                       StepIndicator, PromoCodeForm, NewsletterForm, EmptyState, TotalsTable,
│   │                       AccordionItem, ModalShell, DrawerShell
│   └── organisms/    (20) SiteHeader, SiteFooter, MobileMenu, MiniCart, FilterPanel, ProductGrid,
│                           ProductListing, HeroCarousel, ProductRail, ProductGallery, ProductBuyBox,
│                           ReviewSection, CheckoutSummary, LoginForm, LoginModal, QuickViewModal,
│                           AddressForm, AddressModal, ToastStack, AccountNav
├── layouts/          (4)  default, auth, checkout, account   ← Atomic Design "template" katmanı
├── pages/            (29) bkz. sayfa tablosu
├── stores/           (8)  ui, auth, cart, favorites, catalog, addresses, checkout, orders
├── composables/      (9)  useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast,
│                           useBackend, useBreakpoint, usePageSeo
├── middleware/       (4)  auth, guest, cart-not-empty, checkout-step
├── types/                 index.ts (40+ tip/arayüz), backend.ts
├── utils/                 api.ts (tipli $fetch), format.ts, totals.ts, validators.ts, navigation.ts
├── services/              firebaseBackend.ts, demoBackend.ts
├── plugins/               firebase.client.ts
├── server-api/            Express uygulaması (src/), JSON verileri (data/), betikler (scripts/)
├── public/images/         ürün (101) ve banner fotoğrafları
├── firebase/              firestore.rules
├── tests/                 Vitest birim testleri
├── nuxt.config.ts         routeRules (render modları), runtimeConfig
├── AGENTS.md              yapay zeka ajanı kural dosyası
├── AI-LOG.md              yapay zeka kullanım günlüğü
└── .env.example
```

**Atomic Design kuralları** (AGENTS.md'de ayrıntılı): atomlar başka bileşen içermez ve store/API kullanmaz;
molecule'ler yalnızca prop/emit ile çalışır; organism'ler composable/store kullanabilir; layout'lar veri çekmez;
sayfalar `useAsyncData` ile veri çeker. Bağımlılık yönü yalnızca yukarı doğrudur.

## Render stratejisi (sayfa → mod)

`nuxt.config.ts → routeRules` içinde tanımlıdır.

| Mod | Rotalar | Gerekçe |
| --- | --- | --- |
| **SSR** (7) | `/`, `/shop/:slug`, `/product/:id`, `/search`, `/brand/:slug`, `/campaign/:slug`, `/stores` | SEO + hızlı ilk boya gerekir; katalog/fiyat/stok sık değişir, build anında donmamalı. |
| **SSG** (6) | `/about`, `/help`, `/contact`, `/privacy`, `/returns`, `/terms` | İçerik nadiren değişir; build sırasında HTML üretilir. API'ye bağımlı değildir (SSS verisi build anında yerel JSON'dan okunur) → `nuxt generate` API kapalıyken de başarılı. |
| **CSR** (`ssr:false`) | `/cart`, `/checkout/**`, `/order/:id`, `/account/**`, `/login`, `/register`, `/forgot-password` | Kullanıcıya özel, giriş gerektiren veya tarayıcı durumuna (localStorage/Firebase oturumu) bağlı içerik; SEO gerekmez, sunucuda render etmek hidrasyon uyuşmazlığı riskini artırır. |

**Hidrasyon:** SSR sayfalarında kullanıcıya özel durum (sepet sayısı, favori kalpleri, “Hi, Elif”) sunucuda boş render edilir;
`plugins/firebase.client.ts` bu durumu ancak `app:suspense:resolve` kancasından **sonra** store'lara yazar. Böylece konsol temizdir.

Tüm herkese açık sayfalarda `useSeoMeta` (başlık, açıklama, Open Graph) vardır (`composables/usePageSeo.ts`); ürün sayfasında ayrıca JSON-LD `Product` şeması.

## Sayfa listesi (29 `.vue` dosyası)

| Grup | Rota | Dosya |
| --- | --- | --- |
| Alışveriş | Ana sayfa | `pages/index.vue` |
| | Kategori listeleme (filtre, sıralama, sayfalama) | `pages/shop/[slug].vue` |
| | Arama sonuçları | `pages/search.vue` |
| | Ürün detay (galeri, varyant, yorumlar, benzer ürünler) | `pages/product/[id].vue` |
| | Marka / koleksiyon | `pages/brand/[slug].vue` |
| | Kampanya / indirim | `pages/campaign/[slug].vue` |
| | Mağaza bulucu | `pages/stores.vue` |
| Satın alma | Sepet | `pages/cart.vue` |
| | Ödeme (iç içe: adres → kargo → ödeme) | `pages/checkout.vue`, `pages/checkout/index.vue`, `shipping.vue`, `payment.vue` |
| | Sipariş onayı | `pages/order/[id].vue` |
| Kimlik | Giriş · Kayıt · Şifre sıfırlama | `pages/login.vue`, `register.vue`, `forgot-password.vue` |
| Hesap (iç içe) | Profilim · Siparişlerim (liste + detay) · Adreslerim · Favorilerim · Yorumlarım | `pages/account.vue` + `pages/account/index.vue`, `orders/index.vue`, `orders/[id].vue`, `addresses.vue`, `favorites.vue`, `reviews.vue` |
| Bilgilendirme | Hakkımızda · SSS · İletişim · Gizlilik · İade · Kullanım koşulları | `pages/about.vue`, `help.vue`, `contact.vue`, `privacy.vue`, `returns.vue`, `terms.vue` |
| Sistem | 404 + genel hata | `error.vue` (statusCode'a göre iki ayrı görünüm) |

**Modal / çekmeceler:** mini sepet (`MiniCart`), mobil menü (`MobileMenu`), mobil filtre paneli (`ProductListing` içinde `DrawerShell`),
adres ekle/düzenle (`AddressModal`), giriş modalı (`LoginModal`), hızlı ürün önizleme (`QuickViewModal`), bildirim (`ToastStack`).

**Dinamik / iç içe rotalar:** `shop/[slug]`, `product/[id]`, `brand/[slug]`, `campaign/[slug]`, `order/[id]`, `account/orders/[id]`; iç içe: `checkout/*`, `account/*`.

## Veri katmanı

### Express API (`server-api/`, json-server kullanılmadı)

Tüm yanıtlar `ApiResponse<T>` biçimindedir: `{ ok: true, data }` veya `{ ok: false, error: { code, message, status } }`. CORS açıktır.

| # | Uç | Not |
| --- | --- | --- |
| 1 | `GET /api/health` | |
| 2 | `GET /api/products` | `q, category, brand, campaign, color, material, minPrice, maxPrice, onSale, sort, page, limit` + facet'ler |
| 3 | `GET /api/products/:id` | 404 |
| 4 | `GET /api/products/:id/related` | |
| 5 | `GET /api/products/:id/reviews` | örnek yorumlar |
| 6 | `GET /api/categories` | ürün sayısıyla |
| 7 | `GET /api/categories/:slug` | üst/alt kategoriler |
| 8 | `GET /api/brands` | |
| 9 | `GET /api/brands/:slug` | |
| 10 | `GET /api/campaigns` | |
| 11 | `GET /api/campaigns/:slug` | |
| 12 | `GET /api/banners` | |
| 13 | `GET /api/search` | `q` zorunlu + filtre/sıralama/sayfalama |
| 14 | `GET /api/search/suggestions?q=` | arama önerileri |
| 15 | `GET /api/recommendations` | |
| 16 | `GET /api/shipping-methods` | |
| 17 | `GET /api/stores?city=` | |
| 18 | `GET /api/faq` | |
| 19 | `GET /api/promo/:code` | promosyon doğrulama |

Hatalar: geçersiz parametre → `400 BAD_QUERY`, bulunamadı → `404 NOT_FOUND`, beklenmeyen → `500 INTERNAL`.
Katalog: 102 ürün (çanta, crossbody, cüzdan, ayakkabı, ready-to-wear, aksesuar, parfüm), 14 kategori, 9 koleksiyon (“marka”: Tabby, Brooklyn, Chelsea, Jet, Rowan, Coach Originals, Coachtopia, Charter, Signature), 4 kampanya, ~300 örnek yorum — `server-api/scripts/generate-data.ts` ile deterministik üretilir. Her renk varyantının kendi fotoğraf seti vardır; renk seçilince galeri değişir, ürün kartında fare üzerine gelince ikinci fotoğraf gösterilir.

### Firebase

Koleksiyonlar (6): `users/{uid}`, `carts/{uid}`, `favorites/{uid}`, `addresses/{id}` (userId alanı), `orders/{id}` (userId alanı), `reviews/{id}` (userId + productId).
Güvenlik kuralları: `firebase/firestore.rules` — kullanıcı yalnızca kendi verisine erişir; siparişler oluşturulduktan sonra değiştirilemez; yorumlar herkese açık okunur.
Misafir sepeti/favorileri `localStorage`'da tutulur ve girişte Firestore'dakilerle **birleştirilir**.

## Asgari gereksinim karşılama tablosu

| Gereksinim | Asgari | Projede |
| --- | --- | --- |
| Sayfa | 15 | 29 |
| Layout/template | 4 | 4 |
| Atom / Molecule / Organism | 15 / 12 / 8 | 18 / 20 / 20 |
| Pinia store | 5 | 8 |
| Composable | 6 | 9 |
| Route middleware | 3 | 4 |
| Dinamik / iç içe rota | 4 | 6 dinamik + 2 iç içe grup |
| Express endpoint | 12 (2'si filtre/sıralama/sayfalama) | 19 (`/products`, `/search`) |
| Firebase koleksiyonu | 4 | 6 |
| Ürün / kategori / marka | 100 / 10 / 8 | 102 / 14 / 9 |
| Render dağılımı | SSR 6 · SSG 4 · CSR 2 | SSR 7 · SSG 6 · CSR 7 grup |
| TypeScript tip/arayüz | 12 | 40+ (`types/index.ts`) |
| Responsive kırılım | 3 | < 768 · 768–1023 · ≥ 1024 |
| Form doğrulama | 4 | 9 (giriş, kayıt, şifre sıfırlama, adres, ödeme, profil, iletişim, yorum, bülten) |
| Git commit | 50 | **Karşılanmadı.** Proje yerelde geliştirilip GitHub'a sonradan toplu yüklendi |

Bonus: Vitest birim testleri (12 test), erişilebilirlik (aria etiketleri, odak halkaları, klavye ile ESC/menü, “Skip to content”).

## Bilinen eksikler

- Elimizdeki fotoğraf sayısı (56 set) ürün sayısından az olduğu için bazı fotoğraflar birden fazla üründe tekrar kullanılır.
- Temel 16 ürün dışındaki ürünlerin adları gerçek COACH serilerinden türetilmiştir; fiyat/puanları temsilîdir.
- Firebase modu gerçek bir Firebase projesinde elle denendi (kayıt, sepet birleştirme, adres, favori, yorum, misafir ve üye siparişi, güvenlik kuralları). Depoda `.env` olmadığı için temiz kurulum demo modunda açılır; kendi projenizi bağlamak için “Firebase kurulumu” adımlarını izleyin. Şifre sıfırlama e-postası denenmedi.
- Gerçek e-posta gönderimi (sipariş onayı, iletişim formu) simülasyondur; şifre sıfırlama Firebase modunda gerçek e-posta gönderir.
- Ürün varyantlarında beden seçimi yoktur (yalnızca renk).
- Lighthouse ölçümü ve canlı yayın (deploy) yapılmadı.
- Git geçmişi 50 commit asgarisinin altındadır (yukarıdaki tablo).
- Demo videosu 7,5 dakikadır. Gerçek siteyle yan yana karşılaştırma ve gerçek Firebase bölümü ekran görüntüleriyle, diğer akışlar demo modunda ekran kaydıyla gösterilir.
