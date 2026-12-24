<script setup lang="ts">
/** Organism: giriş modalı (ör. yorum yazmak için girişe yönlendirme) */
const ui = useUiStore()
</script>

<template>
  <MoleculesModalShell :open="ui.modal === 'login'" title="Sign in" @close="ui.closeModal()">
    <OrganismsLoginForm @success="ui.closeModal()" />
  </MoleculesModalShell>
</template>
