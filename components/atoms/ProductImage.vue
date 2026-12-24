<script setup lang="ts">
/**
 * Atom: ürün fotoğrafı (4:5). Tembel yükleme, sabit en-boy oranı (layout kayması yok).
 * `hoverSrc` verilirse fare üzerine gelince ikinci fotoğrafa geçer (hedef sitedeki gibi).
 */
withDefaults(defineProps<{ src: string; alt: string; hoverSrc?: string; eager?: boolean; fit?: 'cover' | 'contain' }>(), { hoverSrc: undefined, eager: false, fit: 'cover' })
</script>

<template>
  <span :class="['pimg', { 'pimg--swap': hoverSrc }]">
    <img :src="src" :alt="alt" :loading="eager ? 'eager' : 'lazy'" decoding="async" width="800" height="1000" :style="{ objectFit: fit }">
    <img v-if="hoverSrc" class="pimg__alt" :src="hoverSrc" alt="" aria-hidden="true" loading="lazy" decoding="async" width="800" height="1000" :style="{ objectFit: fit }">
  </span>
</template>

<style scoped>
.pimg { position: relative; display: block; width: 100%; height: 100%; background: #f1f1f1; overflow: hidden; }
.pimg img { position: absolute; inset: 0; width: 100%; height: 100%; transition: opacity .35s var(--ease), transform .5s var(--ease); }
.pimg__alt { opacity: 0; }
.pimg--swap:hover .pimg__alt { opacity: 1; }
</style>
