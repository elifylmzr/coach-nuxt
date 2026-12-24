<script setup lang="ts">
/** Şifre sıfırlama — Firebase sendPasswordResetEmail (demo modunda simülasyon) */
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Reset your password', robots: 'noindex' })
const auth = useAuthStore()
const form = useFormValidation({ email: '' }, { email: [required('Email'), email] })
const sent = ref(false)
const loading = ref(false)
const error = ref('')
const submit = async (): Promise<void> => {
  if (!form.validate()) return
  loading.value = true; error.value = ''
  try { await auth.resetPassword(form.values.email); sent.value = true } catch (e) { error.value = friendlyAuthError(e) } finally { loading.value = false }
}
</script>

<template>
  <div>
    <h1 class="t">Reset your password</h1>
    <div v-if="sent" class="ok" role="status">
      <p>If an account exists for <strong>{{ form.values.email }}</strong>, we have sent a link to reset your password.</p>
      <AtomsButton to="/login" block>Back to sign in</AtomsButton>
    </div>
    <form v-else class="ff" novalidate @submit.prevent="submit">
      <p class="muted">Enter your email and we’ll send you a reset link.</p>
      <MoleculesFormField id="fp-email" label="Email" :error="form.errors.email || error" required>
        <AtomsInput id="fp-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errors.email" @blur="form.touch('email')" />
      </MoleculesFormField>
      <AtomsButton type="submit" block :loading="loading">Send reset link</AtomsButton>
      <NuxtLink to="/login" class="back">Back to sign in</NuxtLink>
    </form>
  </div>
</template>

<style scoped>
.t { font-size: 30px; }
.ff, .ok { display: grid; gap: 16px; }
.back { font-size: 13px; text-decoration: underline; text-align: center; }
</style>
