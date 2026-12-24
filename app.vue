<template>
  <NuxtLoadingIndicator color="#0a0a0a" :height="2" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <!-- Global modal ve çekmeceler: her sayfadan açılabilir -->
  <ClientOnly>
    <OrganismsMiniCart />
    <OrganismsMobileMenu />
    <OrganismsLoginModal />
    <OrganismsQuickViewModal />
    <OrganismsAddressModal />
    <OrganismsToastStack />
  </ClientOnly>
</template>
