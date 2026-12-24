<script setup lang="ts">
/** Ödeme adım 3: ödeme bilgisi (simülasyon). Kart numarası Luhn ile doğrulanır, yalnızca son 4 hane saklanır. */
import type { PaymentMethod } from '~/types'
definePageMeta({ checkoutStep: 'payment', middleware: ['checkout-step'] })
const checkout = useCheckoutStore()
const toast = useToast()
const method = ref<PaymentMethod>('card')
const form = useFormValidation({ holder: '', number: '', expiry: '', cvc: '' }, {
  holder: [required('Name on card')], number: [required('Card number'), cardNumber], expiry: [required('Expiry date'), expiry], cvc: [required('Security code'), cvc],
})
const accept = ref(false)
const acceptError = ref('')
const placing = ref(false)
const formatCard = (v: string): string => v.replace(/\D/g, '').slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 ')
watch(() => form.values.number, (v) => { const f = formatCard(v); if (f !== v) form.values.number = f })
watch(() => form.values.expiry, (v) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  if (d.length > 2) { const f = `${d.slice(0, 2)}/${d.slice(2)}`; if (f !== v) form.values.expiry = f }
})

const place = async (): Promise<void> => {
  const cardOk = method.value !== 'card' || form.validate()
  acceptError.value = accept.value ? '' : 'Please accept the terms to continue'
  if (!cardOk || !accept.value) return
  placing.value = true
  try {
    const digits = form.values.number.replace(/\s/g, '')
    const id = await checkout.placeOrder({ method: method.value, cardHolder: method.value === 'card' ? form.values.holder : '', cardLast4: method.value === 'card' ? digits.slice(-4) : '' })
    await navigateTo(`/order/${id}`)
  } catch (e) { toast.error(e instanceof Error ? e.message : 'Payment failed') } finally { placing.value = false }
}
</script>

<template>
  <div>
    <h1 class="h">Payment</h1>
    <p class="notice">This is a demo. Use test card <strong>4242 4242 4242 4242</strong>, any future date and any 3-digit code. Nothing is charged.</p>
    <fieldset class="pm">
      <legend class="sr-only">Payment method</legend>
      <AtomsRadio v-model="method" name="pm" value="card" label="Credit / debit card" />
      <AtomsRadio v-model="method" name="pm" value="paypal" label="PayPal (simulated)" />
      <AtomsRadio v-model="method" name="pm" value="klarna" label="Klarna – pay in 3 (simulated)" />
    </fieldset>
    <form class="card" novalidate @submit.prevent="place">
      <template v-if="method === 'card'">
        <MoleculesFormField id="cc-name" label="Name on card" :error="form.errors.holder" required class="full">
          <AtomsInput id="cc-name" v-model="form.values.holder" autocomplete="cc-name" :invalid="!!form.errors.holder" @blur="form.touch('holder')" />
        </MoleculesFormField>
        <MoleculesFormField id="cc-number" label="Card number" :error="form.errors.number" required class="full">
          <AtomsInput id="cc-number" v-model="form.values.number" inputmode="numeric" autocomplete="cc-number" :maxlength="23" :invalid="!!form.errors.number" @blur="form.touch('number')" />
        </MoleculesFormField>
        <MoleculesFormField id="cc-exp" label="Expiry (MM/YY)" :error="form.errors.expiry" required>
          <AtomsInput id="cc-exp" v-model="form.values.expiry" inputmode="numeric" autocomplete="cc-exp" :maxlength="5" placeholder="MM/YY" :invalid="!!form.errors.expiry" @blur="form.touch('expiry')" />
        </MoleculesFormField>
        <MoleculesFormField id="cc-cvc" label="Security code" :error="form.errors.cvc" required>
          <AtomsInput id="cc-cvc" v-model="form.values.cvc" inputmode="numeric" autocomplete="cc-csc" :maxlength="4" :invalid="!!form.errors.cvc" @blur="form.touch('cvc')" />
        </MoleculesFormField>
      </template>
      <p v-else class="full muted">You will be “redirected” to {{ method === 'paypal' ? 'PayPal' : 'Klarna' }} — in this demo the order is confirmed immediately.</p>
      <div class="full">
        <AtomsCheckbox v-model="accept" label="I accept the Terms of Use and Privacy Policy" />
        <p v-if="acceptError" class="err" role="alert">{{ acceptError }}</p>
      </div>
      <div class="full row">
        <AtomsButton type="submit" size="lg" :loading="placing">Place order</AtomsButton>
        <AtomsButton variant="link" to="/checkout/shipping">Back</AtomsButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.h { font-size: 26px; }
.pm { border: 0; padding: 0; margin: 20px 0; display: grid; gap: 14px; }
.card { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.full { grid-column: 1 / -1; }
.row { display: flex; gap: 16px; align-items: center; }
.err { color: var(--sale); font-size: 12px; margin: 6px 0 0; }
</style>
