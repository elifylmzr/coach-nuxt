<!-- Template: sade kimlik doğrulama düzeni (yalnızca logo, ortalanmış kart). -->
<template>
  <div class="auth">
    <header class="auth__top"><NuxtLink to="/" aria-label="COACH home"><AtomsLogo /></NuxtLink></header>
    <main id="main" class="auth__main"><div class="auth__card"><slot /></div></main>
    <footer class="auth__foot"><NuxtLink to="/help">Help</NuxtLink> · <NuxtLink to="/privacy">Privacy</NuxtLink> · <NuxtLink to="/terms">Terms</NuxtLink></footer>
  </div>
</template>

<style scoped>
.auth { min-height: 100vh; display: flex; flex-direction: column; background: var(--sand); }
.auth__top { display: flex; justify-content: center; padding: 28px 16px; background: var(--paper); border-bottom: 1px solid var(--line); }
.auth__main { flex: 1; display: flex; justify-content: center; padding: 40px 16px; }
.auth__card { width: min(460px, 100%); background: var(--paper); padding: clamp(24px, 4vw, 40px); align-self: flex-start; }
.auth__foot { text-align: center; font-size: 12px; color: var(--muted); padding: 24px; }
</style>
