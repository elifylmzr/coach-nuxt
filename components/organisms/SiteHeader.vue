<script setup lang="ts">
/**
 * Organism: üst bant + menü (solda) + logo (ortada) + arama/hesap/favori/sepet ikonları (sağda).
 * SHOP öğesinde mega menü; arama ikonu header altında öneri destekli arama çubuğunu açar.
 */
import type { SearchSuggestion } from '~/types'
const ui = useUiStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const auth = useAuthStore()
const router = useRouter()

const searchOpen = ref(false)
const term = ref('')
const debounced = useDebounce(term, 250)
const suggestions = ref<SearchSuggestion[]>([])
const loading = ref(false)
watch(debounced, async (q) => {
  if (q.trim().length < 2) { suggestions.value = []; return }
  loading.value = true
  try { suggestions.value = await apiFetch<SearchSuggestion[]>('/search/suggestions', { q }) } catch { suggestions.value = [] } finally { loading.value = false }
})
const search = (q: string): void => { term.value = ''; searchOpen.value = false; void router.push({ path: '/search', query: { q } }) }
const pick = (to: string): void => { term.value = ''; searchOpen.value = false; void router.push(to) }

const openMenu = ref<string | null>(null)
// Hover intent: fare başka bir öğenin üzerinden hızla geçerken menü hemen değişmesin
let hoverTimer: ReturnType<typeof setTimeout> | undefined
const hoverMenu = (label: string | null): void => {
  clearTimeout(hoverTimer)
  hoverTimer = setTimeout(() => { openMenu.value = label }, openMenu.value ? 160 : 90)
}
const leaveNav = (): void => { clearTimeout(hoverTimer); hoverTimer = setTimeout(() => { openMenu.value = null }, 200) }
watch(() => router.currentRoute.value.fullPath, () => { openMenu.value = null; searchOpen.value = false })
onBeforeUnmount(() => clearTimeout(hoverTimer))
</script>

