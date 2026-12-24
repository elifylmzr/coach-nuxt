<script setup lang="ts">
/** Organism: ürün yorumları — örnek yorumlar (Express) + kullanıcı yorumları (Firestore `reviews`) + yorum yazma */
import type { SeedReview, UserReview } from '~/types'
const props = defineProps<{ productId: string; seed: SeedReview[] }>()
const auth = useAuthStore()
const orders = useOrdersStore()
const ui = useUiStore()
const toast = useToast()
const mine = ref<UserReview[]>([])
const loadMine = async (): Promise<void> => {
  const b = auth.backend()
  mine.value = b ? await b.listWhere<UserReview>('reviews', 'productId', props.productId) : []
}
onMounted(() => { void auth.waitUntilReady().then(loadMine) })
const all = computed(() => [...mine.value, ...props.seed])
const avg = computed(() => (all.value.length ? all.value.reduce((s, r) => s + r.rating, 0) / all.value.length : 0))

const writing = ref(false)
const rating = ref('5')
const form = useFormValidation({ title: '', body: '' }, { title: [required('Title')], body: [required('Review'), minLength(20, 'Review')] })
const submitting = ref(false)
const submit = async (): Promise<void> => {
  if (!form.validate()) return
  submitting.value = true
  try {
    await orders.addReview({ productId: props.productId, rating: Number(rating.value), title: form.values.title, body: form.values.body })
    await loadMine()
    form.reset(); writing.value = false
    toast.success('Thanks for your review!')
  } catch (e) { toast.error(e instanceof Error ? e.message : 'Could not save review') } finally { submitting.value = false }
}
const startWriting = (): void => { if (auth.isLoggedIn) writing.value = true; else ui.openModal('login') }
</script>

<template>
  <section id="reviews" class="rs section">
    <div class="rs__head">
      <div>
        <h2>Reviews</h2>
        <p v-if="all.length" class="rs__avg"><AtomsRating :value="avg" :size="18" /> {{ avg.toFixed(1) }} out of 5 · {{ all.length }} reviews</p>
      </div>
      <AtomsButton variant="secondary" @click="startWriting">Write a review</AtomsButton>
    </div>
    <form v-if="writing" class="rs__form" novalidate @submit.prevent="submit">
      <MoleculesFormField id="rv-rating" label="Rating">
        <AtomsSelect id="rv-rating" v-model="rating" :options="[5,4,3,2,1].map(n => ({ value: String(n), label: `${n} star${n > 1 ? 's' : ''}` }))" />
      </MoleculesFormField>
      <MoleculesFormField id="rv-title" label="Title" :error="form.errors.title" required>
        <AtomsInput id="rv-title" v-model="form.values.title" :invalid="!!form.errors.title" @blur="form.touch('title')" />
      </MoleculesFormField>
      <MoleculesFormField id="rv-body" label="Your review" :error="form.errors.body" required>
        <AtomsTextarea id="rv-body" v-model="form.values.body" :invalid="!!form.errors.body" @blur="form.touch('body')" />
      </MoleculesFormField>
      <div class="rs__btns"><AtomsButton type="submit" :loading="submitting">Submit review</AtomsButton><AtomsButton variant="link" @click="writing = false">Cancel</AtomsButton></div>
    </form>
    <MoleculesEmptyState v-if="!all.length" icon="info" title="No reviews yet" text="Be the first to review this product." />
    <MoleculesReviewItem v-for="r in all" :key="r.id" :review="r" />
  </section>
</template>

<style scoped>
.rs { border-top: 1px solid var(--line); }
.rs__head { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; }
.rs__avg { display: flex; align-items: center; gap: 8px; font-size: 14px; }
.rs__form { display: grid; gap: 16px; max-width: 560px; padding: 24px; background: var(--sand); margin: 16px 0; }
.rs__btns { display: flex; gap: 16px; align-items: center; }
</style>
