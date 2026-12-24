<script setup lang="ts">
/** Atom: yükleniyor göstergesi */
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 28, label: 'Loading' })
</script>

<template>
  <span class="spinner" role="status" :style="{ width: `${size}px`, height: `${size}px` }"><span class="sr-only">{{ label }}</span></span>
</template>

<style scoped>
.spinner { display: inline-block; border: 2px solid var(--line); border-top-color: var(--ink); border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
