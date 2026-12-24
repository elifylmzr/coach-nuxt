<script setup lang="ts">
/** Organism: hesap alanı yan menüsü */
const { auth, logout } = useAuth()
</script>

<template>
  <nav class="an" aria-label="My account">
    <p class="an__hi">Hello, <strong>{{ auth.displayName || 'there' }}</strong></p>
    <ul>
      <li v-for="l in accountNav" :key="l.to"><NuxtLink :to="l.to" :class="{ exact: $route.path === l.to }">{{ l.label }}</NuxtLink></li>
    </ul>
    <AtomsButton variant="link" @click="logout">Sign out</AtomsButton>
  </nav>
</template>

<style scoped>
.an__hi { font-size: 14px; }
.an ul { list-style: none; padding: 0; margin: 0 0 16px; }
.an li a { display: block; padding: 10px 0; font-size: 14px; border-bottom: 1px solid var(--line); }
.an li a.exact, .an li a:hover { font-weight: 700; }
@media (max-width: 767px) {
  .an ul { display: flex; overflow-x: auto; gap: 16px; border-bottom: 1px solid var(--line); }
  .an li a { white-space: nowrap; border: 0; }
}
</style>
