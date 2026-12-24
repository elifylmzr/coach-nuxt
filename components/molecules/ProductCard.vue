<script setup lang="ts">
/** Molecule: ürün kartı. Favori/hızlı bakış eylemleri emit edilir; store'a dokunmaz. */
import type { Product } from '~/types'
type CardProduct = Pick<Product, 'id' | 'name' | 'price' | 'compareAtPrice' | 'art' | 'images' | 'brandName' | 'rating' | 'reviewCount' | 'isNew' | 'isBestSeller' | 'variants'>
const props = withDefaults(defineProps<{ product: CardProduct; favorite?: boolean; quickView?: boolean }>(), { favorite: false, quickView: true })
defineEmits<{ toggleFavorite: []; quickView: [] }>()
// İlk varyantın fotoğrafları; ikinci fotoğraf hover'da gösterilir
const images = computed(() => props.product.variants[0]?.images ?? props.product.images)
const colour = computed(() => props.product.variants[0]?.colorName ?? '')
const more = computed(() => props.product.variants.length - 1)
</script>

<template>
  <article class="pc">
    <div class="pc__media">
      <NuxtLink :to="`/product/${product.id}`" :aria-label="product.name">
        <AtomsProductImage v-if="images[0]" :src="images[0]" :hover-src="images[1]" :alt="product.name" />
        <AtomsProductArt v-else :art="product.art" :alt="product.name" />
      </NuxtLink>
      <div class="pc__badges">
        <AtomsBadge v-if="product.compareAtPrice" tone="sale">Sale</AtomsBadge>
        <AtomsBadge v-else-if="product.isBestSeller">Bestseller</AtomsBadge>
        <AtomsBadge v-else-if="product.isNew">New</AtomsBadge>
      </div>
      <button type="button" class="pc__fav" :aria-pressed="favorite" :aria-label="favorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`" @click="$emit('toggleFavorite')">
        <AtomsIcon :name="favorite ? 'heart-filled' : 'heart'" :size="18" />
      </button>
      <button v-if="quickView" type="button" class="pc__qv" @click="$emit('quickView')">Quick view</button>
    </div>
    <div class="pc__body">
      <NuxtLink :to="`/product/${product.id}`" class="pc__name">{{ product.name }}</NuxtLink>
      <p class="pc__colour">{{ colour }}<template v-if="more > 0"> · +{{ more }} colour{{ more > 1 ? 's' : '' }}</template></p>
      <MoleculesProductPrice :price="product.price" :compare-at="product.compareAtPrice" :show-badge="false" />
      <p v-if="product.reviewCount" class="pc__rating"><AtomsRating :value="product.rating" :size="11" /> <span>{{ product.rating.toFixed(1) }} ({{ product.reviewCount }})</span></p>
    </div>
  </article>
</template>

<style scoped>
.pc__media { position: relative; aspect-ratio: 4/5; overflow: hidden; background: var(--photo); }
.pc__media > a { display: block; height: 100%; }
.pc__badges { position: absolute; top: 10px; left: 10px; display: flex; gap: 6px; }
.pc__badges :deep(.badge) { font-family: var(--extended); font-weight: 400; border: 0; }
.pc__fav { position: absolute; top: 6px; right: 6px; width: 36px; height: 36px; display: grid; place-items: center; opacity: 0; transition: opacity .2s; }
.pc:hover .pc__fav, .pc__fav[aria-pressed="true"], .pc__fav:focus-visible { opacity: 1; }
.pc__qv { position: absolute; left: 10px; right: 10px; bottom: 10px; height: 38px; background: rgba(255,255,255,.95); font-family: var(--extended); font-size: 10px; letter-spacing: .14em; text-transform: uppercase; opacity: 0; transform: translateY(6px); transition: .2s var(--ease); }
.pc:hover .pc__qv, .pc__qv:focus-visible { opacity: 1; transform: none; }
@media (hover: none) { .pc__qv { display: none; } .pc__fav { opacity: 1; } }
.pc__body { padding: 12px 0 0; display: flex; flex-direction: column; gap: 4px; }
.pc__name { font-size: 13px; line-height: 1.35; }
.pc__name:hover { text-decoration: underline; }
.pc__colour { font-size: 12px; color: var(--muted); margin: 0 0 4px; }
.pc__body :deep(.price) { font-size: 13px; }
.pc__rating { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--muted); margin: 2px 0 0; }
</style>
