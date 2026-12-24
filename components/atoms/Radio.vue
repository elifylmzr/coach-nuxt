<script setup lang="ts">
/** Atom: radyo düğmesi + etiket */
defineProps<{ name: string; value: string; label: string }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <label class="rd">
    <input v-model="model" type="radio" :name="name" :value="value">
    <span class="rd__dot" aria-hidden="true" />
    <span class="rd__label">{{ label }}<slot /></span>
  </label>
</template>

<style scoped>
.rd { display: flex; align-items: flex-start; gap: 12px; cursor: pointer; position: relative; font-size: 14px; }
.rd input { position: absolute; opacity: 0; }
.rd__dot { width: 18px; height: 18px; border: 1px solid var(--ink); border-radius: 50%; flex: none; margin-top: 1px; display: grid; place-items: center; }
.rd input:checked + .rd__dot::after { content: ''; width: 10px; height: 10px; background: var(--ink); border-radius: 50%; }
.rd input:focus-visible + .rd__dot { outline: 2px solid var(--focus); outline-offset: 2px; }
.rd__label { display: flex; flex-direction: column; flex: 1; }
</style>
