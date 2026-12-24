<script setup lang="ts">
/** Sistem sayfaları: 404 ve genel hata (500/503 vb.) */
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const is404 = computed(() => props.error.statusCode === 404)
useSeoMeta({ title: () => (is404.value ? 'Page not found' : 'Something went wrong'), robots: 'noindex' })
const home = (): Promise<void> => clearError({ redirect: '/' })
</script>

<template>
  <NuxtLayout name="default">
    <div class="container err">
      <p class="eyebrow">Error {{ error.statusCode }}</p>
      <template v-if="is404">
        <h1>We can’t find that page</h1>
        <p class="muted">The page may have moved or no longer exists. Try searching or explore our latest arrivals.</p>
      </template>
      <template v-else>
        <h1>Something went wrong</h1>
        <p class="muted">{{ error.statusMessage || 'An unexpected error occurred.' }} Please try again in a moment.</p>
      </template>
      <div class="err__btns">
        <AtomsButton @click="home">Back to homepage</AtomsButton>
        <AtomsButton variant="secondary" to="/campaign/new-arrivals" @click="clearError()">Shop New Arrivals</AtomsButton>
      </div>
    </div>
  </NuxtLayout>
</template>

<style scoped>
.err { padding: 96px var(--gutter); text-align: center; display: flex; flex-direction: column; align-items: center; gap: 8px; }
.err p.muted { max-width: 480px; }
.err__btns { display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; margin-top: 16px; }
</style>
