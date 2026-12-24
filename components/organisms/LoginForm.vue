<script setup lang="ts">
/** Organism: giriş formu (giriş sayfası ve giriş modalında ortak) */
const emit = defineEmits<{ success: [] }>()
const { login } = useAuth()
const form = useFormValidation({ email: '', password: '' }, { email: [required('Email'), email], password: [required('Password')] })
const loading = ref(false)
const submit = async (): Promise<void> => {
  if (!form.validate()) return
  loading.value = true
  const ok = await login(form.values.email, form.values.password)
  loading.value = false
  if (ok) emit('success')
}
const isDemo = computed(() => useBackend()?.mode === 'demo')
</script>

<template>
  <form class="lf" novalidate @submit.prevent="submit">
    <p v-if="isDemo" class="notice">Demo mode: sign in with <strong>demo@coach.test</strong> / <strong>Demo1234</strong>, or create an account.</p>
    <MoleculesFormField id="login-email" label="Email" :error="form.errors.email" required>
      <AtomsInput id="login-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errors.email" @blur="form.touch('email')" />
    </MoleculesFormField>
    <MoleculesFormField id="login-password" label="Password" :error="form.errors.password" required>
      <AtomsInput id="login-password" v-model="form.values.password" type="password" autocomplete="current-password" :invalid="!!form.errors.password" @blur="form.touch('password')" />
    </MoleculesFormField>
    <NuxtLink to="/forgot-password" class="lf__forgot">Forgot your password?</NuxtLink>
    <AtomsButton type="submit" block :loading="loading">Sign in</AtomsButton>
    <p class="lf__alt">New to COACH? <NuxtLink to="/register">Create an account</NuxtLink></p>
  </form>
</template>

<style scoped>
.lf { display: grid; gap: 16px; }
.lf__forgot, .lf__alt a { font-size: 13px; text-decoration: underline; }
.lf__alt { font-size: 13px; text-align: center; margin: 0; }
</style>
