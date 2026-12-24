<script setup lang="ts">
/** Hakkımızda — SSG (prerender). İçerik özgün yer tutucu metindir. */
usePageSeo({ title: () => 'About Us', description: () => 'About this educational COACH UK storefront clone.' })
</script>

<template>
  <div class="container prose">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'About Us' }]" />
    <h1>About Us</h1>
    <p>This website is a student project for a Web Programming course. It recreates the look and flow of a well-known leather goods storefront so that we can practise building a modern front end with Nuxt 3, Vue 3, TypeScript and Pinia.</p>
    <h2>Craft, in code</h2>
    <p>Product photos are used only to make the demo realistic; every product name, collection, price and review is fictional placeholder content generated for the project.</p>
    <h2>What you can try</h2>
    <ul>
      <li>Browse categories with filters, sorting and pagination</li>
      <li>Search with live suggestions</li>
      <li>Add items to your bag and complete a simulated checkout</li>
      <li>Create an account, save addresses, favourites and reviews</li>
    </ul>
    <p class="notice">Not affiliated with Coach or Tapestry, Inc. No real orders, payments or deliveries take place.</p>
  </div>
</template>
