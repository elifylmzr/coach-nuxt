<script setup lang="ts">
/** Organism: ürün kartı ızgarası; favori ve hızlı bakış store'larına bağlıdır */
import type { Product } from '~/types'
withDefaults(defineProps<{ products: Pick<Product, 'id' | 'name' | 'price' | 'compareAtPrice' | 'art' | 'images' | 'brandName' | 'rating' | 'reviewCount' | 'isNew' | 'isBestSeller' | 'variants'>[]; columns?: 3 | 4 }>(), { columns: 4 })
const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const toggle = async (id: string, name: string): Promise<void> => {
  const added = await favorites.toggle(id)
  toast.success(added ? `${name} added to your wishlist` : `${name} removed from your wishlist`)
}
</script>

<template>
  <ul :class="['pgrid', `pgrid--${columns}`]">
    <li v-for="p in products" :key="p.id">
      <MoleculesProductCard :product="p" :favorite="favorites.has(p.id)" @toggle-favorite="toggle(p.id, p.name)" @quick-view="ui.openQuickView(p.id)" />
    </li>
  </ul>
</template>

<style scoped>
.pgrid { list-style: none; margin: 0; padding: 0; display: grid; gap: 28px 10px; grid-template-columns: repeat(2, 1fr); }
@media (min-width: 768px) { .pgrid { grid-template-columns: repeat(3, 1fr); gap: 36px 12px; } }
@media (min-width: 1024px) { .pgrid--4 { grid-template-columns: repeat(4, 1fr); } }
</style>
