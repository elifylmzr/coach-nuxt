<script setup lang="ts">
/** Molecule: kayıtlı adres kartı (seçilebilir veya düzenlenebilir) */
import type { Address } from '~/types'
withDefaults(defineProps<{ address: Address; selectable?: boolean; selected?: boolean; actions?: boolean }>(), { selectable: false, selected: false, actions: true })
defineEmits<{ select: []; edit: []; remove: [] }>()
</script>

<template>
  <div :class="['ac', { 'ac--on': selected, 'ac--sel': selectable }]" @click="selectable && $emit('select')">
    <p class="ac__label">{{ address.label || 'Address' }} <AtomsBadge v-if="address.isDefault" tone="dark">Default</AtomsBadge></p>
    <address>
      {{ address.firstName }} {{ address.lastName }}<br>
      {{ address.line1 }}<template v-if="address.line2">, {{ address.line2 }}</template><br>
      {{ address.city }} {{ address.postcode }}<br>{{ address.country }}<br>{{ address.phone }}
    </address>
    <div v-if="actions" class="ac__actions">
      <AtomsButton variant="link" @click.stop="$emit('edit')">Edit</AtomsButton>
      <AtomsButton variant="link" @click.stop="$emit('remove')">Delete</AtomsButton>
    </div>
  </div>
</template>

<style scoped>
.ac { border: 1px solid var(--line); padding: 18px; font-size: 14px; }
.ac--sel { cursor: pointer; }
.ac--on { border-color: var(--ink); box-shadow: inset 0 0 0 1px var(--ink); }
.ac__label { font-weight: 700; display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
.ac address { font-style: normal; line-height: 1.6; }
.ac__actions { display: flex; gap: 16px; margin-top: 12px; }
</style>