<template>
  <header class="hd">
    <div class="hd__promo">
      <span>Complimentary delivery on orders over £250</span>
      <span class="hd__dot">·</span>
      <NuxtLink to="/help">Demo store &amp; help</NuxtLink>
    </div>
    <div class="hd__bar container" @mouseleave="leaveNav">
      <button type="button" class="hd__burger" aria-label="Open menu" @click="ui.openDrawer('mobileMenu')"><AtomsIcon name="menu" /></button>
      <nav class="hd__nav" aria-label="Main">
        <ul>
          <li v-for="item in mainNav" :key="item.label" @mouseenter="hoverMenu(item.children ? item.label : null)">
            <NuxtLink :to="item.to" :aria-expanded="item.children ? openMenu === item.label : undefined" @focus="openMenu = item.children ? item.label : null">{{ item.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <NuxtLink to="/" class="hd__logo" aria-label="COACH home"><AtomsLogo /></NuxtLink>
      <nav class="hd__icons" aria-label="Account">
        <button type="button" class="hd__icon" aria-label="Search" :aria-expanded="searchOpen" @click="searchOpen = !searchOpen"><AtomsIcon name="search" :size="19" /></button>
        <NuxtLink :to="auth.isLoggedIn ? '/account' : '/login'" class="hd__icon" :aria-label="auth.isLoggedIn ? `My account (${auth.displayName})` : 'Sign in'">
          <AtomsIcon name="user" :size="19" /><span v-if="auth.isLoggedIn" class="hd__hello">{{ auth.displayName }}</span>
        </NuxtLink>
        <NuxtLink to="/account/favorites" class="hd__icon hd__icon--hide-sm" aria-label="Wishlist"><AtomsIcon name="heart" :size="19" /><span v-if="favorites.count" class="hd__count">{{ favorites.count }}</span></NuxtLink>
        <button type="button" class="hd__icon" :aria-label="`Shopping bag, ${cart.count} items`" @click="ui.openDrawer('miniCart')"><AtomsIcon name="bag" :size="19" /><span v-if="cart.count" class="hd__count">{{ cart.count }}</span></button>
      </nav>
      <div v-if="openMenu" class="hd__mega" @mouseenter="hoverMenu(openMenu)">
        <div class="container hd__mega-inner">
          <div>
            <p class="eyebrow">Shop by category</p>
            <ul class="hd__cols"><li v-for="c in mainNav[0]?.children" :key="c.to"><NuxtLink :to="c.to">{{ c.label }}</NuxtLink></li></ul>
          </div>
          <div>
            <p class="eyebrow">Collections</p>
            <ul><li v-for="c in collectionNav" :key="c.to"><NuxtLink :to="c.to">{{ c.label }}</NuxtLink></li></ul>
          </div>
          <NuxtLink to="/shop/women-bags" class="hd__mega-cta">
            <AtomsProductImage src="/images/products/tabby26-black-0.jpg" alt="Tabby Shoulder Bag 26" />
            <span class="link-arrow">Shop all bags</span>
          </NuxtLink>
        </div>
      </div>
    </div>
    <div v-if="searchOpen" class="hd__search">
      <div class="container"><MoleculesSearchBar v-model="term" :suggestions="suggestions" :loading="loading" autofocus @submit="search" @pick="pick" /></div>
    </div>
  </header>
</template>

<style scoped>
.hd { position: sticky; top: 0; z-index: 100; background: var(--paper); border-bottom: 1px solid var(--line); }
.hd__promo { background: var(--ink); color: var(--paper); text-align: center; font-family: var(--extended); font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; padding: 9px 12px; display: flex; justify-content: center; gap: 10px; }
.hd__promo a { text-decoration: underline; text-underline-offset: 4px; }
.hd__bar { position: relative; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; height: var(--header-h); gap: 16px; }
.hd__burger { display: none; }
.hd__nav ul { display: flex; gap: 26px; list-style: none; margin: 0; padding: 0; }
.hd__nav a { display: block; padding: 26px 0 24px; font-family: var(--extended); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; border-bottom: 1px solid transparent; }
.hd__nav a:hover, .hd__nav a.router-link-active { border-color: var(--ink); }
.hd__logo { grid-column: 2; }
.hd__icons { grid-column: 3; display: flex; justify-content: flex-end; align-items: center; gap: 20px; }
.hd__icon { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: 12px; }
.hd__hello { max-width: 90px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-family: var(--extended); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; }
.hd__count { position: absolute; top: -6px; right: -8px; min-width: 16px; height: 16px; border-radius: 8px; background: var(--ink); color: var(--paper); font-size: 10px; display: grid; place-items: center; padding: 0 4px; }
.hd__mega { position: absolute; left: calc(-1 * var(--gutter)); right: calc(-1 * var(--gutter)); top: 100%; background: var(--paper); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); box-shadow: 0 20px 30px rgba(0,0,0,.06); }
.hd__mega-inner { display: grid; grid-template-columns: 2fr 1fr 220px; gap: 40px; padding-top: 28px; padding-bottom: 32px; }
.hd__mega ul { list-style: none; padding: 0; margin: 12px 0 0; }
.hd__cols { columns: 2; }
.hd__mega li a { display: block; padding: 5px 0; font-size: 14px; }
.hd__mega li a:hover { text-decoration: underline; }
.hd__mega-cta { display: flex; flex-direction: column; gap: 12px; }
.hd__mega-cta :deep(.pimg) { aspect-ratio: 4/5; height: auto; }
.hd__search { border-top: 1px solid var(--line); padding: 16px 0; }
.hd__search :deep(.sb) { max-width: 560px; margin: 0 auto; }
@media (max-width: 1023px) {
  .hd__nav { display: none; }
  .hd__burger { display: grid; grid-column: 1; justify-self: start; }
  .hd__hello { display: none; }
  .hd__mega { display: none; }
}
@media (max-width: 767px) { .hd__icon--hide-sm { display: none; } .hd__icons { gap: 14px; } .hd__promo { font-size: 9.5px; } .hd__promo a, .hd__dot { display: none; } }
</style>
