<!-- Template: hesap alanı — header/footer + yan menü + içerik. -->
<template>
  <div class="layout">
    <OrganismsSiteHeader />
    <main id="main" class="container acc">
      <h1 class="acc__title">My Account</h1>
      <div class="acc__grid">
        <OrganismsAccountNav />
        <section class="acc__content"><slot /></section>
      </div>
    </main>
    <OrganismsSiteFooter />
  </div>
</template>

<style scoped>
.layout { min-height: 100vh; display: flex; flex-direction: column; }
.acc { flex: 1; width: 100%; padding-top: 32px; }
.acc__grid { display: grid; grid-template-columns: 240px 1fr; gap: 48px; margin-top: 16px; }
@media (max-width: 767px) { .acc__grid { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
</style>
