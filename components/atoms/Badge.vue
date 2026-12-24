<script setup lang="ts">
/** Atom: küçük etiket (New, Sale, -30% ...) */
withDefaults(defineProps<{ tone?: 'default' | 'sale' | 'dark' | 'success' }>(), { tone: 'default' })
</script>

<template>
  <span :class="['badge', `badge--${tone}`]"><slot /></span>
</template>

<style scoped>
.badge { display: inline-block; font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; padding: 4px 8px; background: var(--paper); border: 1px solid var(--line); }
.badge--sale { color: var(--sale); border-color: currentColor; }
.badge--dark { background: var(--ink); color: var(--paper); border-color: var(--ink); }
.badge--success { color: var(--success); border-color: currentColor; }
</style>
