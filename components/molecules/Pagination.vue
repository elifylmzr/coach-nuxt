<script setup lang="ts">
/** Molecule: sayfalama */
const props = defineProps<{ page: number; totalPages: number }>()
const emit = defineEmits<{ change: [page: number] }>()
const pages = computed(() => {
  const out: (number | '…')[] = []
  for (let p = 1; p <= props.totalPages; p++) {
    if (p === 1 || p === props.totalPages || Math.abs(p - props.page) <= 1) out.push(p)
    else if (out[out.length - 1] !== '…') out.push('…')
  }
  return out
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pg" aria-label="Pagination">
    <button type="button" :disabled="page <= 1" aria-label="Previous page" @click="emit('change', page - 1)"><AtomsIcon name="chevron-left" :size="16" /></button>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '…'" class="pg__gap">…</span>
      <button v-else type="button" :class="{ on: p === page }" :aria-current="p === page ? 'page' : undefined" @click="emit('change', p)">{{ p }}</button>
    </template>
    <button type="button" :disabled="page >= totalPages" aria-label="Next page" @click="emit('change', page + 1)"><AtomsIcon name="chevron-right" :size="16" /></button>
  </nav>
</template>

<style scoped>
.pg { display: flex; justify-content: center; gap: 4px; padding: 32px 0; }
.pg button { min-width: 38px; height: 38px; display: grid; place-items: center; font-size: 14px; border: 1px solid transparent; }
.pg button.on { border-color: var(--ink); }
.pg button:disabled { opacity: .3; }
.pg__gap { width: 24px; display: grid; place-items: center; }
</style>
