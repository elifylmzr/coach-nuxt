<script setup lang="ts">
/** Organism: listeleme gövdesi — araç çubuğu, aktif filtreler, filtre paneli, ızgara, sayfalama, durum ekranları */
import type { ProductListResult } from '~/types'
const props = withDefaults(defineProps<{ result: ProductListResult | null | undefined; status: string; error: unknown; activeFilterCount: number; hideBrand?: boolean }>(), { hideBrand: false })
const emit = defineEmits<{ filter: [patch: Record<string, string | undefined>]; clear: []; retry: [] }>()
const route = useRoute()
const ui = useUiStore()
const sel = computed(() => ({
  style: route.query.style as string | undefined, brand: route.query.brand as string | undefined,
  color: route.query.color as string | undefined, material: route.query.material as string | undefined,
  minPrice: route.query.minPrice as string | undefined, maxPrice: route.query.maxPrice as string | undefined, onSale: route.query.onSale as string | undefined,
}))
const sort = computed({ get: () => (route.query.sort as string | undefined) ?? 'featured', set: (v: string) => emit('filter', { sort: v === 'featured' ? undefined : v }) })
const chips = computed(() => {
  const c: { label: string; patch: Record<string, undefined> }[] = []
  if (sel.value.style) c.push({ label: props.result?.facets.styles.find((f) => f.value === sel.value.style)?.label ?? sel.value.style, patch: { style: undefined } })
  if (sel.value.brand) c.push({ label: props.result?.facets.brands.find((f) => f.value === sel.value.brand)?.label ?? sel.value.brand, patch: { brand: undefined } })
  if (sel.value.color) c.push({ label: sel.value.color, patch: { color: undefined } })
  if (sel.value.material) c.push({ label: sel.value.material, patch: { material: undefined } })
  if (sel.value.minPrice) c.push({ label: `£${sel.value.minPrice}–£${sel.value.maxPrice}`, patch: { minPrice: undefined, maxPrice: undefined } as Record<string, undefined> })
  if (sel.value.onSale) c.push({ label: 'Sale', patch: { onSale: undefined } })
  return c
})
const goPage = (p: number): void => { emit('filter', { page: String(p) }); if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' }) }
// Mobil filtre çekmecesi açıkken ekran masaüstüne genişlerse çekmeceyi kapat (yan panel zaten görünür)
const { isDesktop } = useBreakpoint()
watch(isDesktop, (d) => { if (d && ui.drawer === 'filters') ui.closeDrawer() })
const pending = computed(() => props.status === 'pending' && !props.result)
</script>

<template>
  <div class="pl">
    <div class="pl__body">
      <aside class="pl__side" aria-label="Filters">
        <OrganismsFilterPanel v-if="result" :facets="result.facets" :selected="sel" :hide-brand="hideBrand" @change="(p) => emit('filter', p)" @clear="emit('clear')" />
      </aside>
      <section class="pl__main" :aria-busy="status === 'pending'">
        <div class="pl__bar">
          <p class="pl__count muted"><template v-if="result">{{ result.pagination.total }} products</template></p>
          <div class="pl__tools">
            <AtomsButton class="pl__filter-btn" variant="secondary" size="sm" @click="ui.openDrawer('filters')"><AtomsIcon name="filter" :size="16" /> Filter<template v-if="activeFilterCount"> ({{ activeFilterCount }})</template></AtomsButton>
            <MoleculesSortSelect v-model="sort" />
          </div>
        </div>
        <div v-if="chips.length" class="pl__chips">
          <AtomsTag v-for="c in chips" :key="c.label" :label="c.label" @remove="emit('filter', c.patch)" />
          <AtomsButton variant="link" @click="emit('clear')">Clear all</AtomsButton>
        </div>
        <ul v-if="pending" class="pl__skel" aria-label="Loading products">
          <li v-for="i in 8" :key="i"><AtomsSkeleton ratio="4/5" /><AtomsSkeleton width="40%" height="10px" style="margin-top:12px" /><AtomsSkeleton width="80%" style="margin-top:8px" /></li>
        </ul>
        <MoleculesEmptyState v-else-if="error && !result" icon="info" title="We couldn’t load products" text="The catalogue service is not responding. Please try again." action-label="Try again" @action="emit('retry')" />
        <MoleculesEmptyState v-else-if="result && result.items.length === 0" icon="search" title="No matching products" text="Try removing some filters." action-label="Clear filters" @action="emit('clear')" />
        <template v-else-if="result">
          <OrganismsProductGrid :products="result.items" :columns="4" :class="{ 'pl__fading': status === 'pending' }" />
          <MoleculesPagination :page="result.pagination.page" :total-pages="result.pagination.totalPages" @change="goPage" />
        </template>
      </section>
    </div>
    <MoleculesDrawerShell :open="ui.drawer === 'filters'" title="Filter" side="left" @close="ui.closeDrawer()">
      <OrganismsFilterPanel v-if="result" :facets="result.facets" :selected="sel" :hide-brand="hideBrand" @change="(p) => emit('filter', p)" @clear="emit('clear')" />
      <template #footer><AtomsButton block @click="ui.closeDrawer()">Show {{ result?.pagination.total ?? 0 }} products</AtomsButton></template>
    </MoleculesDrawerShell>
  </div>
</template>

<style scoped>
.pl__bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 0 0 18px; border-bottom: 1px solid var(--line); margin-bottom: 18px; }
.pl__tools { display: flex; gap: 8px; align-items: center; }
.pl__filter-btn { display: none; }
.pl__count { margin: 0; font-size: 13px; }
.pl__chips { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin: 0 0 18px; }
.pl__side { padding-top: 0; }
.pl__side :deep(.fp__group:first-child) { border-top: 1px solid var(--line); }
.pl__body { display: grid; grid-template-columns: 240px 1fr; gap: 40px; }
.pl__skel { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; }
.pl__fading { opacity: .5; transition: opacity .2s; }
@media (max-width: 1023px) {
  .pl__body { grid-template-columns: 1fr; }
  .pl__side { display: none; }
  .pl__filter-btn { display: inline-flex; }
  .pl__skel { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 520px) { .pl__bar { flex-direction: column; align-items: stretch; } .pl__tools > * { flex: 1; } }
</style>
