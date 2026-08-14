<script setup>
import { computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import BaseIcon from '@/components/BaseIcon.vue'
import ProductCard from '@/components/ProductCard.vue'
import FaqAccordion from '@/components/FaqAccordion.vue'
import { products, findProduct, faqs } from '@/data/products'
import { site } from '@/data/site'

const route = useRoute()
const router = useRouter()

const product = computed(() => findProduct(route.params.slug))
const others = computed(() =>
  products.filter((p) => p.slug !== route.params.slug).slice(0, 4)
)

watch(
  product,
  (p) => {
    if (!p) {
      router.replace({ name: 'not-found', params: { pathMatch: route.path.slice(1).split('/') } })
      return
    }
    document.title = `${p.name} | sigortayeni.com`
  },
  { immediate: true }
)
</script>

<template>
  <template v-if="product">
    <section class="phero">
      <div class="container phero__inner">
        <div>
          <nav class="crumbs">
            <RouterLink to="/">Ana Sayfa</RouterLink>
            <span>/</span>
            <span>{{ product.name }}</span>
          </nav>
          <span class="phero__icon"><BaseIcon :name="product.icon" :size="30" /></span>
          <h1>{{ product.name }}</h1>
          <p class="phero__tagline">{{ product.tagline }}</p>
          <p class="phero__desc">{{ product.description }}</p>
          <div class="phero__actions">
            <RouterLink class="btn btn--primary" :to="{ name: 'quote', query: { urun: product.slug } }">
              Teklif Al <BaseIcon name="arrow" :size="18" />
            </RouterLink>
            <a class="btn btn--ghost" :href="site.phone.href">
              <BaseIcon name="phone" :size="18" /> Danışmanla görüş
            </a>
          </div>
        </div>

        <div class="pricecard">
          <span class="pricecard__label">Başlangıç primi</span>
          <strong class="pricecard__value">{{ product.startingPrice }} ₺</strong>
          <p>
            Fiyat; yaşınız, hasarsızlık basamağınız ve seçtiğiniz teminatlara göre
            değişir. Size özel primi görmek için teklif alın.
          </p>
          <RouterLink
            class="btn btn--navy btn--block"
            :to="{ name: 'quote', query: { urun: product.slug } }"
          >
            Size özel fiyatı görün
          </RouterLink>
          <ul class="pricecard__list">
            <li><BaseIcon name="check" :size="15" /> 12 taksit imkânı</li>
            <li><BaseIcon name="check" :size="15" /> Anında e-poliçe</li>
            <li><BaseIcon name="check" :size="15" /> Ücretsiz danışmanlık</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__head">
          <span class="eyebrow">Teminatlar</span>
          <h2>{{ product.name }} neleri kapsar?</h2>
        </div>
        <ul class="covers">
          <li v-for="c in product.covers" :key="c">
            <span class="covers__tick"><BaseIcon name="check" :size="16" /></span>
            {{ c }}
          </li>
        </ul>
      </div>
    </section>

    <section class="section section--alt">
      <div class="container container--narrow">
        <div class="section__head">
          <span class="eyebrow">S.S.S.</span>
          <h2>Merak edilenler</h2>
        </div>
        <FaqAccordion :items="faqs.slice(0, 4)" />
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section__head">
          <span class="eyebrow">Diğer Ürünler</span>
          <h2>Bunlar da ilginizi çekebilir</h2>
        </div>
        <div class="grid grid--4">
          <ProductCard v-for="p in others" :key="p.slug" :product="p" />
        </div>
      </div>
    </section>
  </template>
</template>

<style scoped>
.phero {
  background: radial-gradient(110% 110% at 15% 0%, var(--navy-700), var(--navy-900) 65%);
  color: #fff;
  padding: 44px 0 64px;
}

.phero__inner {
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 48px;
  align-items: start;
}

.crumbs {
  display: flex;
  gap: 8px;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 26px;
}

.crumbs a:hover {
  color: var(--cyan-400);
}

.phero__icon {
  display: grid;
  place-items: center;
  width: 62px;
  height: 62px;
  margin-bottom: 20px;
  border-radius: 18px;
  background: rgba(92, 225, 230, 0.16);
  color: var(--cyan-400);
}

.phero__tagline {
  font-size: 1.15rem;
  color: var(--cyan-400);
  font-weight: 600;
}

.phero__desc {
  color: rgba(255, 255, 255, 0.75);
  max-width: 60ch;
  line-height: 1.8;
}

.phero__actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 26px;
}

.pricecard {
  background: #fff;
  color: var(--ink);
  border-radius: var(--radius-lg);
  padding: 28px;
  box-shadow: var(--shadow-lg);
}

.pricecard__label {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--ink-muted);
}

.pricecard__value {
  display: block;
  font-size: 2.4rem;
  color: var(--navy-800);
  line-height: 1.2;
  margin: 4px 0 12px;
}

.pricecard p {
  font-size: 0.87rem;
  color: var(--ink-muted);
  line-height: 1.6;
}

.pricecard__list {
  list-style: none;
  margin: 20px 0 0;
  padding: 0;
  display: grid;
  gap: 8px;
  font-size: 0.87rem;
  color: var(--ink-muted);
}

.pricecard__list li {
  display: flex;
  align-items: center;
  gap: 8px;
}

.pricecard__list svg {
  color: var(--cyan-600);
}

.covers {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
}

.covers li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  font-weight: 500;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.covers li:hover {
  border-color: var(--cyan-500);
  box-shadow: var(--shadow-sm);
}

.covers__tick {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 50%;
  background: rgba(92, 225, 230, 0.18);
  color: var(--cyan-600);
}

.container--narrow {
  max-width: 820px;
}

@media (max-width: 900px) {
  .phero__inner {
    grid-template-columns: 1fr;
  }
}
</style>
