<script setup lang="ts">
/** Mağaza bulucu — SSR. Şehre göre filtre API parametresiyle yapılır. */
import type { ShopLocation } from '~/types'
const route = useRoute()
const city = computed(() => (typeof route.query.city === 'string' ? route.query.city : ''))
const { data, status, error, refresh } = await useAsyncData(() => `stores:${city.value}`, () => apiFetch<ShopLocation[]>('/stores', { city: city.value }), { watch: [city] })
usePageSeo({ title: () => 'Store Locator', description: () => 'Find a COACH store near you (demo data).' })
const term = ref(city.value)
</script>

<template>
  <div class="container">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Store Locator' }]" />
    <h1>Find a Store</h1>
    <form class="sl" @submit.prevent="navigateTo({ query: term ? { city: term } : {} })">
      <label for="city" class="sr-only">City</label>
      <AtomsInput id="city" v-model="term" placeholder="Enter a town or city" />
      <AtomsButton type="submit">Search</AtomsButton>
    </form>
    <AtomsSpinner v-if="status === 'pending' && !data" />
    <MoleculesEmptyState v-else-if="error" title="Store list unavailable" action-label="Try again" @action="refresh()" />
    <MoleculesEmptyState v-else-if="data && !data.length" icon="pin" title="No stores found" :text="`We have no stores in “${city}” yet.`" />
    <ul v-else class="sl__list">
      <li v-for="s in data" :key="s.id">
        <h3>{{ s.name }}</h3>
        <p>{{ s.address }}</p>
        <p class="muted">{{ s.hours }}</p>
        <p>{{ s.phone }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.sl { display: flex; gap: 8px; max-width: 520px; margin: 8px 0 32px; }
.sl__list { list-style: none; padding: 0; display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); }
.sl__list li { border: 1px solid var(--line); padding: 20px; font-size: 14px; }
.sl__list p { margin: 4px 0; }
</style>
