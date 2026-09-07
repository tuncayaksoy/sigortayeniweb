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

/** Hakkımızda banner’ı altındaki öne çıkan başlıklar. */
const highlights = [
  {
    icon: 'star',
    title: 'Müşteri Memnuniyetinde Lider',
    text: 'sigortayeni.com, geniş deneyimi ve özel ürün yelpazesiyle müşteri memnuniyetini en üst seviyeye taşır.'
  },
  {
    icon: 'pin',
    title: 'Geniş Hizmet Ağı',
    text: 'Anlaşmalı iş ortaklarımızla Türkiye’nin birçok lokasyonunda, online ve telefonla kesintisiz hizmet veriyoruz.'
  },
  {
    icon: 'wallet',
    title: '850 Bin Poliçe ile Güçlü Büyüme',
    text: '850 binden fazla düzenlenen poliçeyle 2026 yılında da büyümeye devam etmekteyiz.'
  },
  {
    icon: 'shield',
    title: '21 Sigorta Şirketi',
    text: 'sigortayeni.com, 21 sigorta şirketiyle acentelik yaparak kasko, trafik, sağlık, konut ve DASK gibi çeşitli sigortalar sunmaktadır.'
  }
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

  <section class="section">
    <div class="container">
      <div class="banner">
        <h2 class="banner__title">Her Adımda Yanınızda, Her İhtiyacınıza Çözüm</h2>
      </div>

      <div class="grid grid--2 highlights">
        <article v-for="h in highlights" :key="h.title" class="highlight">
          <span class="highlight__icon"><BaseIcon :name="h.icon" :size="24" /></span>
          <div>
            <h3>{{ h.title }}</h3>
            <p>{{ h.text }}</p>
          </div>
        </article>
      </div>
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
/* Banner + öne çıkanlar */
.banner {
  display: flex;
  align-items: flex-start;
  min-height: 380px;
  padding: 56px;
  border-radius: var(--radius-lg);
  color: #fff;
  /* Görsel eklenmediğinde gradient tek başına kullanılır. */
  background:
    linear-gradient(100deg, rgba(6, 15, 38, 0.85) 0%, rgba(6, 15, 38, 0.45) 55%, rgba(6, 15, 38, 0.2) 100%),
    radial-gradient(120% 120% at 80% 20%, var(--navy-600), var(--navy-900) 70%);
  background-size: cover;
  background-position: center;
}

.banner__title {
  margin: 0;
  max-width: 16ch;
  font-size: clamp(1.7rem, 3.4vw, 2.6rem);
  line-height: 1.25;
  color: #fff;
}

.highlights {
  margin-top: 48px;
  gap: 40px 56px;
}

.highlight {
  display: flex;
  gap: 14px;
}

.highlight__icon {
  flex: none;
  color: var(--cyan-600);
  line-height: 0;
  padding-top: 2px;
}

.highlight h3 {
  margin: 0 0 10px;
  font-size: 1.05rem;
}

.highlight p {
  margin: 0;
  color: var(--ink-muted);
  line-height: 1.8;
}

@media (max-width: 640px) {
  .banner {
    min-height: 260px;
    padding: 32px 24px;
  }

  .highlights {
    margin-top: 32px;
    gap: 28px;
  }
}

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
