<script setup lang="ts">
/** Molecule: arama kutusu + öneri listesi. Öneriler üst bileşenden prop olarak gelir. */
import type { SearchSuggestion } from '~/types'
withDefaults(defineProps<{ suggestions?: SearchSuggestion[]; loading?: boolean; autofocus?: boolean }>(), { suggestions: () => [], loading: false, autofocus: false })
const term = defineModel<string>({ default: '' })
const emit = defineEmits<{ submit: [term: string]; pick: [to: string] }>()
const open = ref(false)
const onSubmit = (): void => { if (term.value.trim()) { open.value = false; emit('submit', term.value.trim()) } }
const typeLabel: Record<SearchSuggestion['type'], string> = { product: 'Product', category: 'Category', brand: 'Collection' }
</script>

<template>
  <form class="sb" role="search" @submit.prevent="onSubmit" @focusin="open = true" @focusout="open = false">
    <label for="site-search" class="sr-only">Search</label>
    <AtomsIcon name="search" :size="18" class="sb__icon" />
    <input id="site-search" v-model="term" class="sb__input" type="search" placeholder="Search" autocomplete="off" :autofocus="autofocus" aria-controls="search-suggestions" :aria-expanded="open && suggestions.length > 0">
    <AtomsSpinner v-if="loading" :size="16" class="sb__spin" />
    <ul v-if="open && suggestions.length" id="search-suggestions" class="sb__list" role="listbox">
      <li v-for="s in suggestions" :key="s.to" role="option" :aria-selected="false">
        <button type="button" @mousedown.prevent="emit('pick', s.to)">
          <span>{{ s.label }}</span><span class="sb__type">{{ typeLabel[s.type] }}</span>
        </button>
      </li>
    </ul>
  </form>
</template>

<style scoped>
.sb { position: relative; display: flex; align-items: center; border-bottom: 1px solid var(--ink); min-width: 200px; }
.sb__icon { flex: none; }
.sb__input { border: 0; height: 36px; padding: 0 8px; width: 100%; background: transparent; font-size: 14px; }
.sb__input:focus { outline: none; }
.sb__spin { position: absolute; right: 0; }
.sb__list { position: absolute; top: 100%; left: 0; right: 0; background: var(--paper); border: 1px solid var(--line); list-style: none; margin: 4px 0 0; padding: 4px 0; z-index: 60; box-shadow: 0 10px 30px rgba(0,0,0,.08); min-width: 280px; }
.sb__list button { display: flex; justify-content: space-between; gap: 12px; width: 100%; padding: 10px 14px; text-align: left; font-size: 14px; }
.sb__list button:hover { background: var(--sand); }
.sb__type { color: var(--muted); font-size: 11px; text-transform: uppercase; letter-spacing: .08em; }
</style>
