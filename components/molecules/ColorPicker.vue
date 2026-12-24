<script setup lang="ts">
/** Molecule: varyant renk seçici */
import type { ProductVariant } from '~/types'
defineProps<{ variants: ProductVariant[]; size?: number; showLabel?: boolean }>()
const selected = defineModel<string>({ default: '' })
</script>

<template>
  <div class="cp">
    <p v-if="showLabel" class="cp__label">{{ variants.find(v => v.id === selected)?.colorName }}</p>
    <div class="cp__list" role="group" aria-label="Choose a colour">
      <AtomsColorSwatch v-for="v in variants" :key="v.id" :color="v.colorHex" :label="v.colorName" :selected="v.id === selected" :disabled="!v.inStock" :size="size ?? 28" @select="selected = v.id" />
    </div>
  </div>
</template>

<style scoped>
.cp__label { font-size: 13px; margin: 0 0 10px; }
.cp__list { display: flex; flex-wrap: wrap; gap: 6px; }
</style>
