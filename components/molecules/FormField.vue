<script setup lang="ts">
/** Molecule: Label + alan (slot) + hata mesajı. Erişilebilir hata bağlantısı (aria-describedby) sağlar. */
defineProps<{ id: string; label: string; error?: string; required?: boolean; hint?: string }>()
</script>

<template>
  <div class="ff">
    <AtomsLabel :for="id" :required="required">{{ label }}</AtomsLabel>
    <slot />
    <p v-if="error" :id="`${id}-error`" class="ff__error" role="alert">{{ error }}</p>
    <p v-else-if="hint" class="ff__hint">{{ hint }}</p>
  </div>
</template>

<style scoped>
.ff__error { color: var(--sale); font-size: 12px; margin: 6px 0 0; }
.ff__hint { color: var(--muted); font-size: 12px; margin: 6px 0 0; }
</style>
