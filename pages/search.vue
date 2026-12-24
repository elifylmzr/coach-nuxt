<script setup lang="ts">
/** Arama sonuçları — SSR. */
const route = useRoute()
const q = computed(() => (typeof route.query.q === 'string' ? route.query.q : ''))
const { data, status, error, refresh, setFilter, clearFilters, activeFilterCount } = useProducts('search', () => ({ q: q.value || undefined }), '/products')
usePageSeo({ title: () => (q.value ? `Search results for “${q.value}”` : 'Search'), description: () => `Search results for ${q.value} at the COACH UK demo store.` })
useSeoMeta({ robots: 'noindex, follow' })
const term = ref(q.value)
watch(q, (v) => { term.value = v })
const submit = async (): Promise<void> => { await navigateTo({ path: '/search', query: { q: term.value } }) }
</script>

<template>
  <div class="container">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Search' }]" />
    <h1>{{ q ? `Results for “${q}”` : 'Search' }}</h1>
    <form class="srch" role="search" @submit.prevent="submit">
      <label for="search-page" class="sr-only">Search the store</label>
      <AtomsInput id="search-page" v-model="term" type="search" placeholder="What are you looking for?" />
      <AtomsButton type="submit">Search</AtomsButton>
    </form>
    <MoleculesEmptyState v-if="!q" icon="search" title="Start typing to search" text="Try “Tabby”, “Brooklyn” or “crossbody”." />
    <OrganismsProductListing v-else :result="data" :status="status" :error="error" :active-filter-count="activeFilterCount" @filter="setFilter" @clear="clearFilters" @retry="refresh()" />
  </div>
</template>

<style scoped>
.srch { display: flex; gap: 8px; max-width: 560px; margin: 8px 0 24px; }
</style>
