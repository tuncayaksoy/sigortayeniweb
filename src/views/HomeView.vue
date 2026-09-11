<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import SiteLogo from '@/components/SiteLogo.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import ProductCard from '@/components/ProductCard.vue'
import QuoteWizard from '@/components/QuoteWizard.vue'
import { products, featuredProducts, partners, campaigns } from '@/data/products'
import { site } from '@/data/site'

const heroProduct = ref('trafik')

const [featuredCampaign, ...otherCampaigns] = campaigns
const hasCampaignVisual = Boolean(
  featuredCampaign.partner || featuredCampaign.prizes?.length
)

// Ortak logosu yüklenemezse (dosya eklenmemişse) metin rozetine düşülür.
const partnerLogoOk = ref(true)

const steps = [
  {
    icon: 'search',
    title: 'Bilgilerinizi Girin',
    text: 'Kimlik ve araç/konut bilgilerinizi girin. 1 dakikadan kısa sürer.'
  },
  {
    icon: 'compare',
    title: 'Teklifleri Karşılaştırın',
    text: '20+ sigorta şirketinin fiyat ve teminatlarını yan yana görün.'
  },
  {
    icon: 'wallet',
    title: 'Poliçenizi Alın',
    text: 'Beğendiğiniz teklifi 3D Secure ile ödeyin, e-poliçeniz anında gelsin.'
  }
]

const advantages = [
  { icon: 'wallet', title: 'En Uygun Fiyat Garantisi', text: 'Aynı teminatı daha ucuz bulursanız aradaki farkı biz karşılayalım.' },
  { icon: 'clock', title: '3 Dakikada Poliçe', text: 'Sorgudan ödemeye kadar tüm süreç tamamen online ve kesintisiz.' },
  {
    icon: 'headset',
    title: '7/24 Hasar Desteği',
    text: `Hasar anında tek numara: ${site.phone.display}. Süreci sizin adınıza takip ederiz.`
  },
  { icon: 'lock', title: 'Güvenli Ödeme', text: '256-bit SSL şifreleme ve 3D Secure ile korunan ödeme altyapısı.' },
  { icon: 'star', title: 'Bağımsız Karşılaştırma', text: 'Tek bir şirkete bağlı değiliz; her zaman sizin lehinize olanı öneririz.' },
  { icon: 'user', title: 'Uzman Danışmanlık', text: 'Poliçenizi seçerken teminatları anlamanız için yanınızdayız.' }
]

const stats = [
  { value: '850.000+', label: 'Düzenlenen poliçe' },
  { value: '20+', label: 'Anlaşmalı sigorta şirketi' },
  { value: '%38', label: 'Ortalama prim tasarrufu' },
  { value: '4.8/5', label: 'Müşteri memnuniyeti' }
]

const testimonials = [
  {
    name: 'Merve K.',
    city: 'İstanbul',
    text: 'Kaskomu yenilerken 6 farklı şirketin fiyatını görüp en uygununu seçtim. Geçen yıla göre 3.200 TL tasarruf ettim.'
  },
  {
    name: 'Ahmet T.',
    city: 'Ankara',
    text: 'Trafik sigortam gece yarısı bitiyordu, 2 dakikada online yaptırdım. Poliçe hemen e-postama düştü.'
  },
  {
    name: 'Selin A.',
    city: 'İzmir',
    text: 'Hasar sürecinde beni tek tek aradılar, hangi belgeyi vereceğimi bilmiyordum. Gerçekten yalnız bırakmadılar.'
  }
]
</script>

