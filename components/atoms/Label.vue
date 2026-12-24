<script setup lang="ts">
/** Atom: form etiketi */
defineProps<{ for?: string; required?: boolean }>()
</script>

<template>
  <label :for="$props.for" class="lbl"><slot /><span v-if="required" aria-hidden="true"> *</span></label>
</template>

<style scoped>
.lbl { display: block; font-size: 12px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; margin-bottom: 6px; }
</style>
