<script setup lang="ts">
/** Molecule: yandan açılan çekmece iskeleti */
withDefaults(defineProps<{ open: boolean; title: string; side?: 'left' | 'right' }>(), { side: 'right' })
const emit = defineEmits<{ close: [] }>()
const onKey = (e: KeyboardEvent): void => { if (e.key === 'Escape') emit('close') }
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <Teleport to="body">
    <Transition :name="`slide-${side}`">
      <div v-if="open" class="ds" @click.self="emit('close')">
        <aside :class="['ds__panel', `ds__panel--${side}`]" role="dialog" aria-modal="true" :aria-label="title">
          <header class="ds__head"><h2>{{ title }}</h2><button type="button" aria-label="Close" @click="emit('close')"><AtomsIcon name="close" /></button></header>
          <div class="ds__body"><slot /></div>
          <footer v-if="$slots.footer" class="ds__foot"><slot name="footer" /></footer>
        </aside>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.ds { position: fixed; inset: 0; background: rgba(0,0,0,.4); z-index: 150; }
.ds__panel { position: absolute; top: 0; bottom: 0; width: min(430px, 92vw); background: var(--paper); display: flex; flex-direction: column; transition: transform .28s var(--ease); }
.ds__panel--right { right: 0; }
.ds__panel--left { left: 0; }
.ds__head { display: flex; justify-content: space-between; align-items: center; padding: 22px 22px; border-bottom: 1px solid var(--line); }
.ds__head h2 { font-family: var(--serif); font-size: 26px; font-weight: 400; margin: 0; }
.ds__body { flex: 1; overflow: auto; padding: 0 20px; }
.ds__foot { padding: 16px 20px; border-top: 1px solid var(--line); }
.slide-right-enter-active, .slide-right-leave-active, .slide-left-enter-active, .slide-left-leave-active { transition: background .28s; }
.slide-right-enter-from, .slide-right-leave-to, .slide-left-enter-from, .slide-left-leave-to { background: rgba(0,0,0,0); }
.slide-right-enter-from .ds__panel, .slide-right-leave-to .ds__panel { transform: translateX(100%); }
.slide-left-enter-from .ds__panel, .slide-left-leave-to .ds__panel { transform: translateX(-100%); }
</style>
