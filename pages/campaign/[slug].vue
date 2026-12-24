<script setup lang="ts">
/** Kampanya / indirim sayfası — SSR, dinamik rota. Geri sayım istemcide çalışır. */
import type { Campaign } from '~/types'
const route = useRoute()
const slug = computed(() => String(route.params.slug))
const { data: campaign } = await useAsyncData(() => `campaign:${slug.value}`, () => apiFetch<Campaign>(`/campaigns/${slug.value}`), { watch: [slug] })
if (!campaign.value) throw createError({ statusCode: 404, statusMessage: 'Campaign not found', fatal: true })
const { data, status, error, refresh, setFilter, clearFilters, activeFilterCount } = useProducts('campaign', () => ({ campaign: slug.value }))
usePageSeo({ title: () => campaign.value?.title ?? 'Offers', description: () => campaign.value?.subtitle ?? '' })
const now = ref<number | null>(null)
let t: ReturnType<typeof setInterval> | undefined
onMounted(() => { now.value = Date.now(); t = setInterval(() => { now.value = Date.now() }, 60000) })
onBeforeUnmount(() => clearInterval(t))
const remaining = computed(() => {
  if (now.value === null || !campaign.value) return ''
  const ms = new Date(campaign.value.endsAt).getTime() - now.value
  if (ms <= 0) return 'Ended'
  const d = Math.floor(ms / 86400000); const h = Math.floor((ms % 86400000) / 3600000)
  return `Ends in ${d}d ${h}h`
})
</script>

<template>
  <div>
    <section v-if="campaign" class="ch" :style="{ background: campaign.heroColor }">
      <div class="container ch__inner">
        <AtomsBadge tone="dark">{{ campaign.discountLabel }}</AtomsBadge>
        <h1>{{ campaign.title }}</h1>
        <p>{{ campaign.subtitle }}</p>
        <p class="ch__timer" aria-live="polite">{{ remaining }}&nbsp;</p>
      </div>
    </section>
    <div class="container">
      <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: campaign?.title ?? '' }]" />
      <OrganismsProductListing :result="data" :status="status" :error="error" :active-filter-count="activeFilterCount" @filter="setFilter" @clear="clearFilters" @retry="refresh()" />
    </div>
  </div>
</template>

<style scoped>
.ch { color: #fff; text-align: center; }
.ch__inner { padding: clamp(40px, 7vw, 80px) var(--gutter); display: flex; flex-direction: column; align-items: center; gap: 8px; }
.ch :deep(.badge--dark) { background: #fff; color: var(--ink); }
.ch__timer { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; opacity: .85; }
</style>
