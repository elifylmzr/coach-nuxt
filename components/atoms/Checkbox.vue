<script setup lang="ts">
/** Atom: onay kutusu + etiket */
defineProps<{ id?: string; label: string }>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <label class="cb">
    <input :id="id" v-model="model" type="checkbox">
    <span class="cb__box" aria-hidden="true" />
    <span>{{ label }}</span>
  </label>
</template>

<style scoped>
.cb { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; font-size: 14px; position: relative; }
.cb input { position: absolute; opacity: 0; width: 18px; height: 18px; margin: 0; }
.cb__box { width: 18px; height: 18px; border: 1px solid var(--ink); flex: none; display: grid; place-items: center; }
.cb input:checked + .cb__box { background: var(--ink); }
.cb input:checked + .cb__box::after { content: ''; width: 9px; height: 5px; border: 2px solid #fff; border-top: 0; border-right: 0; transform: rotate(-45deg) translate(1px, -1px); }
.cb input:focus-visible + .cb__box { outline: 2px solid var(--focus); outline-offset: 2px; }
</style>