<template>
  <!-- Hero -->
  <section class="hero">
    <div class="container hero__inner">
      <div class="hero__copy">
        <SiteLogo variant="light" size="lg" />
        <p class="hero__slogan">
          Aradığın Sigorta, <span class="text-cyan">En İyi Fiyatla</span> Burada!
        </p>
        <h1>Hızlı ve kolay: üç adımda sigorta teklifinizi alın</h1>
        <p class="hero__lead">
          Kasko, trafik, sağlık ve konut sigortasında 20’den fazla şirketin teklifini
          tek ekranda karşılaştırın. Dakikalar içinde poliçenizi alın.
        </p>

        <div class="hero__chips">
          <RouterLink
            v-for="p in featuredProducts"
            :key="p.slug"
            class="chip"
            :to="`/urunler/${p.slug}`"
          >
            <BaseIcon :name="p.icon" :size="20" />
            {{ p.short }}
          </RouterLink>
        </div>

        <ul class="hero__points">
          <li><BaseIcon name="check" :size="16" /> Teklif almak ücretsiz</li>
          <li><BaseIcon name="check" :size="16" /> Kredi kartına 12 taksit</li>
          <li><BaseIcon name="check" :size="16" /> Anında e-poliçe</li>
        </ul>
      </div>

      <div class="hero__form">
        <QuoteWizard :initial-product="heroProduct" />
      </div>
    </div>
  </section>

  <!-- İstatistikler -->
  <section class="stats">
    <div class="container grid grid--4">
      <div v-for="s in stats" :key="s.label" class="stat">
        <strong>{{ s.value }}</strong>
        <span>{{ s.label }}</span>
      </div>
    </div>
  </section>

  <!-- Kampanyalar -->
  <section id="kampanyalar" class="section section--alt">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Fırsatlar</span>
        <h2>Kampanyalar</h2>
        <p>Poliçenizi online satın alın, size özel avantajları anında kazanın.</p>
      </div>

      <article class="camp" :class="{ 'camp--plain': !hasCampaignVisual }">
        <div class="camp__copy">
          <span class="camp__deadline">{{ featuredCampaign.deadline }}</span>
          <h3 class="camp__title">{{ featuredCampaign.title }}</h3>
          <p class="camp__text">{{ featuredCampaign.text }}</p>
          <RouterLink class="btn btn--primary" :to="featuredCampaign.cta.to">
            {{ featuredCampaign.cta.label }}
          </RouterLink>
        </div>

        <div v-if="hasCampaignVisual" class="camp__visual">
          <div v-if="featuredCampaign.partner" class="camp__partner">
            <span class="camp__partner-by">Kampanya ortağı</span>
            <img
              v-if="partnerLogoOk"
              class="camp__partner-logo"
              :src="featuredCampaign.partner.logo"
              :alt="`${featuredCampaign.partner.name} logosu`"
              loading="lazy"
              @error="partnerLogoOk = false"
            />
            <span v-else class="camp__partner-name">
              {{ featuredCampaign.partner.name }}
            </span>
          </div>

          <div v-if="featuredCampaign.prizes?.length" class="camp__prizes">
            <div v-for="p in featuredCampaign.prizes" :key="p.label" class="prize">
              <span class="prize__label">{{ p.label }}</span>
              <strong class="prize__value">{{ p.value }}</strong>
            </div>
          </div>
        </div>
      </article>

      <div class="grid grid--2 camp__more">
        <article v-for="c in otherCampaigns" :key="c.slug" class="camp-mini">
          <span class="camp-mini__deadline">
            <BaseIcon name="clock" :size="15" /> {{ c.deadline }}
          </span>
          <h3>{{ c.title }}</h3>
          <p>{{ c.text }}</p>
          <RouterLink class="camp-mini__link" :to="c.cta.to">
            {{ c.cta.label }} <BaseIcon name="arrow" :size="16" />
          </RouterLink>
        </article>
      </div>
    </div>
  </section>

  <!-- Ürünler -->
  <section id="urunler" class="section">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Ürünlerimiz</span>
        <h2>İhtiyacınıza uygun sigortayı seçin</h2>
        <p>
          Aracınızdan evinize, sağlığınızdan işinize kadar hayatınızın her alanı için
          teminat sunuyoruz.
        </p>
      </div>

      <div class="grid grid--4">
        <ProductCard v-for="p in products" :key="p.slug" :product="p" />
      </div>
    </div>
  </section>

  <!-- Nasıl çalışır -->
  <section class="section section--alt">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Nasıl Çalışır?</span>
        <h2>Üç adımda poliçeniz hazır</h2>
      </div>

      <ol class="steps">
        <li v-for="(s, i) in steps" :key="s.title" class="step">
          <span class="step__no">{{ i + 1 }}</span>
          <span class="step__icon"><BaseIcon :name="s.icon" :size="26" /></span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ol>

      <div class="steps__cta">
        <RouterLink class="btn btn--primary" to="/teklif">
          Hemen Teklif Al <BaseIcon name="arrow" :size="18" />
        </RouterLink>
      </div>
    </div>
  </section>

  <!-- Avantajlar -->
  <section class="section">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Neden sigortayeni.com?</span>
        <h2>Fiyat kadar hizmet de önemli</h2>
      </div>

      <div class="grid grid--3">
        <div v-for="a in advantages" :key="a.title" class="adv">
          <span class="adv__icon"><BaseIcon :name="a.icon" :size="24" /></span>
          <div>
            <h3>{{ a.title }}</h3>
            <p>{{ a.text }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Anlaşmalı şirketler -->
  <section class="section section--alt">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">İş Ortaklarımız</span>
        <h2>20’den fazla sigorta şirketi tek ekranda</h2>
      </div>

      <ul class="partners">
        <li v-for="p in partners" :key="p">{{ p }}</li>
      </ul>
    </div>
  </section>

  <!-- Yorumlar -->
  <section class="section">
    <div class="container">
      <div class="section__head">
        <span class="eyebrow">Müşterilerimiz</span>
        <h2>Kullanıcılarımız ne diyor?</h2>
      </div>

      <div class="grid grid--3">
        <figure v-for="t in testimonials" :key="t.name" class="quote">
          <div class="quote__stars">
            <BaseIcon v-for="n in 5" :key="n" name="star" :size="16" />
          </div>
          <blockquote>{{ t.text }}</blockquote>
          <figcaption>
            <strong>{{ t.name }}</strong>
            <span>{{ t.city }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- CTA -->
  <section class="cta">
    <div class="container cta__inner">
      <div>
        <h2>Poliçenizin süresi mi doluyor?</h2>
        <p>
          Yenilemeden önce fiyatları karşılaştırın. Ortalama %38 daha uygun prim sizi
          bekliyor olabilir.
        </p>
      </div>
      <div class="cta__actions">
        <RouterLink class="btn btn--primary" to="/teklif">Ücretsiz Teklif Al</RouterLink>
        <a class="btn btn--ghost" :href="site.phone.href">
          <BaseIcon name="phone" :size="18" /> {{ site.phone.display }}
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Kampanyalar */
.camp--plain {
  grid-template-columns: 1fr;
  max-width: 760px;
}

.camp {
  position: relative;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 40px;
  align-items: center;
  padding: 48px 52px;
  border-radius: var(--radius-lg);
  background: radial-gradient(120% 140% at 85% 10%, var(--navy-600), var(--navy-900) 65%);
  color: #fff;
  overflow: hidden;
}

.camp::after {
  content: '';
  position: absolute;
  width: 460px;
  height: 460px;
  right: -120px;
  bottom: -220px;
  background: radial-gradient(circle, rgba(92, 225, 230, 0.22), transparent 65%);
  pointer-events: none;
}

.camp__copy {
  position: relative;
  z-index: 1;
  min-width: 0;
}

.camp__deadline {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--cyan-400);
}

.camp__title {
  margin: 14px 0 16px;
  font-size: clamp(1.5rem, 2.6vw, 2.1rem);
  line-height: 1.25;
  color: #fff;
}

.camp__text {
  margin: 0 0 28px;
  max-width: 46ch;
  color: rgba(255, 255, 255, 0.8);
}

.camp__visual {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 22px;
  min-width: 0;
}

.camp__partner {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 22px;
  border-radius: var(--radius);
  background: #fff;
  box-shadow: var(--shadow-sm);
}

.camp__partner-by {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--ink-muted);
  border-right: 1px solid var(--line);
  padding-right: 14px;
}

