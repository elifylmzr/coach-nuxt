<script setup lang="ts">
/** Ana sayfa — SSR. Orijinal mağazanın bölüm sırası: hero, stil kutuları, yeni ürünler, Tabby bandı, Tabby ailesi. */
import type { Banner, ProductListResult } from '~/types'
usePageSeo({ title: () => 'Quiet luxury, made for every day', description: () => 'COACH demo store: Tabby, Brooklyn, Chelsea and Jet shoulder bags, crossbodies and more.' })

const { data, status, error, refresh } = await useAsyncData('home', async () => {
  const [banners, newIn, tabby] = await Promise.all([
    apiFetch<Banner[]>('/banners'),
    apiFetch<ProductListResult>('/products', { sort: 'newest', limit: 8 }),
    apiFetch<ProductListResult>('/products', { brand: 'tabby', sort: 'newest', limit: 3 }),
  ])
  return { banners, newIn: newIn.items, tabby: tabby.items }
})
const styles = [
  { label: 'Shoulder Bags', to: '/shop/women-bags', image: '/images/products/tabby20-b-0.jpg', dark: true },
  { label: 'The Tabby Edit', to: '/brand/tabby', image: '/images/products/chelsea-26-0.jpg', dark: false },
  { label: 'Crossbody', to: '/shop/women-crossbody', image: '/images/products/chain-xbody-0.jpg', dark: false },
  { label: 'New Arrivals', to: '/campaign/new-arrivals', image: '/images/products/chelsea-30-0.jpg', dark: false },
]
</script>

<template>
  <div>
    <div v-if="status === 'pending' && !data" class="container home__skel"><AtomsSkeleton height="520px" /></div>
    <div v-else-if="error && !data" class="container"><MoleculesEmptyState title="We couldn’t load the homepage" :text="error.statusMessage" action-label="Try again" @action="refresh()" /></div>
    <template v-else-if="data">
      <OrganismsHeroCarousel :banners="data.banners" />

      <section class="section container">
        <div class="section-head"><h2>Shop by style</h2><NuxtLink to="/shop/women-bags">View all</NuxtLink></div>
        <ul class="tiles">
          <li v-for="t in styles" :key="t.to">
            <NuxtLink :to="t.to" class="tile"><AtomsProductImage :src="t.image" :alt="t.label" /><span :class="['tile__label', { 'tile__label--dark': t.dark }]">{{ t.label }}</span></NuxtLink>
          </li>
        </ul>
      </section>

      <section class="section container">
        <div class="section-head"><h2>New &amp; noteworthy</h2><NuxtLink to="/campaign/new-arrivals">Shop new arrivals</NuxtLink></div>
        <OrganismsProductGrid :products="data.newIn" :columns="4" />
      </section>

      <section class="icon">
        <div class="icon__text">
          <p class="eyebrow">The Tabby collection</p>
          <h2>An icon,<br>reimagined.</h2>
          <p>Soft leather, signature hardware and a shape that has become a COACH signature. Explore the Tabby family.</p>
          <NuxtLink to="/brand/tabby" class="icon__cta">Explore Tabby</NuxtLink>
        </div>
        <div class="icon__img"><AtomsProductImage src="/images/products/tabby26-black-0.jpg" alt="Tabby Shoulder Bag 26" /></div>
      </section>

      <section class="section container">
        <div class="section-head"><h2>The Tabby family</h2><NuxtLink to="/brand/tabby">Shop all Tabby</NuxtLink></div>
        <OrganismsProductGrid :products="data.tabby" :columns="3" />
      </section>
    </template>
  </div>
</template>

<style scoped>
.home__skel { padding-top: 16px; }
.tiles { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.tile { position: relative; display: block; aspect-ratio: 4/5; overflow: hidden; }
.tile :deep(img) { transition: transform .6s var(--ease); }
.tile:hover :deep(img) { transform: scale(1.03); }
.tile__label { position: absolute; left: 14px; bottom: 14px; background: var(--paper); padding: 8px 12px; font-family: var(--extended); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; }
.tile__label--dark { background: var(--ink); color: var(--paper); }
.icon { display: grid; grid-template-columns: 1fr 1fr; min-height: 640px; margin: 24px 0; }
.icon__text { background: var(--ink); color: var(--paper); display: flex; flex-direction: column; justify-content: center; padding: 48px clamp(24px, 6vw, 90px); }
.icon__text h2 { font-size: clamp(36px, 4.6vw, 64px); line-height: 1; margin: 16px 0 20px; }
.icon__text p:not(.eyebrow) { color: #cfcac2; max-width: 360px; }
.icon__cta { align-self: flex-start; margin-top: 18px; padding: 14px 24px; border: 1px solid var(--paper); font-family: var(--extended); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.icon__img { position: relative; background: var(--photo); }
.icon__img :deep(.pimg) { position: absolute; inset: 0; }
@media (max-width: 1023px) { .tiles { grid-template-columns: repeat(2, 1fr); } }
@media (max-width: 767px) { .icon { grid-template-columns: 1fr; } .icon__img { min-height: 360px; } }
</style>
