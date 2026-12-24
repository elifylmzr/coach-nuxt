<script setup lang="ts">
/** Molecule: − / adet / + seçici */
const props = withDefaults(defineProps<{ min?: number; max?: number; label?: string }>(), { min: 1, max: 5, label: 'Quantity' })
const qty = defineModel<number>({ default: 1 })
const set = (n: number): void => { qty.value = Math.max(props.min, Math.min(props.max, n)) }
</script>

<template>
  <div class="qs" role="group" :aria-label="label">
    <button type="button" :disabled="qty <= min" aria-label="Decrease quantity" @click="set(qty - 1)"><AtomsIcon name="minus" :size="14" /></button>
    <output aria-live="polite">{{ qty }}</output>
    <button type="button" :disabled="qty >= max" aria-label="Increase quantity" @click="set(qty + 1)"><AtomsIcon name="plus" :size="14" /></button>
  </div>
</template>

<style scoped>
.qs { display: inline-flex; align-items: center; border: 1px solid #bdb8b0; height: 40px; }
.qs button { width: 38px; height: 100%; display: grid; place-items: center; }
.qs button:disabled { opacity: .3; cursor: not-allowed; }
.qs output { min-width: 28px; text-align: center; font-size: 14px; }
</style>
