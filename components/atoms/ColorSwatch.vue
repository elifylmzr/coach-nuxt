<script setup lang="ts">
/** Atom: tek renk seçeneği dairesi */
withDefaults(defineProps<{ color: string; label: string; selected?: boolean; disabled?: boolean; size?: number }>(), { selected: false, disabled: false, size: 28 })
defineEmits<{ select: [] }>()
</script>

<template>
  <button type="button" :class="['sw', { 'sw--on': selected, 'sw--off': disabled }]" :style="{ width: `${size}px`, height: `${size}px` }" :aria-label="`${label}${disabled ? ' (out of stock)' : ''}`" :aria-pressed="selected" :title="label" @click="$emit('select')">
    <span :style="{ background: color }" />
  </button>
</template>

<style scoped>
.sw { border-radius: 50%; padding: 3px; border: 1px solid transparent; }
.sw span { display: block; width: 100%; height: 100%; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.15); }
.sw--on { border-color: var(--ink); }
.sw--off { opacity: .4; background: linear-gradient(135deg, transparent 47%, var(--muted) 48%, var(--muted) 52%, transparent 53%); }
</style>
