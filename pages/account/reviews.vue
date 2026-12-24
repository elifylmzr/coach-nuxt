<script setup lang="ts">
/** Yorumlarım — Firestore `reviews` where userId == uid */
useSeoMeta({ title: 'My Reviews' })
const orders = useOrdersStore()
const toast = useToast()
onMounted(() => { void orders.fetchMine() })
const remove = async (id: string): Promise<void> => { await orders.removeReview(id); toast.show('Review deleted') }
</script>

<template>
  <div>
    <h2>My Reviews</h2>
    <AtomsSpinner v-if="orders.loading && !orders.reviews.length" />
    <MoleculesEmptyState v-else-if="!orders.reviews.length" icon="info" title="You haven’t written any reviews" text="Open any product page and choose “Write a review”." />
    <div v-for="r in orders.reviews" v-else :key="r.id">
      <NuxtLink :to="`/product/${r.productId}`" class="prod">View product</NuxtLink>
      <MoleculesReviewItem :review="r" removable @remove="remove(r.id)" />
    </div>
  </div>
</template>

<style scoped>
.prod { font-size: 12px; text-decoration: underline; display: inline-block; margin-top: 16px; }
</style>
