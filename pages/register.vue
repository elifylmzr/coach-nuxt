<script setup lang="ts">
/** Kayıt — CSR. Firebase Auth hesabı + Firestore `users` belgesi oluşturur. */
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Create an account', robots: 'noindex' })
const auth = useAuthStore()
const toast = useToast()
const password = ref('')
const form = useFormValidation(
  { firstName: '', lastName: '', email: '', password: '', confirm: '' },
  {
    firstName: [required('First name')], lastName: [required('Last name')], email: [required('Email'), email],
    password: [required('Password'), minLength(8, 'Password'), strongPassword],
    confirm: [required('Password confirmation'), sameAs((): string => password.value, 'Passwords')],
  },
)
watch(() => form.values.password, (v) => { password.value = v })
const marketing = ref(false)
const terms = ref(false)
const termsError = ref('')
const loading = ref(false)
const submit = async (): Promise<void> => {
  const ok = form.validate()
  termsError.value = terms.value ? '' : 'You must accept the terms'
  if (!ok || !terms.value) return
  loading.value = true
  try {
    await auth.signUp({ email: form.values.email, password: form.values.password, firstName: form.values.firstName, lastName: form.values.lastName, marketingOptIn: marketing.value })
    toast.success('Welcome to COACH! Your account is ready.')
    await navigateTo('/account')
  } catch (e) { toast.error(friendlyAuthError(e)) } finally { loading.value = false }
}
const fields = [
  { key: 'firstName', label: 'First name', type: 'text', auto: 'given-name' },
  { key: 'lastName', label: 'Last name', type: 'text', auto: 'family-name' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email' },
  { key: 'password', label: 'Password', type: 'password', auto: 'new-password' },
  { key: 'confirm', label: 'Confirm password', type: 'password', auto: 'new-password' },
] as const
</script>

<template>
  <div>
    <h1 class="t">Create an account</h1>
    <form class="rf" novalidate @submit.prevent="submit">
      <MoleculesFormField v-for="f in fields" :id="`reg-${f.key}`" :key="f.key" :label="f.label" :error="form.errors[f.key]" required :hint="f.key === 'password' ? 'At least 8 characters with upper- and lower-case letters and a number.' : undefined">
        <AtomsInput :id="`reg-${f.key}`" v-model="form.values[f.key]" :type="f.type" :autocomplete="f.auto" :invalid="!!form.errors[f.key]" @blur="form.touch(f.key)" />
      </MoleculesFormField>
      <AtomsCheckbox v-model="marketing" label="Email me about new arrivals and offers" />
      <div>
        <AtomsCheckbox v-model="terms" label="I accept the Terms of Use and Privacy Policy" />
        <p v-if="termsError" class="err" role="alert">{{ termsError }}</p>
      </div>
      <AtomsButton type="submit" block :loading="loading">Create account</AtomsButton>
      <p class="alt">Already have an account? <NuxtLink to="/login">Sign in</NuxtLink></p>
    </form>
  </div>
</template>

<style scoped>
.t { font-size: 30px; }
.rf { display: grid; gap: 16px; }
.err { color: var(--sale); font-size: 12px; margin: 6px 0 0; }
.alt { font-size: 13px; text-align: center; }
.alt a { text-decoration: underline; }
</style>
