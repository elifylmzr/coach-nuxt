<script setup lang="ts">
/** Atom: içerik yüklenirken yer tutucu blok */
withDefaults(defineProps<{ width?: string; height?: string; ratio?: string }>(), { width: '100%', height: '14px', ratio: undefined })
</script>

<template>
  <span class="sk" aria-hidden="true" :style="{ width, height: ratio ? 'auto' : height, aspectRatio: ratio }" />
</template>

<style scoped>
.sk { display: block; background: linear-gradient(90deg, var(--sand) 0%, var(--sand-dark) 50%, var(--sand) 100%); background-size: 200% 100%; animation: sh 1.3s ease-in-out infinite; }
@keyframes sh { from { background-position: 200% 0; } to { background-position: -200% 0; } }
</style>
