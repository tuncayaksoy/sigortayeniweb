<script setup>
import { RouterLink } from 'vue-router'
import SiteLogo from './SiteLogo.vue'
import BaseIcon from './BaseIcon.vue'
import { products } from '@/data/products'
import { site } from '@/data/site'

const year = new Date().getFullYear()

const corporate = [
  { label: 'Hakkımızda', to: '/hakkimizda' },
  { label: 'Sıkça Sorulan Sorular', to: '/sss' },
  { label: 'İletişim', to: '/iletisim' },
  { label: 'Teklif Al', to: '/teklif' }
]

const legal = [
  'Gizlilik Politikası',
  'Kişisel Verilerin Korunması',
  'Çerez Politikası',
  'Mesafeli Satış Sözleşmesi',
  'Bilgi Toplumu Hizmetleri'
]
</script>

<template>
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <SiteLogo variant="light" size="md" />
        <p class="footer__slogan">
          Aradığın Sigorta, <span class="text-cyan">En İyi Fiyatla</span> Burada!
        </p>
        <p class="footer__desc">
          20’den fazla sigorta şirketinin tekliflerini saniyeler içinde karşılaştırın,
          size en uygun poliçeyi online olarak satın alın.
        </p>
        <div class="footer__social">
          <a
            v-for="s in site.social"
            :key="s.label"
            :href="s.href"
            :aria-label="s.label"
          >
            <span>{{ s.short }}</span>
          </a>
        </div>
      </div>

      <div class="footer__col">
        <h4>Ürünler</h4>
        <ul>
          <li v-for="p in products" :key="p.slug">
            <RouterLink :to="`/urunler/${p.slug}`">{{ p.name }}</RouterLink>
          </li>
        </ul>
      </div>

      <div class="footer__col">
        <h4>Kurumsal</h4>
        <ul>
          <li v-for="item in corporate" :key="item.to">
            <RouterLink :to="item.to">{{ item.label }}</RouterLink>
          </li>
        </ul>
        <h4 class="footer__col-second">Yasal</h4>
        <ul>
          <li v-for="item in legal" :key="item"><a href="#">{{ item }}</a></li>
        </ul>
      </div>

      <div class="footer__col">
        <h4>İletişim</h4>
        <ul class="footer__contact">
          <li>
            <BaseIcon name="phone" :size="17" />
            <a :href="site.phone.href">{{ site.phone.display }}</a>
          </li>
          <li>
            <BaseIcon name="mail" :size="17" />
            <a :href="site.email.href">{{ site.email.display }}</a>
          </li>
          <li>
            <BaseIcon name="pin" :size="17" />
            <span>
              <template v-for="(line, i) in site.address.lines" :key="line">
                {{ line }}<br v-if="i < site.address.lines.length - 1" />
              </template>
            </span>
          </li>
          <li>
            <BaseIcon name="clock" :size="17" />
            <span>
              <template v-for="(h, i) in site.workingHours" :key="h.label">
                {{ h.label }} {{ h.value }}<br v-if="i < site.workingHours.length - 1" />
              </template>
            </span>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>© {{ year }} sigortayeni.com — Tüm hakları saklıdır.</p>
      <p class="footer__note">
        sigortayeni.com bir sigorta acentesidir; poliçeler ilgili sigorta şirketleri
        tarafından düzenlenir. Bu site bir demo çalışmasıdır.
      </p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--navy-900);
  color: rgba(255, 255, 255, 0.72);
  padding: 64px 0 28px;
  font-size: 0.92rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr 1.1fr;
  gap: 40px;
}

.footer__slogan {
  margin: 18px 0 10px;
  font-size: 1.02rem;
  color: #fff;
  font-weight: 600;
}

.footer__desc {
  max-width: 330px;
  line-height: 1.7;
}

.footer__social {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.footer__social a {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.18);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: lowercase;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

.footer__social a:hover {
  background: var(--cyan-400);
  border-color: var(--cyan-400);
  color: var(--navy-900);
}

.footer__col h4 {
  color: #fff;
  font-size: 0.95rem;
  margin-bottom: 16px;
}

.footer__col-second {
  margin-top: 28px;
}

.footer__col ul {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.footer__col a {
  transition: color 0.15s ease;
}

.footer__col a:hover {
  color: var(--cyan-400);
}

.footer__contact li {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  line-height: 1.5;
}

.footer__contact svg {
  flex: none;
  margin-top: 2px;
  color: var(--cyan-400);
}

.footer__bottom {
  margin-top: 48px;
  padding-top: 22px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 10px;
  font-size: 0.82rem;
}

.footer__bottom p {
  margin: 0;
}

.footer__note {
  max-width: 620px;
  opacity: 0.7;
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
