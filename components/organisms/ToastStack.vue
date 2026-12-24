<script setup lang="ts">
/** Organism: bildirim (toast) yığını */
const ui = useUiStore()
</script>

<template>
  <div class="ts" aria-live="polite" aria-atomic="false">
    <TransitionGroup name="toast">
      <div v-for="t in ui.toasts" :key="t.id" :class="['ts__item', `ts__item--${t.kind}`]" role="status">
        <AtomsIcon :name="t.kind === 'success' ? 'check' : 'info'" :size="18" />
        <span>{{ t.message }}</span>
        <button type="button" aria-label="Dismiss" @click="ui.dismiss(t.id)"><AtomsIcon name="close" :size="14" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.ts { position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%); z-index: 300; display: flex; flex-direction: column; gap: 8px; width: min(420px, calc(100vw - 32px)); }
.ts__item { display: flex; align-items: center; gap: 10px; background: var(--ink); color: var(--paper); padding: 12px 14px; font-size: 14px; box-shadow: 0 8px 24px rgba(0,0,0,.2); }
.ts__item span { flex: 1; }
.ts__item--error { background: var(--sale); }
.ts__item--success { background: #1b1b1b; }
.toast-enter-active, .toast-leave-active { transition: all .25s var(--ease); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px); }
</style>
