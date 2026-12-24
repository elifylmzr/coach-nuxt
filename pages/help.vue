<script setup lang="ts">
/** SSS / Yardım — SSG. Veri build sırasında yerel JSON'dan okunur (API gerekmez). */
import faqData from '~/server-api/data/faq.json'
import type { FaqItem } from '~/types'
usePageSeo({ title: () => 'Help & FAQs', description: () => 'Answers about orders, delivery, returns, payment and your account.' })
const faq = faqData as FaqItem[]
const groups = [...new Set(faq.map((f) => f.group))]
</script>

<template>
  <div class="container">
    <MoleculesBreadcrumb :items="[{ label: 'Home', to: '/' }, { label: 'Help & FAQs' }]" />
    <h1>Help & FAQs</h1>
    <div class="help">
      <nav aria-label="FAQ topics"><ul><li v-for="g in groups" :key="g"><a :href="`#${g.toLowerCase()}`">{{ g }}</a></li></ul></nav>
      <div>
        <section v-for="g in groups" :id="g.toLowerCase()" :key="g" class="grp">
          <h2>{{ g }}</h2>
          <MoleculesAccordionItem v-for="f in faq.filter(x => x.group === g)" :key="f.id" :title="f.question"><p>{{ f.answer }}</p></MoleculesAccordionItem>
        </section>
        <p class="more">Still need help? <NuxtLink to="/contact">Contact us</NuxtLink></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.help { display: grid; grid-template-columns: 200px 1fr; gap: 48px; }
.help nav ul { list-style: none; padding: 0; position: sticky; top: 140px; }
.help nav a { display: block; padding: 8px 0; font-size: 14px; }
.grp { margin-bottom: 32px; }
.grp h2 { font-size: 22px; }
.more a { text-decoration: underline; }
@media (max-width: 767px) { .help { grid-template-columns: 1fr; } .help nav { display: none; } }
</style>
