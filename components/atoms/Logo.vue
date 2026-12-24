<script setup lang="ts">
/** Atom: metin logo (orijinal mağazadaki gibi Garamond, geniş harf aralığı) */
withDefaults(defineProps<{ inverse?: boolean; size?: 'md' | 'lg' }>(), { inverse: false, size: 'md' })
</script>

<template>
  <span :class="['logo', `logo--${size}`, { 'logo--inverse': inverse }]">COACH</span>
</template>

<style scoped>
.logo { font-family: var(--serif); font-size: 30px; letter-spacing: .34em; margin-right: -.34em; font-weight: 400; line-height: 1; color: var(--ink); display: inline-block; }
.logo--lg { font-size: 34px; }
.logo--inverse { color: var(--paper); }
@media (max-width: 767px) { .logo { font-size: 22px; } }
</style>
