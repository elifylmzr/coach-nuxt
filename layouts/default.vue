<!-- Template: standart sayfa iskeleti (header + içerik + footer). Veri içermez. -->
<template>
  <div class="layout">
    <a href="#main" class="skip">Skip to content</a>
    <OrganismsSiteHeader />
    <main id="main"><slot /></main>
    <OrganismsSiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
main { flex: 1; }
.skip { position: absolute; left: -9999px; }
.skip:focus { left: 16px; top: 16px; z-index: 999; background: var(--paper); padding: 8px 12px; }
</style>
