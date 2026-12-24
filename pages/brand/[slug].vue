<script setup lang="ts">
/** Marka / koleksiyon sayfası — SSR, dinamik rota. */
import type { Brand } from '~/types'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: brand } = await useAsyncData(() => `brand:${slug.value}`, () => apiFetch<Brand>(`/brands/${slug.value}`), { watch: [slug] })
if (!brand.value) throw createError({ statusCode: 404, statusMessage: 'Collection not found', fatal: true })
const { data, status, error, refresh, setFilter, clearFilters, activeFilterCount } = useProducts('brand', () => ({ brand: slug.value }))
usePageSeo({ title: () => `${brand.value?.name} Collection`, description: () => brand.value?.description ?? '' })
</script>

<template>
  <div>
    <section v-if="brand" class="bh" :style="{ background: brand.heroColor }">
      <div class="container bh__inner">
        <p class="eyebrow">The Collection</p>
        <h1>{{ brand.name }}</h1>
        <p class="bh__tag">{{ brand.tagline }}</p>
        <p class="bh__desc">{{ brand.description }}</p>
      </div>
    </section>
    <div class="container">
      <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Collections' }, { label: brand?.name ?? '' }]" />
      <OrganismsProductListing :result="data" :status="status" :error="error" hide-brand :active-filter-count="activeFilterCount" @filter="setFilter" @clear="clearFilters" @retry="refresh()" />
    </div>
  </div>
</template>

<style scoped>
.bh { color: #fff; }
.bh__inner { padding: clamp(48px, 8vw, 96px) var(--gutter); }
.bh__tag { font-family: var(--serif); font-size: 20px; font-style: italic; }
.bh__desc { max-width: 520px; opacity: .85; }
</style>
