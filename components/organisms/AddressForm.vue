<script setup lang="ts">
/** Organism: adres formu (adres penceresi + ödeme adres adımı). İstemci taraflı doğrulama içerir. */
import type { Address } from '~/types'
const props = withDefaults(defineProps<{ initial?: Partial<Address> | null; submitLabel?: string; showLabel?: boolean; showDefault?: boolean; showEmail?: boolean; initialEmail?: string; loading?: boolean }>(),
  { initial: null, submitLabel: 'Save address', showLabel: true, showDefault: true, showEmail: false, initialEmail: '', loading: false })
const emit = defineEmits<{ submit: [address: Address, email: string]; cancel: [] }>()
const a = props.initial ?? {}
const form = useFormValidation(
  { email: props.initialEmail, label: a.label ?? 'Home', firstName: a.firstName ?? '', lastName: a.lastName ?? '', line1: a.line1 ?? '', line2: a.line2 ?? '', city: a.city ?? '', postcode: a.postcode ?? '', phone: a.phone ?? '' },
  {
    email: props.showEmail ? [required('Email'), email] : [],
    firstName: [required('First name')], lastName: [required('Last name')], line1: [required('Address line 1')],
    city: [required('Town / City')], postcode: [required('Postcode'), ukPostcode], phone: [required('Phone'), ukPhone],
  },
)
const isDefault = ref(a.isDefault ?? false)
const submit = (): void => {
  if (!form.validate()) {
    if (import.meta.client) document.querySelector<HTMLElement>('.af [aria-invalid="true"]')?.focus()
    return
  }
  const v = form.values
  emit('submit', { id: a.id ?? '', label: v.label, firstName: v.firstName, lastName: v.lastName, line1: v.line1, line2: v.line2, city: v.city, postcode: v.postcode.toUpperCase(), country: 'United Kingdom', phone: v.phone, isDefault: isDefault.value }, v.email)
}
type Field = 'firstName' | 'lastName' | 'line1' | 'line2' | 'city' | 'postcode' | 'phone'
const fields: { key: Field; label: string; auto: string; req: boolean; half?: boolean }[] = [
  { key: 'firstName', label: 'First name', auto: 'given-name', req: true, half: true },
  { key: 'lastName', label: 'Last name', auto: 'family-name', req: true, half: true },
  { key: 'line1', label: 'Address line 1', auto: 'address-line1', req: true },
  { key: 'line2', label: 'Address line 2 (optional)', auto: 'address-line2', req: false },
  { key: 'city', label: 'Town / City', auto: 'address-level2', req: true, half: true },
  { key: 'postcode', label: 'Postcode', auto: 'postal-code', req: true, half: true },
  { key: 'phone', label: 'Phone', auto: 'tel', req: true },
]
</script>

<template>
  <form class="af" novalidate @submit.prevent="submit">
    <MoleculesFormField v-if="showEmail" id="af-email" label="Email (for order updates)" :error="form.errors.email" required class="af__full">
      <AtomsInput id="af-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errors.email" @blur="form.touch('email')" />
    </MoleculesFormField>
    <MoleculesFormField v-if="showLabel" id="af-label" label="Address name" class="af__full" hint="e.g. Home, Work">
      <AtomsInput id="af-label" v-model="form.values.label" />
    </MoleculesFormField>
    <MoleculesFormField v-for="f in fields" :id="`af-${f.key}`" :key="f.key" :label="f.label" :error="form.errors[f.key]" :required="f.req" :class="f.half ? '' : 'af__full'">
      <AtomsInput :id="`af-${f.key}`" v-model="form.values[f.key]" :autocomplete="f.auto" :invalid="!!form.errors[f.key]" @blur="form.touch(f.key)" />
    </MoleculesFormField>
    <AtomsCheckbox v-if="showDefault" v-model="isDefault" label="Set as default address" class="af__full" />
    <div class="af__btns af__full">
      <AtomsButton type="submit" :loading="loading">{{ submitLabel }}</AtomsButton>
      <slot name="secondary" />
    </div>
  </form>
</template>

<style scoped>
.af { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.af__full { grid-column: 1 / -1; }
.af__btns { display: flex; gap: 16px; align-items: center; }
@media (max-width: 520px) { .af { grid-template-columns: 1fr; } }
</style>
