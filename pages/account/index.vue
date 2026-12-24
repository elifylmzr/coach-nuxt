<script setup lang="ts">
/** Profilim — Firestore `users` belgesi */
useSeoMeta({ title: 'My Profile' })
const auth = useAuthStore()
const toast = useToast()
const p = auth.profile
const form = useFormValidation(
  { firstName: p?.firstName ?? '', lastName: p?.lastName ?? '', phone: p?.phone ?? '' },
  { firstName: [required('First name')], lastName: [required('Last name')], phone: [(v) => v === '' || ukPhone(v)] },
)
const marketing = ref(p?.marketingOptIn ?? false)
const saving = ref(false)
const save = async (): Promise<void> => {
  if (!form.validate()) return
  saving.value = true
  try { await auth.updateProfile({ ...form.values, marketingOptIn: marketing.value }); toast.success('Profile updated') } catch { toast.error('Could not save profile') } finally { saving.value = false }
}
</script>

<template>
  <div>
    <h2>My Profile</h2>
    <p class="muted">Signed in as {{ auth.user?.email }}</p>
    <form class="pf" novalidate @submit.prevent="save">
      <MoleculesFormField id="pf-first" label="First name" :error="form.errors.firstName" required>
        <AtomsInput id="pf-first" v-model="form.values.firstName" :invalid="!!form.errors.firstName" @blur="form.touch('firstName')" />
      </MoleculesFormField>
      <MoleculesFormField id="pf-last" label="Last name" :error="form.errors.lastName" required>
        <AtomsInput id="pf-last" v-model="form.values.lastName" :invalid="!!form.errors.lastName" @blur="form.touch('lastName')" />
      </MoleculesFormField>
      <MoleculesFormField id="pf-phone" label="Phone" :error="form.errors.phone" class="full">
        <AtomsInput id="pf-phone" v-model="form.values.phone" type="tel" :invalid="!!form.errors.phone" @blur="form.touch('phone')" />
      </MoleculesFormField>
      <AtomsCheckbox v-model="marketing" label="Email me about new arrivals and offers" class="full" />
      <div class="full"><AtomsButton type="submit" :loading="saving">Save changes</AtomsButton></div>
    </form>
  </div>
</template>

<style scoped>
.pf { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; max-width: 640px; margin-top: 24px; }
.full { grid-column: 1 / -1; }
@media (max-width: 520px) { .pf { grid-template-columns: 1fr; } }
</style>
