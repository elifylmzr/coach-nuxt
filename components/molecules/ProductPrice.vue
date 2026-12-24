<script setup lang="ts">
/** Molecule: fiyat + eski fiyat + indirim rozeti */
import type { Money } from '~/types'
const props = withDefaults(defineProps<{ price: Money; compareAt?: Money | null; showBadge?: boolean }>(), { compareAt: null, showBadge: true })
const pct = computed(() => discountPercent(props.price, props.compareAt))
</script>

<template>
  <span class="pp">
    <AtomsPrice :amount="price" :sale="pct > 0" />
    <AtomsPrice v-if="compareAt && pct > 0" :amount="compareAt" struck />
    <AtomsBadge v-if="showBadge && pct > 0" tone="sale">-{{ pct }}%</AtomsBadge>
  </span>
</template>

<style scoped>
.pp { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 8px; }
</style>