.camp__partner-logo {
  height: 34px;
  width: auto;
  object-fit: contain;
}

.camp__partner-name {
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: 0.04em;
  color: var(--navy-800);
}

.camp__prizes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.prize {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 26px 22px;
  border-radius: var(--radius);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.14);
  backdrop-filter: blur(2px);
}

.prize__label {
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.72);
}

.prize__value {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1;
  color: var(--cyan-400);
}

.camp__more {
  margin-top: 24px;
}

.camp-mini {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 26px 24px;
  border-radius: var(--radius);
  background: #fff;
  border: 1px solid var(--line);
  box-shadow: var(--shadow-sm);
}

.camp-mini__deadline {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--cyan-600);
}

.camp-mini h3 {
  margin: 12px 0 8px;
  font-size: 1.1rem;
}

.camp-mini p {
  margin: 0 0 18px;
  color: var(--ink-muted);
}

.camp-mini__link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  font-weight: 600;
  color: var(--navy-700);
}

.camp-mini__link:hover {
  color: var(--cyan-600);
}

/* Hero */
.hero {
  position: relative;
  background: radial-gradient(120% 120% at 80% 0%, var(--navy-700), var(--navy-900) 60%);
  color: #fff;
  padding: 64px 0 80px;
  overflow: hidden;
}

.hero::after {
  content: '';
  position: absolute;
  width: 520px;
  height: 520px;
  right: -160px;
  top: -180px;
  background: radial-gradient(circle, rgba(92, 225, 230, 0.22), transparent 65%);
  pointer-events: none;
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr minmax(420px, 520px);
  gap: 56px;
  align-items: start;
}

/*
 * Grid hücrelerinin varsayılan min-width: auto değeri, içerideki formun
 * min-content genişliğini hücreye dayatıp dar ekranlarda taşmaya yol açıyordu.
 */
