<script setup lang="ts">
/** Molecule: boş durum / hata durumu kutusu */
import type { IconName } from '~/types'
withDefaults(defineProps<{ title: string; text?: string; icon?: IconName; actionLabel?: string; actionTo?: string }>(), { text: '', icon: 'info', actionLabel: undefined, actionTo: undefined })
defineEmits<{ action: [] }>()
</script>

<template>
  <div class="es">
    <AtomsIcon :name="icon" :size="32" />
    <h2>{{ title }}</h2>
    <p v-if="text" class="muted">{{ text }}</p>
    <AtomsButton v-if="actionLabel && actionTo" :to="actionTo">{{ actionLabel }}</AtomsButton>
    <AtomsButton v-else-if="actionLabel" @click="$emit('action')">{{ actionLabel }}</AtomsButton>
    <slot />
  </div>
</template>

<style scoped>
.es { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; padding: 64px 16px; }
.es h2 { font-size: 24px; margin-top: 12px; }
</style>
