<script setup lang="ts">
/** Atom: tüm butonlar ve buton görünümlü linkler. `to` verilirse NuxtLink olur. */
const props = withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'link'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit'
  to?: string
  block?: boolean
  loading?: boolean
  disabled?: boolean
}>(), { variant: 'primary', size: 'md', type: 'button', to: undefined, block: false, loading: false, disabled: false })
const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : 'button'))
</script>

<template>
  <component
    :is="tag"
    :to="to"
    :type="to ? undefined : type"
    :disabled="to ? undefined : disabled || loading"
    :aria-busy="loading || undefined"
    :class="['btn', `btn--${variant}`, `btn--${size}`, { 'btn--block': block, 'btn--loading': loading }]"
  >
    <span class="btn__label"><slot /></span>
  </component>
</template>

<style scoped>
.btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 1px solid var(--ink); font-family: var(--extended); font-size: 11px; font-weight: 400; letter-spacing: .14em; text-transform: uppercase; transition: background .2s var(--ease), color .2s var(--ease), opacity .2s; position: relative; white-space: nowrap; }
.btn--sm { height: 36px; padding: 0 16px; }
.btn--md { height: 46px; padding: 0 24px; }
.btn--lg { height: 54px; padding: 0 32px; }
.btn--primary { background: var(--ink); color: var(--paper); }
.btn--primary:hover:not(:disabled) { background: #333; }
.btn--secondary { background: var(--paper); color: var(--ink); }
.btn--secondary:hover:not(:disabled) { background: var(--ink); color: var(--paper); }
.btn--ghost { border-color: transparent; background: transparent; }
.btn--link { border: 0; height: auto; padding: 0; text-decoration: underline; text-underline-offset: 3px; letter-spacing: .04em; text-transform: none; font-weight: 400; font-size: 13px; }
.btn--block { width: 100%; }
.btn:disabled { opacity: .45; cursor: not-allowed; }
.btn__label { display: inline-flex; align-items: center; gap: 8px; }
.btn--loading .btn__label { opacity: 0; }
.btn--loading::after { content: ''; position: absolute; width: 16px; height: 16px; border: 2px solid currentColor; border-right-color: transparent; border-radius: 50%; animation: spin .7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
