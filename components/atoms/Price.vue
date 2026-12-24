<script setup lang="ts">
/** Atom: para birimi biçimli fiyat. `struck` eski fiyat için üstü çizili gösterir. */
import type { Money } from '~/types'
withDefaults(defineProps<{ amount: Money; struck?: boolean; sale?: boolean }>(), { struck: false, sale: false })
</script>

<template>
  <component :is="struck ? 's' : 'span'" :class="['price', { 'price--struck': struck, 'price--sale': sale }]">{{ formatMoney(amount) }}</component>
</template>

<style scoped>
.price { font-size: 14px; font-variant-numeric: tabular-nums; }
.price--struck { color: var(--muted); }
.price--sale { color: var(--sale); }
</style>
