<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import QuoteWizard from '@/components/QuoteWizard.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { products } from '@/data/products'
import { site } from '@/data/site'

const route = useRoute()

const initialProduct = computed(() => {
  const q = route.query.urun
  return products.some((p) => p.slug === q) ? q : 'trafik'
})

const assurances = [
  { icon: 'wallet', text: 'Teklif almak ücretsizdir, hiçbir yükümlülük doğurmaz.' },
  { icon: 'lock', text: 'Bilgileriniz şifrelenir, izniniz olmadan paylaşılmaz.' },
  { icon: 'clock', text: 'Ortalama işlem süresi 3 dakikadan kısadır.' },
  { icon: 'headset', text: `Takıldığınız yerde ${site.phone.display}’ü arayabilirsiniz.` }
]
</script>

<template>
  <section class="quote">
    <div class="container quote__inner">
      <aside class="quote__aside">
        <span class="eyebrow">Ücretsiz Teklif</span>
        <h1>Onlarca teklifi karşılaştırın, en uygununu seçin</h1>
        <p>
          Bilgilerinizi bir kez girin; anlaşmalı 20’den fazla sigorta şirketinin
          fiyatlarını ve teminatlarını yan yana görün.
        </p>
        <ul class="assurances">
          <li v-for="a in assurances" :key="a.text">
            <BaseIcon :name="a.icon" :size="20" />
            <span>{{ a.text }}</span>
          </li>
        </ul>
      </aside>

      <div class="quote__wizard">
        <QuoteWizard :initial-product="initialProduct" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.quote {
  background: radial-gradient(110% 110% at 20% 0%, var(--navy-700), var(--navy-900) 65%);
  color: #fff;
  padding: 64px 0 80px;
}

.quote__inner {
  display: grid;
  grid-template-columns: 1fr minmax(440px, 560px);
  gap: 56px;
  align-items: start;
}

.quote h1 {
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  max-width: 16ch;
}

.quote__aside > p {
  color: rgba(255, 255, 255, 0.75);
  max-width: 46ch;
}

.assurances {
  list-style: none;
  margin: 32px 0 0;
  padding: 0;
  display: grid;
  gap: 16px;
}

.assurances li {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.94rem;
  color: rgba(255, 255, 255, 0.85);
}

.assurances svg {
  flex: none;
  color: var(--cyan-400);
}

@media (max-width: 1024px) {
  .quote__inner {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}
</style>
