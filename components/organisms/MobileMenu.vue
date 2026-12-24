<script setup lang="ts">
/** Organism: mobil menü çekmecesi */
const ui = useUiStore()
const auth = useAuthStore()
const router = useRouter()
const term = ref('')
const search = (q: string): void => { ui.closeDrawer(); void router.push({ path: '/search', query: { q } }) }
watch(() => router.currentRoute.value.fullPath, () => { if (ui.drawer === 'mobileMenu') ui.closeDrawer() })
</script>

<template>
  <MoleculesDrawerShell :open="ui.drawer === 'mobileMenu'" title="Menu" side="left" @close="ui.closeDrawer()">
    <MoleculesSearchBar v-model="term" class="mm__search" @submit="search" />
    <template v-for="item in mainNav" :key="item.label">
      <MoleculesAccordionItem v-if="item.children" :title="item.label">
        <ul class="mm__list">
          <li><NuxtLink :to="item.to">Shop all {{ item.label }}</NuxtLink></li>
          <li v-for="c in item.children" :key="c.to"><NuxtLink :to="c.to">{{ c.label }}</NuxtLink></li>
        </ul>
      </MoleculesAccordionItem>
      <NuxtLink v-else :to="item.to" class="mm__link">{{ item.label }}</NuxtLink>
    </template>
    <div class="mm__extra">
      <NuxtLink :to="auth.isLoggedIn ? '/account' : '/login'"><AtomsIcon name="user" :size="18" /> {{ auth.isLoggedIn ? 'My Account' : 'Sign in / Register' }}</NuxtLink>
      <NuxtLink to="/account/favorites"><AtomsIcon name="heart" :size="18" /> Favourites</NuxtLink>
      <NuxtLink to="/stores"><AtomsIcon name="pin" :size="18" /> Store Locator</NuxtLink>
      <NuxtLink to="/help"><AtomsIcon name="info" :size="18" /> Help</NuxtLink>
    </div>
  </MoleculesDrawerShell>
</template>

<style scoped>
.mm__search { margin: 16px 0 8px; }
.mm__link { display: block; padding: 16px 0; border-bottom: 1px solid var(--line); font-size: 13px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.mm__list { list-style: none; margin: 0; padding: 0; }
.mm__list a { display: block; padding: 8px 0; }
.mm__extra { display: flex; flex-direction: column; gap: 14px; padding: 24px 0; font-size: 14px; }
.mm__extra a { display: flex; align-items: center; gap: 10px; }
</style>
