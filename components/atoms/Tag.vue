<script setup lang="ts">
/** Atom: kaldırılabilir filtre çipi */
defineProps<{ label: string }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <button type="button" class="tag" :aria-label="`Remove filter ${label}`" @click="$emit('remove')">
    {{ label }}
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.4" /></svg>
  </button>
</template>

<style scoped>
.tag { display: inline-flex; align-items: center; gap: 8px; padding: 6px 12px; background: var(--sand); font-size: 12px; border: 1px solid transparent; }
.tag:hover { border-color: var(--ink); }
</style>
