<script setup lang="ts">
/** Kullanım koşulları — SSG */
usePageSeo({ title: () => 'Terms of Use', description: () => 'Terms of use for this educational demo store.' })
</script>

<template>
  <div class="container prose">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Terms of Use' }]" />
    <h1>Terms of Use</h1>
    <h2>1. About this site</h2>
    <p>This site is an educational project and is not a real shop. It is not affiliated with, endorsed by or connected to Coach or Tapestry, Inc.</p>
    <h2>2. Orders</h2>
    <p>Orders placed on this site are simulated. No goods are sold, shipped or charged.</p>
    <h2>3. Content</h2>
    <p>Product names, prices and reviews are fictional placeholders created for the project. Product photos are shown for educational purposes only.</p>
    <h2>4. Accounts</h2>
    <p>Please do not use a real password that you use elsewhere when testing the demo.</p>
  </div>
</template>
