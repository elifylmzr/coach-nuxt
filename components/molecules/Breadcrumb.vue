<script setup lang="ts">
/** Molecule: sayfa konum izi */
defineProps<{ items: { label: string; to?: string }[] }>()
</script>

<template>
  <nav aria-label="Breadcrumb" class="bc">
    <ol>
      <li v-for="(item, i) in items" :key="i">
        <NuxtLink v-if="item.to && i < items.length - 1" :to="item.to">{{ item.label }}</NuxtLink>
        <span v-else aria-current="page">{{ item.label }}</span>
        <AtomsIcon v-if="i < items.length - 1" name="chevron-right" :size="12" />
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.bc ol { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0; padding: 16px 0; font-size: 12px; color: var(--muted); }
.bc li { display: inline-flex; align-items: center; gap: 6px; }
.bc a:hover { color: var(--ink); text-decoration: underline; }
.bc [aria-current] { color: var(--ink); }
</style>
