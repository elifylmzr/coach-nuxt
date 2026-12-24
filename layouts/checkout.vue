<!-- Template: ödeme düzeni — sade üst bar + adım göstergesi; header/footer menüleri yok. -->
<script setup lang="ts">
const route = useRoute()
const steps = [{ key: 'address', label: 'Delivery address' }, { key: 'shipping', label: 'Delivery method' }, { key: 'payment', label: 'Payment' }]
const current = computed(() => (route.meta.checkoutStep as string | undefined) ?? 'address')
const done = computed(() => steps.slice(0, steps.findIndex((s) => s.key === current.value)).map((s) => s.key))
</script>

<template>
  <div class="co">
    <header class="co__top">
      <div class="container co__bar">
        <NuxtLink to="/cart" class="co__back"><AtomsIcon name="chevron-left" :size="16" /> Back to bag</NuxtLink>
        <NuxtLink to="/" aria-label="COACH home"><AtomsLogo /></NuxtLink>
        <span class="co__secure">Secure checkout</span>
      </div>
      <div class="container co__steps"><MoleculesStepIndicator :steps="steps" :current="current" :done="done" /></div>
    </header>
    <main id="main" class="container co__main"><slot /></main>
  </div>
</template>

<style scoped>
.co__top { border-bottom: 1px solid var(--line); }
.co__bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: 72px; }
.co__back { display: flex; align-items: center; gap: 4px; font-size: 13px; }
.co__secure { justify-self: end; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--muted); }
.co__steps { padding: 16px var(--gutter) 20px; }
.co__main { padding-top: 32px; padding-bottom: 64px; }
@media (max-width: 767px) { .co__secure { display: none; } .co__back span { display: none; } }
</style>
