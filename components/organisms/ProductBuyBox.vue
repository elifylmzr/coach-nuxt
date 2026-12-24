<script setup lang="ts">
/** Organism: ürün satın alma kutusu — koleksiyon, ad, puan, fiyat, renk, açıklama, adet, sepete ekle, istek listesi, detaylar */
import type { Product } from '~/types'
const props = withDefaults(defineProps<{ product: Product; compact?: boolean }>(), { compact: false })
const emit = defineEmits<{ variant: [id: string] }>()
const { addToCart } = useCart()
const favorites = useFavoritesStore()
const toast = useToast()
const variantId = ref(props.product.variants.find((v) => v.inStock)?.id ?? props.product.variants[0]?.id ?? '')
watch(variantId, (v) => emit('variant', v), { immediate: true })
const variant = computed(() => props.product.variants.find((v) => v.id === variantId.value))
const qty = ref(1)
const adding = ref(false)
const add = async (): Promise<void> => { adding.value = true; try { await addToCart(props.product, variant.value, qty.value) } finally { adding.value = false } }
const fav = async (): Promise<void> => { const added = await favorites.toggle(props.product.id); toast.success(added ? 'Added to your wishlist' : 'Removed from your wishlist') }
/** "Material: Leather" → { label, value } */
const details = computed(() => [
  ...props.product.details.map((d) => { const [label, ...rest] = d.split(': '); return { label: label ?? '', value: rest.join(': ') } }),
  { label: 'Dimensions', value: props.product.dimensions },
].map((d) => (d.label === 'Colour' && variant.value ? { ...d, value: variant.value.colorName } : d)))
</script>

<template>
  <div class="bb">
    <p class="eyebrow muted"><NuxtLink :to="`/brand/${product.brandSlug}`">{{ product.brandName }} collection</NuxtLink></p>
    <h1 class="bb__name">{{ product.name }}</h1>
    <p v-if="product.reviewCount" class="bb__rating"><AtomsRating :value="product.rating" :size="12" /> <a href="#reviews">{{ product.rating.toFixed(1) }} · {{ product.reviewCount }} reviews</a></p>
    <MoleculesProductPrice :price="product.price" :compare-at="product.compareAtPrice" />
    <MoleculesColorPicker v-model="variantId" :variants="product.variants" :size="26" show-label />
    <p v-if="!compact" class="bb__desc">{{ product.description }}</p>
    <div class="bb__row">
      <MoleculesQuantitySelector v-model="qty" />
      <span :class="['bb__stock', { 'bb__stock--out': !variant?.inStock }]">{{ variant?.inStock ? 'In stock' : 'Out of stock' }}</span>
    </div>
    <AtomsButton block size="lg" :loading="adding" :disabled="!variant?.inStock" @click="add">Add to bag</AtomsButton>
    <button type="button" class="bb__fav" :aria-pressed="favorites.has(product.id)" @click="fav">
      <AtomsIcon :name="favorites.has(product.id) ? 'heart-filled' : 'heart'" :size="16" />
      {{ favorites.has(product.id) ? 'In your wishlist' : 'Add to wishlist' }}
    </button>
    <template v-if="!compact">
      <MoleculesAccordionItem title="Details" default-open>
        <dl class="bb__details"><div v-for="d in details" :key="d.label"><dt>{{ d.label }}</dt><dd>{{ d.value }}</dd></div></dl>
      </MoleculesAccordionItem>
      <MoleculesAccordionItem title="Delivery & returns">
        <p>Complimentary standard delivery on orders over £250. Standard delivery £4.95, express £12. Return unworn items within 30 days. <NuxtLink to="/returns">Read more</NuxtLink></p>
      </MoleculesAccordionItem>
    </template>
    <NuxtLink v-else :to="`/product/${product.id}`" class="link-arrow">View full details</NuxtLink>
  </div>
</template>

<style scoped>
.bb { display: flex; flex-direction: column; gap: 16px; }
.bb > .eyebrow { margin: 0; }
.bb__name { font-size: clamp(28px, 3vw, 40px); margin: 0; }
.bb__rating { display: flex; align-items: center; gap: 8px; font-size: 12px; color: var(--muted); margin: -4px 0 0; }
.bb :deep(.pp .price) { font-size: 20px; }
.bb__desc { font-size: 14px; line-height: 1.7; margin: 0; max-width: 520px; }
.bb__row { display: flex; align-items: center; gap: 16px; }
.bb__row :deep(.qs) { height: 46px; }
.bb__stock { font-size: 12px; color: var(--muted); }
.bb__stock--out { color: var(--sale); }
.bb__fav { display: inline-flex; align-items: center; gap: 8px; align-self: flex-start; font-family: var(--extended); font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
.bb__details { margin: 0; font-size: 13px; }
.bb__details div { display: grid; grid-template-columns: 140px 1fr; padding: 5px 0; }
.bb__details dt { color: var(--muted); }
.bb__details dd { margin: 0; }
</style>
