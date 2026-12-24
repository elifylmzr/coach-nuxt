<script setup lang="ts">
/** Molecule: modal iskeleti (arka plan, odak, ESC ile kapanma) */
withDefaults(defineProps<{ open: boolean; title: string; wide?: boolean }>(), { wide: false })
const emit = defineEmits<{ close: [] }>()
const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape') emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="ms" @click.self="emit('close')">
        <div :class="['ms__panel', { 'ms__panel--wide': wide }]" role="dialog" aria-modal="true" :aria-label="title">
          <header class="ms__head"><h2>{{ title }}</h2><button type="button" aria-label="Close" @click="emit('close')"><AtomsIcon name="close" /></button></header>
          <div class="ms__body"><slot /></div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ms { position: fixed; inset: 0; background: rgba(0,0,0,.45); z-index: 200; display: grid; place-items: center; padding: 16px; }
.ms__panel { background: var(--paper); width: min(480px, 100%); max-height: calc(100vh - 32px); overflow: auto; }
.ms__panel--wide { width: min(960px, 100%); }
.ms__head { display: flex; justify-content: space-between; align-items: center; padding: 20px 24px 0; }
.ms__head h2 { font-size: 22px; margin: 0; }
.ms__body { padding: 20px 24px 24px; }
.fade-enter-active, .fade-leave-active { transition: opacity .2s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
