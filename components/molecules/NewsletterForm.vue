<script setup lang="ts">
/** Molecule: bülten aboneliği (simülasyon) */
const emit = defineEmits<{ subscribe: [email: string] }>()
const mail = ref('')
const error = ref('')
const submit = (): void => {
  const r = email(mail.value)
  if (r !== true) { error.value = r; return }
  error.value = ''
  emit('subscribe', mail.value)
  mail.value = ''
}
</script>

<template>
  <form class="nl" novalidate @submit.prevent="submit">
    <p class="eyebrow">Newsletter</p>
    <p class="nl__text">Sign up for early access to new arrivals and exclusive offers.</p>
    <div class="nl__row">
      <label for="nl-email" class="sr-only">Email address</label>
      <AtomsInput id="nl-email" v-model="mail" type="email" placeholder="E-mail address" :invalid="!!error" autocomplete="email" />
      <AtomsButton type="submit" variant="secondary">Join</AtomsButton>
    </div>
    <p v-if="error" class="nl__err" role="alert">{{ error }}</p>
  </form>
</template>

<style scoped>
.nl__text { font-size: 13px; color: var(--muted); }
.nl__row { display: flex; gap: 8px; }
.nl__err { color: var(--sale); font-size: 12px; margin-top: 6px; }
</style>
