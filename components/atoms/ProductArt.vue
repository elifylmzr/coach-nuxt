<script setup lang="ts">
/**
 * Atom: ürün görseli. Telif nedeniyle gerçek ürün fotoğrafı yerine
 * ürünün şekil/renk bilgisinden üretilen özgün SVG çizim kullanılır.
 * `angle` galeri için farklı açılar üretir.
 */
import type { ProductArt } from '~/types'
const props = withDefaults(defineProps<{ art: ProductArt; alt: string; angle?: 0 | 1 | 2 | 3; background?: string }>(), { angle: 0, background: '#f5f2ec' })
const shade = (hex: string, amt: number): string => {
  const n = parseInt(hex.slice(1), 16)
  const c = (s: number): number => Math.max(0, Math.min(255, ((n >> s) & 255) + amt))
  return `#${((c(16) << 16) | (c(8) << 8) | c(0)).toString(16).padStart(6, '0')}`
}
const dark = computed(() => shade(props.art.color, -28))
const light = computed(() => shade(props.art.color, 22))
const transform = computed(() => ['', 'translate(400 0) scale(-1 1)', 'translate(40 30) scale(.9)', 'translate(-30 10) rotate(-6 200 250)'][props.angle])
</script>

<template>
  <svg class="art" viewBox="0 0 400 500" role="img" :aria-label="alt" preserveAspectRatio="xMidYMid slice">
    <rect width="400" height="500" :fill="background" />
    <ellipse cx="200" cy="420" rx="130" ry="14" fill="#000" opacity=".07" />
    <g :transform="transform">
      <template v-if="art.shape === 'tote'">
        <path d="M140 170 C140 110 260 110 260 170" fill="none" :stroke="dark" stroke-width="12" />
        <path d="M95 170 h210 l22 240 h-254 z" :fill="art.color" />
        <path d="M95 170 h210 l4 40 h-218 z" :fill="light" opacity=".5" />
        <rect x="188" y="205" width="24" height="14" rx="2" :fill="art.accent" />
      </template>
      <template v-else-if="art.shape === 'shoulder'">
        <path d="M120 200 C120 90 280 90 280 200" fill="none" :stroke="dark" stroke-width="10" />
        <rect x="80" y="195" width="240" height="190" rx="22" :fill="art.color" />
        <path d="M80 217 a22 22 0 0122-22 h196 a22 22 0 0122 22 v58 h-240 z" :fill="dark" />
        <rect x="186" y="258" width="28" height="34" rx="4" :fill="art.accent" />
        <rect x="193" y="266" width="14" height="10" rx="2" :fill="dark" />
      </template>
      <template v-else-if="art.shape === 'crossbody'">
        <path d="M110 230 L200 60 L290 230" fill="none" :stroke="dark" stroke-width="6" />
        <rect x="100" y="225" width="200" height="150" rx="14" :fill="art.color" />
        <path d="M100 239 a14 14 0 0114-14 h172 a14 14 0 0114 14 v50 l-100 30 -100-30 z" :fill="dark" />
        <circle cx="200" cy="312" r="10" :fill="art.accent" />
      </template>
      <template v-else-if="art.shape === 'mini'">
        <path d="M150 250 C150 170 250 170 250 250" fill="none" :stroke="art.accent" stroke-width="5" stroke-dasharray="10 5" />
        <rect x="125" y="245" width="150" height="120" rx="30" :fill="art.color" />
        <path d="M135 275 q65 -30 130 0 M135 305 q65 -30 130 0 M135 335 q65 -30 130 0" :stroke="dark" stroke-width="3" fill="none" opacity=".6" />
        <rect x="188" y="252" width="24" height="16" rx="3" :fill="art.accent" />
      </template>
      <template v-else-if="art.shape === 'wallet'">
        <rect x="90" y="190" width="220" height="140" rx="10" :fill="art.color" />
        <path d="M90 200 a10 10 0 0110 -10 h200 a10 10 0 0110 10 v40 h-220 z" :fill="dark" />
        <rect x="262" y="226" width="40" height="28" rx="5" :fill="art.accent" />
        <line x1="104" y1="300" x2="296" y2="300" :stroke="light" stroke-width="2" stroke-dasharray="6 4" />
      </template>
      <template v-else-if="art.shape === 'backpack'">
        <path d="M165 120 C165 85 235 85 235 120" fill="none" :stroke="dark" stroke-width="10" />
        <rect x="105" y="115" width="190" height="280" rx="40" :fill="art.color" />
        <rect x="135" y="250" width="130" height="110" rx="16" :fill="dark" />
        <rect x="150" y="140" width="100" height="8" rx="4" :fill="art.accent" />
        <rect x="190" y="262" width="20" height="14" rx="3" :fill="art.accent" />
      </template>
      <template v-else-if="art.shape === 'shoe'">
        <path d="M70 330 C80 260 140 240 180 235 L230 260 C270 280 320 290 335 320 L335 345 H70 z" :fill="art.color" />
        <path d="M70 345 H335 v18 H70 z" fill="#f1ede6" stroke="#d7d1c6" />
        <path d="M180 235 L230 260 L220 280 L172 255 z" :fill="dark" />
        <circle cx="200" cy="262" r="3" :fill="art.accent" /><circle cx="215" cy="270" r="3" :fill="art.accent" />
      </template>
      <template v-else>
        <rect x="40" y="235" width="320" height="34" rx="6" :fill="art.color" />
        <rect x="285" y="225" width="58" height="54" rx="8" fill="none" :stroke="art.accent" stroke-width="8" />
        <circle v-for="x in [90, 130, 170, 210]" :key="x" :cx="x" cy="252" r="4" :fill="dark" />
      </template>
    </g>
  </svg>
</template>

<style scoped>
.art { width: 100%; height: 100%; display: block; }
</style>
