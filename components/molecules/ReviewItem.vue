<script setup lang="ts">
/** Molecule: tek bir ürün yorumu */
import type { SeedReview } from '~/types'
defineProps<{ review: SeedReview; removable?: boolean }>()
defineEmits<{ remove: [] }>()
</script>

<template>
  <article class="rv">
    <header><AtomsRating :value="review.rating" /><strong>{{ review.title }}</strong></header>
    <p>{{ review.body }}</p>
    <footer class="muted">{{ review.author }} · {{ formatDate(review.createdAt) }}<AtomsButton v-if="removable" variant="link" @click="$emit('remove')">Delete</AtomsButton></footer>
  </article>
</template>

<style scoped>
.rv { padding: 20px 0; border-bottom: 1px solid var(--line); }
.rv header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.rv p { margin: 0 0 8px; }
.rv footer { font-size: 12px; display: flex; gap: 16px; align-items: center; }
</style>
