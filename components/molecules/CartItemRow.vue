<script setup lang="ts">
/** Molecule: sepet satırı (görsel, ad, renk, adet, fiyat, kaldır) */
import type { CartItem } from '~/types'
const props = withDefaults(defineProps<{ item: CartItem; compact?: boolean; maxQty?: number; editable?: boolean }>(), { compact: false, maxQty: 5, editable: true })
const emit = defineEmits<{ 'update:quantity': [qty: number]; remove: [] }>()
const qty = computed({ get: () => props.item.quantity, set: (v: number) => emit('update:quantity', v) })
</script>

<template>
  <div :class="['ci', { 'ci--compact': compact }]">
    <NuxtLink :to="`/product/${item.productId}`" class="ci__img">
      <AtomsProductImage v-if="item.image" :src="item.image" :alt="item.name" />
      <AtomsProductArt v-else :art="item.art" :alt="item.name" />
    </NuxtLink>
    <div class="ci__body">
      <NuxtLink :to="`/product/${item.productId}`" class="ci__name">{{ item.name }}</NuxtLink>
      <p class="ci__meta">{{ item.colorName }}</p>
      <div class="ci__row">
        <MoleculesQuantitySelector v-if="editable" v-model="qty" :max="maxQty" />
        <span v-else class="ci__meta">Qty: {{ item.quantity }}</span>
        <AtomsPrice :amount="item.price * item.quantity" />
      </div>
      <AtomsButton v-if="editable" variant="link" @click="$emit('remove')">Remove</AtomsButton>
    </div>
  </div>
</template>

<style scoped>
.ci { display: grid; grid-template-columns: 120px 1fr; gap: 16px; padding: 20px 0; border-bottom: 1px solid var(--line); }
.ci--compact { grid-template-columns: 84px 1fr; padding: 14px 0; }
.ci__img { aspect-ratio: 4/5; overflow: hidden; }
.ci__name { font-size: 14px; font-weight: 700; }
.ci__meta { font-size: 13px; color: var(--muted); margin: 4px 0 10px; }
.ci__row { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 8px; }
</style>
