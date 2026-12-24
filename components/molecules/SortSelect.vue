<script setup lang="ts">
/** Molecule: sıralama seçimi */
const model = defineModel<string>({ default: 'featured' })
</script>

<template>
  <div class="ss">
    <AtomsLabel for="sort-select" class="sr-only">Sort by</AtomsLabel>
    <AtomsSelect id="sort-select" v-model="model" :options="sortOptions" aria-label="Sort by" />
  </div>
</template>

<style scoped>
.ss { min-width: 200px; }
</style>
