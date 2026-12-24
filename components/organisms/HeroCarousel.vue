<script setup lang="ts">
/** Organism: ana sayfa hero alanı — solda metin (kum zemin), sağda görsel + etiket. Birden çok slaytta otomatik geçiş. */
import type { Banner } from '~/types'
const props = defineProps<{ banners: Banner[] }>()
const index = ref(0)
const paused = ref(false)
const go = (i: number): void => { index.value = (i + props.banners.length) % props.banners.length }
let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => { timer = setInterval(() => { if (!paused.value) go(index.value + 1) }, 7000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section class="hc" aria-roledescription="carousel" aria-label="Featured" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
    <div class="hc__track" :style="{ transform: `translateX(-${index * 100}%)` }">
      <div v-for="(b, i) in banners" :key="b.id" class="hc__slide" role="group" aria-roledescription="slide" :aria-label="`${i + 1} of ${banners.length}`" :aria-hidden="i !== index">
        <div class="hc__text" :style="{ background: b.background, color: b.foreground }">
          <p class="eyebrow">{{ b.eyebrow }}</p>
          <h1 v-if="i === 0" class="hc__h">{{ b.title }}</h1><h2 v-else class="hc__h">{{ b.title }}</h2>
          <p class="hc__p">{{ b.text }}</p>
          <NuxtLink :to="b.ctaTo" :class="['hc__cta', { 'hc__cta--inv': b.foreground === '#ffffff' }]" :tabindex="i === index ? 0 : -1">{{ b.ctaLabel }}</NuxtLink>
        </div>
        <div class="hc__art">
          <AtomsProductImage :src="b.image" :alt="b.caption" :eager="i === 0" />
          <span class="hc__cap">{{ b.caption }}</span>
        </div>
      </div>
    </div>
    <template v-if="banners.length > 1">
      <button type="button" class="hc__arrow hc__arrow--l" aria-label="Previous slide" @click="go(index - 1)"><AtomsIcon name="chevron-left" :size="18" /></button>
      <button type="button" class="hc__arrow hc__arrow--r" aria-label="Next slide" @click="go(index + 1)"><AtomsIcon name="chevron-right" :size="18" /></button>
      <div class="hc__dots">
        <button v-for="(b, i) in banners" :key="b.id" type="button" :class="{ on: i === index }" :aria-label="`Go to slide ${i + 1}`" :aria-current="i === index" @click="go(i)" />
      </div>
    </template>
  </section>
</template>

<style scoped>
.hc { position: relative; overflow: hidden; }
.hc__track { display: flex; transition: transform .7s var(--ease); }
.hc__slide { flex: 0 0 100%; display: grid; grid-template-columns: 1fr 1fr; min-height: clamp(420px, 50vw, 720px); }
.hc__text { display: flex; flex-direction: column; justify-content: center; padding: 48px clamp(24px, 7vw, 100px); }
.hc__h { font-size: clamp(40px, 5.4vw, 76px); line-height: 1.02; margin: 18px 0 26px; max-width: 520px; }
.hc__p { max-width: 380px; font-size: 14px; line-height: 1.6; }
.hc__cta { align-self: flex-start; margin-top: 18px; padding: 15px 26px; background: var(--ink); color: var(--paper); font-family: var(--extended); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.hc__cta--inv { background: transparent; border: 1px solid var(--paper); }
.hc__art { position: relative; background: var(--photo); }
.hc__art :deep(.pimg) { position: absolute; inset: 0; }
.hc__cap { position: absolute; left: 24px; bottom: 24px; background: var(--paper); padding: 8px 12px; font-family: var(--extended); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; }
.hc__arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 40px; height: 40px; background: rgba(255,255,255,.85); display: grid; place-items: center; }
.hc__arrow--l { left: 12px; } .hc__arrow--r { right: 12px; }
.hc__dots { position: absolute; bottom: 22px; right: 24px; display: flex; gap: 8px; }
.hc__dots button { width: 24px; height: 2px; background: rgba(0,0,0,.25); }
.hc__dots button.on { background: var(--ink); }
@media (max-width: 767px) {
  .hc__slide { grid-template-columns: 1fr; grid-template-rows: 360px auto; }
  .hc__art { grid-row: 1; }
  .hc__text { padding: 28px 20px 52px; }
  .hc__arrow { display: none; }
}
</style>
