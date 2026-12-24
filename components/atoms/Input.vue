<script setup lang="ts">
/** Atom: metin girişi. v-model ile çalışır. */
withDefaults(defineProps<{ id?: string; type?: string; placeholder?: string; invalid?: boolean; autocomplete?: string; inputmode?: 'text' | 'numeric' | 'email' | 'tel' | 'search'; maxlength?: number }>(),
  { id: undefined, type: 'text', placeholder: '', invalid: false, autocomplete: undefined, inputmode: undefined, maxlength: undefined })
const model = defineModel<string>({ default: '' })
defineEmits<{ blur: [] }>()
</script>

<template>
  <input :id="id" v-model="model" :type="type" :placeholder="placeholder" :autocomplete="autocomplete" :inputmode="inputmode" :maxlength="maxlength" :aria-invalid="invalid || undefined" :class="['input', { 'input--invalid': invalid }]" @blur="$emit('blur')">
</template>

<style scoped>
.input { width: 100%; height: 46px; padding: 0 14px; border: 1px solid #bdb8b0; background: var(--paper); border-radius: 0; font-size: 15px; }
.input:focus { border-color: var(--ink); outline: none; box-shadow: 0 0 0 1px var(--ink); }
.input--invalid { border-color: var(--sale); }
</style>
