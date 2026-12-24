# AGENTS.md — Yapay zeka kodlama ajanı kuralları

Bu dosya, projede çalışan yapay zeka ajanlarının (Claude, Cursor, Copilot, Codex…) uyması gereken kuralları tanımlar.
Ajan, değişiklik önermeden önce bu dosyayı okumalıdır.

## Proje
COACH UK e-ticaret ön yüz klonu (eğitim amaçlı). Hedef: düzen, renk, tipografi ve davranışta hedef siteye benzerlik.

## Teknoloji yığını (değiştirilemez)
- Nuxt 3, Vue 3 Composition API — **her bileşen `<script setup lang="ts">`**. Options API yasak.
- TypeScript `strict: true` + `noUncheckedIndexedAccess`. **Açık `any` yasak**; bilinmeyen veri `unknown` alınıp daraltılır.
- Pinia (setup store sözdizimi), Nuxt dosya tabanlı rotalar, `routeRules` ile render modu.
- Katalog verisi: `server-api/` altındaki **Express** uygulaması + `data/*.json`. json-server vb. hazır araç kullanma.
- Kullanıcıya özel veri: Firebase Auth + Firestore; erişim yalnızca `UserBackend` arayüzü (`types/backend.ts`) üzerinden.
- Harici UI kütüphanesi, CSS framework'ü veya ikon paketi ekleme. Stil: bileşen içi `<style scoped>` + `assets/css/main.css` tokenları.

## Atomic Design kuralları
| Katman | Klasör | Kural |
| --- | --- | --- |
| Atom | `components/atoms` | Başka proje bileşeni içe aktarmaz/kullanmaz. Store, API, composable (iş mantığı) yok. |
| Molecule | `components/molecules` | Yalnızca atom kullanır; yalnızca prop/emit/v-model ile çalışır; **store'a erişmez**. |
| Organism | `components/organisms` | Atom/molecule/organism kullanabilir; store ve composable kullanabilir. |
| Template | `layouts/` | Yalnızca yerleşim + slot; **veri çekmez**. |
| Page | `pages/` | Veriyi `useAsyncData`/`apiFetch` ile çeker, organism'leri birleştirir. |

Bağımlılık yönü yalnızca yukarı doğrudur (atom → molecule → organism → page). Bileşenler otomatik
içe aktarılır ve klasör önekiyle çağrılır: `<AtomsButton>`, `<MoleculesFormField>`, `<OrganismsSiteHeader>`.

## İsimlendirme
- Bileşen dosyaları PascalCase (`ProductCard.vue`), composable'lar `useX.ts`, store'lar `useXStore` (dosya: küçük harf).
- Tipler `types/index.ts` içinde merkezi; yeni tipi oraya ekle, bileşen içinde tip çoğaltma.
- Para birimi her yerde **peni cinsinden tamsayı** (`Money`); biçimlendirme yalnızca `formatMoney()` ile.
- Arayüz metinleri İngilizce (hedef site İngiltere), kod yorumları Türkçe.

## Render ve hidrasyon
- Yeni sayfa eklerken `nuxt.config.ts → routeRules` içinde modunu seç ve README'deki tabloyu güncelle.
- SSR sayfalarında `Date.now()`, `Math.random()`, `window`, `localStorage` gibi istemciye özgü değerleri render sırasında kullanma; `onMounted` içine al.
- Kullanıcıya özel durum store'lara yalnızca `plugins/firebase.client.ts` üzerinden ve hidrasyon bittikten sonra yazılır.
- Her veri çeken sayfada yükleniyor (skeleton/spinner), hata ve boş durum ekranı olmalı.
- Herkese açık sayfalarda `usePageSeo` / `useSeoMeta` zorunlu.

## Yapılmaması gerekenler
- Hedef sitenin API'lerine istek atma (scraping yasak). Tasarım referansı öğrencinin orijinal demo mağazasıdır; fontlar `public/fonts/`'tan gelir.
  Ürün fotoğrafları (hocanın izniyle) yalnızca `public/images/` altındaki hazır dosyalardan kullanılır; yeni görsel indirme.
- API anahtarı, Firebase yapılandırması veya kişisel veriyi koda/sohbete yazma; yalnızca `.env` + `runtimeConfig`.
- Uydurma paket/API kullanma: kullandığın her fonksiyonun ilgili paketin sürümünde var olduğunu doğrula.
- Test etmeden commit önerme. Tek seferde devasa değişiklik yerine küçük, anlamlı adımlar.
- `firestore.rules`'u gevşetme (ör. `allow read, write: if true`).

## Doğrulama komutları (her değişiklikten sonra)
```bash
npm run lint:types   # nuxt typecheck + API tsc
npm test             # vitest
npm run build        # SSR derlemesi
npm run generate     # SSG sayfaları prerender
```
Tarayıcı konsolu temiz olmalı (hidrasyon uyarısı dahil).
