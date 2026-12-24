<script setup lang="ts">
/** Organism: ürün galerisi — küçük resimler + büyük görsel. Renk değişince `images` değişir ve ilk görsele döner. */
const props = defineProps<{ images: string[]; name: string }>()
const active = ref(0)
watch(() => props.images, () => { active.value = 0 })
const current = computed(() => props.images[active.value] ?? props.images[0] ?? '')
</script>

<template>
  <div :class="['gal', { 'gal--single': images.length < 2 }]">
    <ul v-if="images.length > 1" class="gal__thumbs" aria-label="Product images">
      <li v-for="(src, i) in images" :key="src">
        <button type="button" :class="{ on: i === active }" :aria-label="`View image ${i + 1}`" :aria-current="i === active" @click="active = i"><AtomsProductImage :src="src" alt="" /></button>
      </li>
    </ul>
    <div class="gal__main"><AtomsProductImage :src="current" :alt="`${name}, image ${active + 1}`" eager /></div>
  </div>
</template>

<style scoped>
.gal { display: grid; grid-template-columns: 80px 1fr; gap: 12px; }
.gal--single { grid-template-columns: 1fr; }
.gal__thumbs { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.gal__thumbs button { display: block; width: 100%; aspect-ratio: 4/5; border: 1px solid transparent; overflow: hidden; }
.gal__thumbs button.on { border-color: var(--ink); }
.gal__main { aspect-ratio: 4/5; overflow: hidden; }
@media (max-width: 767px) { .gal { grid-template-columns: 1fr; } .gal__thumbs { flex-direction: row; order: 2; } .gal__thumbs li { width: 64px; } }
</style>
