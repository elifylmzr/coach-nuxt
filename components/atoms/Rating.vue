<script setup lang="ts">
/** Atom: 0–5 yıldız gösterimi (yarım yıldız destekli) */
const props = withDefaults(defineProps<{ value: number; size?: number }>(), { size: 14 })
const fill = (i: number): number => Math.max(0, Math.min(1, props.value - (i - 1))) * 100
const uid = useId()
</script>

<template>
  <span class="rating" role="img" :aria-label="`Rated ${value.toFixed(1)} out of 5`">
    <svg v-for="i in 5" :key="i" :width="size" :height="size" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient :id="`${uid}-${i}`">
          <stop :offset="`${fill(i)}%`" stop-color="currentColor" />
          <stop :offset="`${fill(i)}%`" stop-color="#d6d1c9" />
        </linearGradient>
      </defs>
      <path :fill="`url(#${uid}-${i})`" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z" />
    </svg>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; gap: 1px; color: var(--ink); vertical-align: middle; }
</style>
