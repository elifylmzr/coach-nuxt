<script setup lang="ts">
/** Favorilerim — id'ler Firestore `favorites` belgesinde, ürün bilgisi Express API'den */
import type { Product } from '~/types'
useSeoMeta({ title: 'Wishlist' })
const favorites = useFavoritesStore()
const ids = computed(() => favorites.ids.join(','))
const { data, status } = useAsyncData(() => `favs:${ids.value}`, async () => {
  const res = await Promise.allSettled(favorites.ids.map((id) => apiFetch<Product>(`/products/${id}`)))
  return res.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))
}, { server: false, watch: [ids] })
</script>

<template>
  <div>
    <h2>Wishlist <span class="muted">({{ favorites.count }})</span></h2>
    <MoleculesEmptyState v-if="!favorites.count" icon="heart" title="Your wishlist is empty" text="Tap the heart on any product to save it here." action-label="Discover new arrivals" action-to="/campaign/new-arrivals" />
    <AtomsSpinner v-else-if="status === 'pending' && !data" />
    <OrganismsProductGrid v-else-if="data" :products="data" :columns="3" />
  </div>
</template>
