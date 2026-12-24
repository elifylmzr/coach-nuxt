<script setup lang="ts">
/** Hesap üst rotası (iç içe rota) — CSR, auth middleware, account layout. Kök <div>: sayfa geçişi tek kök eleman ister. */
definePageMeta({ layout: 'account', middleware: ['auth'] })
useSeoMeta({ robots: 'noindex' })
</script>

<template>
  <div><NuxtPage /></div>
</template>
