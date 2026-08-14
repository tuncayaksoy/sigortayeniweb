<script setup>
import { RouterLink } from 'vue-router'
import BaseIcon from '@/components/BaseIcon.vue'
import SiteLogo from '@/components/SiteLogo.vue'

const values = [
  { icon: 'compare', title: 'Şeffaflık', text: 'Gizli masraf yok. Hangi teminatın ne içerdiğini sade bir dille anlatırız.' },
  { icon: 'user', title: 'Müşteri önceliği', text: 'Komisyonu değil, sizin için doğru poliçeyi önceliklendiririz.' },
  { icon: 'lock', title: 'Güven', text: 'Verilerinizi KVKK’ya uygun şekilde saklar, izinsiz paylaşmayız.' },
  { icon: 'headset', title: 'Erişilebilirlik', text: 'Telefon, WhatsApp ve e-posta; size en kolay gelen kanaldan ulaşın.' }
]

const timeline = [
  { year: '2018', text: 'Sigorta acentelik faaliyetlerine İstanbul’da başladık.' },
  { year: '2020', text: 'Online teklif karşılaştırma altyapımızı devreye aldık.' },
  { year: '2022', text: '10 sigorta şirketiyle entegrasyonu tamamladık, 250.000 poliçeyi aştık.' },
  { year: '2024', text: 'Mobil deneyimi yeniledik, hasar takip ekranını kullanıma açtık.' },
  { year: '2026', text: '20’den fazla şirket ve 850.000’i aşkın poliçeyle yolumuza devam ediyoruz.' }
]
</script>

<template>
  <section class="ahero">
    <div class="container">
      <span class="eyebrow">Hakkımızda</span>
      <h1>Sigortayı herkes için <span class="text-cyan">anlaşılır</span> kılıyoruz</h1>
      <p>
        <SiteLogo variant="light" size="sm" /> olarak, sigorta almanın karmaşık ve yorucu
        bir süreç olmaması gerektiğine inanıyoruz. Onlarca şirketin teklifini tek ekranda
        toplayıp size sadece seçmek kalsın istiyoruz.
      </p>
    </div>
  </section>

  <section class="section">
    <div class="container grid grid--2 about-grid">
      <div>
        <h2>Biz kimiz?</h2>
        <p>
          2018’den bu yana faaliyet gösteren bağımsız bir sigorta acentesiyiz. Tek bir
          sigorta şirketine bağlı olmadığımız için, teklifleri tarafsız biçimde
          karşılaştırıp ihtiyacınıza en uygun olanı önerebiliyoruz.
        </p>
        <p>
          Bugün kasko ve trafikten sağlık, konut ve işyeri sigortasına kadar geniş bir
          ürün yelpazesinde, 20’den fazla sigorta şirketiyle çalışıyoruz. Poliçenizi
          aldıktan sonra da yanınızdayız: hasar süreçlerinizi sizin adınıza takip ediyoruz.
        </p>
        <RouterLink class="btn btn--primary" to="/teklif">Teklif Al</RouterLink>
      </div>

      <ul class="values">
        <li v-for="v in values" :key="v.title">
          <span class="values__icon"><BaseIcon :name="v.icon" :size="22" /></span>
          <div>
            <h3>{{ v.title }}</h3>
            <p>{{ v.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="section section--alt">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Yolculuğumuz</span>
        <h2>Kısaca hikâyemiz</h2>
      </div>

      <ol class="timeline">
        <li v-for="t in timeline" :key="t.year">
          <span class="timeline__year">{{ t.year }}</span>
          <p>{{ t.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.ahero {
  background: radial-gradient(110% 110% at 20% 0%, var(--navy-700), var(--navy-900) 65%);
  color: #fff;
  padding: 64px 0;
}

.ahero h1 {
  max-width: 18ch;
}

.ahero p {
  max-width: 62ch;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.8;
}

.about-grid {
  align-items: start;
  gap: 48px;
}

.about-grid p {
  color: var(--ink-muted);
  line-height: 1.8;
}

.values {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 16px;
}

.values li {
  display: flex;
  gap: 14px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.values__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: var(--navy-800);
  color: var(--cyan-400);
}

.values h3 {
  font-size: 1rem;
  margin-bottom: 4px;
}

.values p {
  margin: 0;
  font-size: 0.89rem;
  color: var(--ink-muted);
}

.timeline {
  list-style: none;
  margin: 0;
  padding: 0 0 0 26px;
  border-left: 2px solid var(--line);
  display: grid;
  gap: 28px;
  max-width: 760px;
}

.timeline li {
  position: relative;
}

.timeline li::before {
  content: '';
  position: absolute;
  left: -33px;
  top: 6px;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--cyan-400);
  box-shadow: 0 0 0 4px rgba(92, 225, 230, 0.2);
}

.timeline__year {
  display: block;
  font-weight: 800;
  color: var(--navy-800);
  margin-bottom: 4px;
}

.timeline p {
  margin: 0;
  color: var(--ink-muted);
}
</style>
