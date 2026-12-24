<script setup lang="ts">
/** Organism: hızlı ürün önizleme modalı */
import type { Product } from '~/types'
const ui = useUiStore()
const product = ref<Product | null>(null)
const error = ref(false)
const variantImage = ref<string | null>(null)
watch(() => ui.quickViewId, async (id) => {
  product.value = null; error.value = false; variantImage.value = null
  if (!id) return
  try { product.value = await apiFetch<Product>(`/products/${id}`) } catch { error.value = true }
})
const onVariant = (vid: string): void => {
  const v = product.value?.variants.find((x) => x.id === vid)
  variantImage.value = v?.images[0] ?? null
}
</script>

<template>
  <MoleculesModalShell :open="ui.modal === 'quickView'" title="Quick View" wide @close="ui.closeModal()">
    <div v-if="!product && !error" class="qv__loading"><AtomsSpinner /></div>
    <MoleculesEmptyState v-else-if="error" title="Could not load this product" />
    <div v-else-if="product" class="qv">
      <div class="qv__img"><AtomsProductImage :src="variantImage ?? product.images[0] ?? ''" :alt="product.name" eager /></div>
      <OrganismsProductBuyBox :product="product" compact @variant="onVariant" />
    </div>
  </MoleculesModalShell>
</template>

<style scoped>
.qv { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
.qv__img { aspect-ratio: 4/5; }
.qv__loading { display: grid; place-items: center; min-height: 300px; }
@media (max-width: 767px) { .qv { grid-template-columns: 1fr; } .qv__img { max-height: 280px; } }
</style>
