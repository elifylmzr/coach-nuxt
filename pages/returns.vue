<script setup lang="ts">
/** İade ve değişim koşulları — SSG */
usePageSeo({ title: () => 'Returns & Exchanges', description: () => 'Our 30-day returns and exchange policy (demo).' })
</script>

<template>
  <div class="container prose">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Returns & Exchanges' }]" />
    <h1>Returns & Exchanges</h1>
    <h2>30-day returns</h2>
    <p>Unused items in their original packaging can be returned within 30 days of delivery for a full refund to the original payment method.</p>
    <h2>How to return</h2>
    <ul>
      <li>Sign in and open My Orders</li>
      <li>Choose the order and items you want to return</li>
      <li>Print the prepaid label and drop the parcel at a collection point</li>
    </ul>
    <h2>Exchanges</h2>
    <p>To exchange for a different colour, return the original item and place a new order.</p>
    <h2>Sale items</h2>
    <p>Sale items follow the same policy.</p>
    <p class="notice">This is an educational demo — no real returns are processed.</p>
  </div>
</template>
