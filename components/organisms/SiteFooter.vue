<script setup lang="ts">
/** Organism: hizmet şeridi + alt bilgi (logo, bağlantı grupları, bülten) — orijinal mağazanın düzeni */
const toast = useToast()
</script>

<template>
  <footer class="ft">
    <div class="container ft__usp">
      <div><p class="eyebrow">Complimentary delivery</p><p class="muted">Free standard delivery on all orders over £250.</p></div>
      <div><p class="eyebrow">Easy returns</p><p class="muted">Return unworn items within 30 days of delivery.</p></div>
      <div><p class="eyebrow">Secure checkout</p><p class="muted">This is a demo checkout — no real payment is taken.</p></div>
    </div>
    <div class="ft__main">
      <div class="container ft__grid">
        <div class="ft__brand">
          <AtomsLogo />
          <p>New York modern luxury. Est. 1941.</p>
          <p class="muted ft__note">Bu proje eğitim/demo amaçlı bir uygulamadır. COACH ile resmî bir bağlantısı yoktur.</p>
        </div>
        <nav v-for="group in footerNav" :key="group.label" :aria-label="group.label">
          <p class="eyebrow">{{ group.label }}</p>
          <ul><li v-for="l in group.children" :key="l.to"><NuxtLink :to="l.to">{{ l.label }}</NuxtLink></li></ul>
        </nav>
        <MoleculesNewsletterForm @subscribe="toast.success('Thank you — you are on the list (demo).')" />
      </div>
      <div class="container ft__bottom">
        <span>© 2026 COACH demo store</span>
        <span><NuxtLink to="/privacy">Privacy</NuxtLink> · <NuxtLink to="/terms">Terms</NuxtLink> · <NuxtLink to="/about">About</NuxtLink></span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.ft { margin-top: 48px; }
.ft__usp { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; padding-top: 40px; padding-bottom: 40px; border-top: 1px solid var(--line); }
.ft__usp p { margin: 0 0 6px; }
.ft__usp .muted { font-size: 13px; }
.ft__main { border-top: 1px solid var(--line); padding: 48px 0 20px; }
.ft__grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1.6fr; gap: 40px; }
.ft__brand p { margin: 16px 0 0; font-size: 14px; }
.ft__note { font-size: 12px !important; max-width: 300px; }
.ft ul { list-style: none; padding: 0; margin: 14px 0 0; }
.ft li a { display: block; padding: 4px 0; font-size: 13px; }
.ft li a:hover { text-decoration: underline; }
.ft__bottom { display: flex; justify-content: space-between; margin-top: 40px; padding-top: 18px; border-top: 1px solid var(--line); font-size: 12px; color: var(--muted); }
@media (max-width: 1023px) { .ft__grid { grid-template-columns: 1fr 1fr; } }
@media (max-width: 767px) { .ft__usp { grid-template-columns: 1fr; gap: 16px; } .ft__grid { grid-template-columns: 1fr; } .ft__bottom { flex-direction: column; gap: 8px; } }
</style>
