<script setup lang="ts">
/** Molecule: promosyon kodu girişi */
withDefaults(defineProps<{ applied?: string | null; loading?: boolean }>(), { applied: null, loading: false })
const emit = defineEmits<{ apply: [code: string]; remove: [] }>()
const code = ref('')
</script>

<template>
  <div class="pcf">
    <div v-if="applied" class="pcf__applied">
      <span>Code <strong>{{ applied }}</strong> applied</span>
      <AtomsButton variant="link" @click="emit('remove')">Remove</AtomsButton>
    </div>
    <form v-else class="pcf__form" @submit.prevent="code.trim() && emit('apply', code)">
      <label for="promo" class="sr-only">Promo code</label>
      <AtomsInput id="promo" v-model="code" placeholder="Promo code" />
      <AtomsButton type="submit" variant="secondary" :loading="loading">Apply</AtomsButton>
    </form>
  </div>
</template>

<style scoped>
.pcf__form { display: flex; gap: 8px; }
.pcf__applied { display: flex; justify-content: space-between; font-size: 13px; background: var(--sand); padding: 10px 12px; }
</style>
