<script setup lang="ts">
/** Hesap üst rotası (iç içe rota) — CSR, auth middleware, account layout */
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <NuxtPage />
</template>
