<script setup lang="ts">
/** Giriş — CSR, auth layout, guest middleware */
definePageMeta({ layout: 'auth', middleware: ['guest'] })
useSeoMeta({ title: 'Sign in', robots: 'noindex' })
const { redirectAfterLogin } = useAuth()
</script>

<template>
  <div>
    <h1 class="t">Sign in</h1>
    <p class="muted">Sign in to see your orders, favourites and saved addresses.</p>
    <OrganismsLoginForm @success="redirectAfterLogin" />
  </div>
</template>

<style scoped>
.t { font-size: 30px; }
</style>
