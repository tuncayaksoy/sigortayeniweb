<script setup>
import { RouterLink } from 'vue-router'
import FaqAccordion from '@/components/FaqAccordion.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { faqs } from '@/data/products'
import { site } from '@/data/site'
</script>

<template>
  <section class="fhero">
    <div class="container">
      <span class="eyebrow">Yardım Merkezi</span>
      <h1>Sıkça Sorulan Sorular</h1>
      <p>
        Aradığınız cevabı bulamazsanız
        <a :href="site.phone.href">{{ site.phone.display }}</a>’ü arayabilirsiniz.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container container--narrow">
      <FaqAccordion :items="faqs" />

      <div class="help">
        <span class="help__icon"><BaseIcon name="headset" :size="26" /></span>
        <div>
          <h3>Sorunuz burada yok mu?</h3>
          <p>Uzman ekibimiz hafta içi 09:00 - 19:00 arasında size yardımcı olur.</p>
        </div>
        <RouterLink class="btn btn--primary" to="/iletisim">Bize Ulaşın</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fhero {
  background: var(--navy-800);
  color: #fff;
  padding: 56px 0;
}

.fhero p {
  margin: 0;
  color: rgba(255, 255, 255, 0.72);
}

.fhero a {
  color: var(--cyan-400);
  font-weight: 600;
}

.container--narrow {
  max-width: 860px;
}

.help {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
  margin-top: 36px;
  padding: 26px;
  border-radius: var(--radius);
  background: var(--surface-alt);
}

.help__icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  flex: none;
  border-radius: 14px;
  background: var(--navy-800);
  color: var(--cyan-400);
}

.help div {
  flex: 1;
  min-width: 200px;
}

.help h3 {
  margin-bottom: 4px;
  font-size: 1.05rem;
}

.help p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
}
</style>
