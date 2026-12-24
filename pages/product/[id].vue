<script setup lang="ts">
/** Ürün detay — SSR, dinamik rota. Galeri, varyant, yorumlar, benzer ürünler. */
import type { Product, SeedReview } from '~/types'
const route = useRoute()
const id = computed(() => String(route.params.id))
const { data, error } = await useAsyncData(() => `product:${id.value}`, async () => {
  const [product, related, reviews] = await Promise.all([
    apiFetch<Product>(`/products/${id.value}`),
    apiFetch<Product[]>(`/products/${id.value}/related`),
    apiFetch<SeedReview[]>(`/products/${id.value}/reviews`),
  ])
  return { product, related, reviews }
}, { watch: [id] })
if (error.value?.statusCode === 404 || (!data.value && !error.value)) throw createError({ statusCode: 404, statusMessage: 'Product not found', fatal: true })
if (error.value) throw createError({ statusCode: error.value.statusCode, statusMessage: error.value.statusMessage, fatal: true })

const product = computed(() => data.value?.product as Product)
// Renk varyantı değişince galeri o rengin fotoğraflarına geçer
const images = ref(product.value.images)
const onVariant = (vid: string): void => {
  const v = product.value.variants.find((x) => x.id === vid)
  if (v?.images.length) images.value = v.images
}
const crumbs = computed(() => [{ label: 'Home', to: '/' }, ...product.value.categoryPath.map((label, i, arr) => ({ label, to: i === arr.length - 1 ? `/shop/${product.value.categorySlug}` : `/shop/${label.toLowerCase()}` })), { label: product.value.name }])
usePageSeo({ title: () => product.value.name, description: () => product.value.description })
useHead({ script: [{ type: 'application/ld+json', innerHTML: () => JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: product.value.name, sku: product.value.sku, offers: { '@type': 'Offer', priceCurrency: 'GBP', price: (product.value.price / 100).toFixed(2) } }) }] })
onMounted(() => useCatalogStore().markViewed(product.value))
</script>

<template>
  <div v-if="data">
    <div class="container">
      <MoleculesBreadcrumb :items="crumbs" />
      <div class="pdp">
        <OrganismsProductGallery :images="images" :name="product.name" />
        <OrganismsProductBuyBox :product="product" @variant="onVariant" />
      </div>
      <OrganismsReviewSection :product-id="product.id" :seed="data.reviews" />
    </div>
    <OrganismsProductRail title="You May Also Like" :products="data.related" />
  </div>
</template>

<style scoped>
.pdp { display: grid; grid-template-columns: 1.3fr 1fr; gap: clamp(24px, 4vw, 64px); align-items: start; padding-bottom: 32px; }
@media (max-width: 1023px) { .pdp { grid-template-columns: 1fr; } }
</style>
