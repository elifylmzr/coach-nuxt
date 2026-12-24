<script setup lang="ts">
/** Gizlilik politikası — SSG */
usePageSeo({ title: () => 'Privacy Policy', description: () => 'How this demo store handles your data.' })
</script>

<template>
  <div class="container prose">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Privacy Policy' }]" />
    <h1>Privacy Policy</h1>
    <p class="muted">Last updated: December 2026 · placeholder text for an educational project</p>
    <h2>What we collect</h2>
    <p>When you create an account we store your name, email and optional phone number. Addresses, favourites, orders and reviews you create are stored in your own records and are only readable by you.</p>
    <h2>Payments</h2>
    <p>No real payment details are processed. At checkout only the last four digits of the test card are saved with the simulated order.</p>
    <h2>Cookies and local storage</h2>
    <p>Your shopping bag and favourites are kept in your browser while you are signed out, so they are not lost between visits.</p>
    <h2>Your rights</h2>
    <p>You can edit your profile and delete addresses and reviews at any time from My Account.</p>
  </div>
</template>