.hero__copy,
.hero__form {
  min-width: 0;
}

.hero__slogan {
  margin: 18px 0 26px;
  font-size: clamp(1rem, 2vw, 1.28rem);
  font-weight: 500;
  color: rgba(255, 255, 255, 0.92);
}

.hero h1 {
  max-width: 12ch;
}

.hero__lead {
  max-width: 46ch;
  color: rgba(255, 255, 255, 0.75);
  font-size: 1.03rem;
}

.hero__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin: 26px 0;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.9rem;
  background: rgba(255, 255, 255, 0.04);
  transition: all 0.15s ease;
}

.chip:hover {
  background: var(--cyan-400);
  border-color: var(--cyan-400);
  color: var(--navy-900);
}

.hero__points {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 22px;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.8);
}

.hero__points li {
  display: flex;
  align-items: center;
  gap: 7px;
}

.hero__points svg {
  color: var(--cyan-400);
}

/* İstatistik şeridi */
.stats {
  background: var(--navy-800);
  padding: 30px 0;
  color: #fff;
}

.stat {
  text-align: center;
}

.stat strong {
  display: block;
  font-size: 1.9rem;
  color: var(--cyan-400);
  line-height: 1.2;
}

.stat span {
  font-size: 0.86rem;
  color: rgba(255, 255, 255, 0.72);
}

/* Adımlar */
.steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}

.step {
  position: relative;
  padding: 30px 26px;
  background: #fff;
  border-radius: var(--radius);
  border: 1px solid var(--line);
}

.step__no {
  position: absolute;
  top: 20px;
  right: 24px;
  font-size: 2.6rem;
  font-weight: 800;
  color: rgba(10, 25, 56, 0.07);
  line-height: 1;
}

.step__icon {
  display: grid;
  place-items: center;
  width: 54px;
  height: 54px;
  margin-bottom: 18px;
  border-radius: 16px;
  background: rgba(92, 225, 230, 0.16);
  color: var(--cyan-600);
}

.step p {
  color: var(--ink-muted);
  margin: 0;
  font-size: 0.93rem;
}

.steps__cta {
  display: flex;
  justify-content: center;
  margin-top: 36px;
}

/* Avantajlar */
.adv {
  display: flex;
  gap: 16px;
  padding: 22px;
  border-radius: var(--radius);
  transition: background 0.15s ease;
}

.adv:hover {
  background: var(--surface-alt);
}

.adv__icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  flex: none;
  border-radius: 14px;
  background: var(--navy-800);
  color: var(--cyan-400);
}

.adv h3 {
  font-size: 1rem;
  margin-bottom: 6px;
}

.adv p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

/* Şirketler */
.partners {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 14px;
}

.partners li {
  display: grid;
  place-items: center;
  padding: 22px 12px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  font-weight: 600;
  color: var(--ink-muted);
  font-size: 0.92rem;
  transition: color 0.15s ease, border-color 0.15s ease;
}

.partners li:hover {
  color: var(--navy-800);
  border-color: var(--cyan-500);
}

/* Yorumlar */
.quote {
  margin: 0;
  padding: 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}

.quote__stars {
  display: flex;
  gap: 2px;
  color: var(--cyan-500);
  margin-bottom: 14px;
}

.quote blockquote {
  margin: 0 0 18px;
  font-size: 0.95rem;
  line-height: 1.7;
  color: var(--ink);
}

.quote figcaption strong {
  display: block;
  font-size: 0.92rem;
}

.quote figcaption span {
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.container--narrow {
  max-width: 820px;
}

/* CTA */
.cta {
  background: linear-gradient(120deg, var(--navy-800), var(--navy-700));
  color: #fff;
  padding: 56px 0;
}

.cta__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  flex-wrap: wrap;
}

.cta h2 {
  margin-bottom: 8px;
}

.cta p {
  margin: 0;
  color: rgba(255, 255, 255, 0.75);
  max-width: 52ch;
}

.cta__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

@media (max-width: 1024px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }

  .hero h1 {
    max-width: none;
  }

  .camp {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
    padding: 36px 28px;
  }
}

@media (max-width: 640px) {
  .hero {
    padding: 16px 0 40px;
  }

  /* Mobilde kullanici dogrudan formu gorsun: tanitim blogu tamamen gizlenir */
  .hero__copy {
    display: none;
  }

  .hero__inner {
    gap: 0;
  }

  .stat strong {
    font-size: 1.5rem;
  }

  .camp {
    padding: 28px 20px;
  }

  .camp__prizes {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .prize {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 18px 20px;
  }
}
</style>
