<script setup lang="ts">
/** Kategori listeleme — SSR, dinamik rota. Filtre/sıralama/sayfalama URL'de. */
import type { Category } from '~/types'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: category } = await useAsyncData(() => `cat:${slug.value}`, () => apiFetch<Category & { children: Category[]; parent: Category | null }>(`/categories/${slug.value}`), { watch: [slug] })
if (!category.value) throw createError({ statusCode: 404, statusMessage: 'Category not found', fatal: true })
const { data, status, error, refresh, setFilter, clearFilters, activeFilterCount } = useProducts('cat', () => ({ category: slug.value }))
const crumbs = computed(() => [{ label: 'Home', to: '/' }, ...(category.value?.parent ? [{ label: category.value.parent.name, to: `/shop/${category.value.parent.slug}` }] : []), { label: category.value?.name ?? '' }])
const title = computed(() => category.value?.name ?? '')
usePageSeo({ title: () => title.value, description: () => category.value?.description ?? '' })
</script>

<template>
  <div class="container">
    <MoleculesBreadcrumb :items="crumbs" />
    <header class="lh">
      <p class="eyebrow muted">{{ category?.parent ? category.parent.name : 'The collection' }}</p>
      <h1>{{ title }}</h1>
      <ul v-if="category?.children.length" class="lh__subs">
        <li v-for="c in category.children" :key="c.slug"><NuxtLink :to="`/shop/${c.slug}`">{{ c.name }}</NuxtLink></li>
      </ul>
    </header>
    <OrganismsProductListing :result="data" :status="status" :error="error" :active-filter-count="activeFilterCount" @filter="setFilter" @clear="clearFilters" @retry="refresh()" />
  </div>
</template>

<style scoped>
.lh { padding: 8px 0 28px; }
.lh h1 { font-size: clamp(36px, 4vw, 56px); margin: 10px 0 0; }
.lh__subs { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 16px 0 0; }
.lh__subs a { display: block; padding: 8px 16px; border: 1px solid var(--line); font-size: 13px; }
.lh__subs a:hover { border-color: var(--ink); }
</style>
