<script setup lang="ts">
/** Atom: açılır seçim kutusu */
withDefaults(defineProps<{ id?: string; options: readonly { value: string; label: string }[]; invalid?: boolean; ariaLabel?: string }>(), { id: undefined, invalid: false, ariaLabel: undefined })
const model = defineModel<string>({ default: '' })
</script>

<template>
  <select :id="id" v-model="model" :aria-label="ariaLabel" :aria-invalid="invalid || undefined" :class="['select', { 'select--invalid': invalid }]">
    <option v-for="o in options" :key="o.value" :value="o.value">{{ o.label }}</option>
  </select>
</template>

<style scoped>
.select { height: 46px; padding: 0 36px 0 14px; border: 1px solid #bdb8b0; background: var(--paper) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%230a0a0a' stroke-width='1.5'/%3E%3C/svg%3E") no-repeat right 14px center; appearance: none; border-radius: 0; width: 100%; font-size: 14px; }
.select--invalid { border-color: var(--sale); }
</style>
