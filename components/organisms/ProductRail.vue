<script setup lang="ts">
/** Organism: yatay kaydırmalı ürün şeridi (benzer ürünler, çok satanlar, son görüntülenenler) */
import type { Product } from '~/types'
defineProps<{ title: string; products: Pick<Product, 'id' | 'name' | 'price' | 'compareAtPrice' | 'art' | 'images' | 'brandName' | 'rating' | 'reviewCount' | 'isNew' | 'isBestSeller' | 'variants'>[]; link?: string }>()
const favorites = useFavoritesStore()
const ui = useUiStore()
const track = ref<HTMLElement | null>(null)
const scroll = (dir: 1 | -1): void => { track.value?.scrollBy({ left: dir * track.value.clientWidth * 0.8, behavior: 'smooth' }) }
</script>

<template>
  <section v-if="products.length" class="pr section">
    <div class="container">
      <div class="section-head">
        <h2>{{ title }}</h2>
        <div class="pr__nav">
          <NuxtLink v-if="link" :to="link">Shop all</NuxtLink>
          <button type="button" aria-label="Scroll left" @click="scroll(-1)"><AtomsIcon name="chevron-left" /></button>
          <button type="button" aria-label="Scroll right" @click="scroll(1)"><AtomsIcon name="chevron-right" /></button>
        </div>
      </div>
      <ul ref="track" class="pr__track">
        <li v-for="p in products" :key="p.id">
          <MoleculesProductCard :product="p" :favorite="favorites.has(p.id)" @toggle-favorite="favorites.toggle(p.id)" @quick-view="ui.openQuickView(p.id)" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.pr__nav { display: flex; align-items: center; gap: 12px; }
.pr__nav button { width: 36px; height: 36px; border: 1px solid var(--line); display: grid; place-items: center; }
.pr__track { list-style: none; margin: 0; padding: 0 0 8px; display: grid; grid-auto-flow: column; grid-auto-columns: calc((100% - 48px) / 4); gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none; }
.pr__track li { scroll-snap-align: start; }
@media (max-width: 1023px) { .pr__track { grid-auto-columns: calc((100% - 16px) / 2.4); } }
@media (max-width: 767px) { .pr__track { grid-auto-columns: 62%; } .pr__nav button { display: none; } }
</style>
