<script setup lang="ts">
/** Molecule: açılır-kapanır bölüm (SSS, ürün detayları, mobil filtre grupları) */
const props = withDefaults(defineProps<{ title: string; defaultOpen?: boolean }>(), { defaultOpen: false })
const open = ref(props.defaultOpen)
const id = useId()
</script>

<template>
  <div class="acc">
    <button type="button" class="acc__head" :aria-expanded="open" :aria-controls="id" @click="open = !open">
      <span>{{ title }}</span><AtomsIcon :name="open ? 'minus' : 'plus'" :size="16" />
    </button>
    <div v-show="open" :id="id" class="acc__body"><slot /></div>
  </div>
</template>

<style scoped>
.acc { border-bottom: 1px solid var(--line); }
.acc__head { display: flex; justify-content: space-between; align-items: center; width: 100%; padding: 16px 0; font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; text-align: left; }
.acc__body { padding: 0 0 18px; font-size: 14px; }
</style>
