<script setup lang="ts">
/** Atom: çok satırlı metin girişi */
withDefaults(defineProps<{ id?: string; rows?: number; invalid?: boolean; placeholder?: string }>(), { id: undefined, rows: 4, invalid: false, placeholder: '' })
const model = defineModel<string>({ default: '' })
defineEmits<{ blur: [] }>()
</script>

<template>
  <textarea :id="id" v-model="model" :rows="rows" :placeholder="placeholder" :aria-invalid="invalid || undefined" :class="['ta', { 'ta--invalid': invalid }]" @blur="$emit('blur')" />
</template>

<style scoped>
.ta { width: 100%; padding: 12px 14px; border: 1px solid #bdb8b0; resize: vertical; font-size: 15px; }
.ta:focus { border-color: var(--ink); outline: none; box-shadow: 0 0 0 1px var(--ink); }
.ta--invalid { border-color: var(--sale); }
</style>
