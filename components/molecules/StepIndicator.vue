<script setup lang="ts">
/** Molecule: ödeme adım göstergesi */
defineProps<{ steps: { key: string; label: string }[]; current: string; done: string[] }>()
</script>

<template>
  <ol class="si">
    <li v-for="(s, i) in steps" :key="s.key" :class="{ on: s.key === current, done: done.includes(s.key) }" :aria-current="s.key === current ? 'step' : undefined">
      <span class="si__n"><AtomsIcon v-if="done.includes(s.key) && s.key !== current" name="check" :size="14" /><template v-else>{{ i + 1 }}</template></span>
      <span class="si__l">{{ s.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.si { display: flex; justify-content: center; gap: clamp(12px, 4vw, 48px); list-style: none; margin: 0; padding: 0; }
.si li { display: flex; align-items: center; gap: 8px; font-size: 12px; letter-spacing: .1em; text-transform: uppercase; color: var(--muted); }
.si__n { width: 26px; height: 26px; border-radius: 50%; border: 1px solid currentColor; display: grid; place-items: center; font-size: 12px; }
.si li.on, .si li.done { color: var(--ink); }
.si li.on .si__n { background: var(--ink); color: var(--paper); border-color: var(--ink); }
@media (max-width: 520px) { .si__l { display: none; } .si li.on .si__l { display: inline; } }
</style>
