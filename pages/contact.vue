<script setup lang="ts">
/** İletişim — SSG. Form gönderimi simüle edilir; istemci taraflı doğrulama. */
usePageSeo({ title: () => 'Contact Us', description: () => 'Get in touch with customer service (demo).' })
const topics = [{ value: 'order', label: 'An existing order' }, { value: 'product', label: 'Product question' }, { value: 'returns', label: 'Returns' }, { value: 'other', label: 'Something else' }]
const topic = ref('order')
const form = useFormValidation({ name: '', email: '', orderId: '', message: '' }, {
  name: [required('Name')], email: [required('Email'), email], message: [required('Message'), minLength(20, 'Message')],
})
const sent = ref(false)
const sending = ref(false)
const submit = async (): Promise<void> => {
  if (!form.validate()) return
  sending.value = true
  await new Promise((r) => setTimeout(r, 600))
  sending.value = false; sent.value = true
}
</script>

<template>
  <div class="container">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]" />
    <h1>Contact Us</h1>
    <div class="ct">
      <div>
        <div v-if="sent" class="notice" role="status">Thank you, {{ form.values.name }}. We received your message and will reply within 2 working days (simulated).</div>
        <form v-else class="cf" novalidate @submit.prevent="submit">
          <MoleculesFormField id="c-topic" label="Topic"><AtomsSelect id="c-topic" v-model="topic" :options="topics" /></MoleculesFormField>
          <MoleculesFormField id="c-name" label="Name" :error="form.errors.name" required><AtomsInput id="c-name" v-model="form.values.name" autocomplete="name" :invalid="!!form.errors.name" @blur="form.touch('name')" /></MoleculesFormField>
          <MoleculesFormField id="c-email" label="Email" :error="form.errors.email" required><AtomsInput id="c-email" v-model="form.values.email" type="email" autocomplete="email" :invalid="!!form.errors.email" @blur="form.touch('email')" /></MoleculesFormField>
          <MoleculesFormField v-if="topic === 'order'" id="c-order" label="Order number" hint="Optional, e.g. ORD-ABC123"><AtomsInput id="c-order" v-model="form.values.orderId" /></MoleculesFormField>
          <MoleculesFormField id="c-msg" label="Message" :error="form.errors.message" required><AtomsTextarea id="c-msg" v-model="form.values.message" :rows="6" :invalid="!!form.errors.message" @blur="form.touch('message')" /></MoleculesFormField>
          <AtomsButton type="submit" :loading="sending">Send message</AtomsButton>
        </form>
      </div>
      <aside class="ct__side">
        <h3>Customer Service</h3>
        <p>Phone: 0800 000 0000 (demo)<br>Mon–Fri 9:00–18:00</p>
        <h3>FAQs</h3>
        <p>Many questions are answered on our <NuxtLink to="/help">Help page</NuxtLink>.</p>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.ct { display: grid; grid-template-columns: 1fr 320px; gap: 48px; }
.cf { display: grid; gap: 16px; max-width: 600px; }
.ct__side { background: var(--sand); padding: 24px; font-size: 14px; align-self: start; }
.ct__side a { text-decoration: underline; }
@media (max-width: 767px) { .ct { grid-template-columns: 1fr; } }
</style>
