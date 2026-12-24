<script setup lang="ts">
/** Organism: filtre paneli (STYLE, COLLECTION, MATERIAL, COLOUR, PRICE). Masaüstünde yan sütun, mobilde çekmece. Seçimler URL'e yazılır. */
import type { FacetValue, ProductFacets } from '~/types'
const props = defineProps<{ facets: ProductFacets; selected: Record<string, string | undefined>; hideBrand?: boolean }>()
const emit = defineEmits<{ change: [patch: Record<string, string | undefined>]; clear: [] }>()
const toggle = (key: string, value: string): void => emit('change', { [key]: props.selected[key] === value ? undefined : value })
const groups = computed(() => {
  const g: { key: string; title: string; items: FacetValue[] }[] = []
  if (props.facets.styles.length > 1) g.push({ key: 'style', title: 'Style', items: props.facets.styles })
  if (!props.hideBrand && props.facets.brands.length > 1) g.push({ key: 'brand', title: 'Collection', items: props.facets.brands })
  g.push({ key: 'material', title: 'Material', items: props.facets.materials })
  g.push({ key: 'color', title: 'Colour', items: props.facets.colors })
  return g
})
const prices = [
  { value: '', label: 'All prices' }, { value: '0-250', label: 'Under £250' },
  { value: '250-400', label: '£250 – £400' }, { value: '400-2000', label: '£400 and above' },
]
const price = computed({
  get: () => (props.selected.minPrice ? `${props.selected.minPrice}-${props.selected.maxPrice}` : ''),
  set: (v: string) => { const [lo, hi] = v ? v.split('-') : [undefined, undefined]; emit('change', { minPrice: lo, maxPrice: hi }) },
})
</script>

<template>
  <div class="fp">
    <fieldset v-for="g in groups" :key="g.key" class="fp__group">
      <legend class="eyebrow">{{ g.title }}</legend>
      <label v-for="f in g.items" :key="f.value" class="fp__row">
        <AtomsCheckbox :model-value="selected[g.key] === f.value" :label="f.label" @update:model-value="toggle(g.key, f.value)" />
        <span class="fp__count">{{ f.count }}</span>
      </label>
    </fieldset>
    <div class="fp__group">
      <p class="eyebrow">Price</p>
      <AtomsSelect id="price-select" v-model="price" :options="prices" aria-label="Price" />
    </div>
    <div class="fp__group">
      <AtomsCheckbox :model-value="selected.onSale === 'true'" label="Sale items only" @update:model-value="(v) => emit('change', { onSale: v ? 'true' : undefined })" />
    </div>
    <AtomsButton variant="link" class="fp__clear" @click="emit('clear')">Clear all filters</AtomsButton>
  </div>
</template>

<style scoped>
.fp__group { border: 0; border-top: 1px solid var(--line); margin: 0; padding: 18px 0 20px; }
.fp__group legend, .fp__group > .eyebrow { padding: 0; margin: 0 0 14px; float: left; width: 100%; }
.fp__row { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; clear: both; }
.fp__row :deep(.cb) { font-size: 13px; }
.fp__count { font-size: 11px; color: var(--muted); }
.fp__clear { margin-top: 8px; }
</style>
