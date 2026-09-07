<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import SiteLogo from './SiteLogo.vue'
import BaseIcon from './BaseIcon.vue'
import { products } from '@/data/products'
import { site } from '@/data/site'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)
const productsOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', onScroll))

/**
 * Zaten ana sayfadayken logoya tıklamak rota değiştirmediği için hiçbir şey
 * olmuyordu; bu durumda sayfayı başa sardırıyoruz.
 */
function onLogoClick() {
  mobileOpen.value = false
  productsOpen.value = false
  if (route.path === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

// Sayfa değişince açık menüleri kapat
watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
    productsOpen.value = false
  }
)
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled }">
    <div class="container header__inner">
      <RouterLink
        to="/"
        class="header__logo"
        aria-label="sigortayeni.com ana sayfa"
        @click="onLogoClick"
      >
        <SiteLogo size="sm" />
      </RouterLink>

      <nav class="nav" :class="{ 'nav--open': mobileOpen }" aria-label="Ana menü">
        <div class="nav__group" @mouseenter="productsOpen = true" @mouseleave="productsOpen = false">
          <button
            class="nav__link nav__link--btn"
            :aria-expanded="productsOpen"
            @click="productsOpen = !productsOpen"
          >
            Ürünler
            <BaseIcon name="arrow" :size="14" class="nav__caret" />
          </button>
          <transition name="fade">
            <div v-show="productsOpen" class="dropdown">
              <RouterLink
                v-for="p in products"
                :key="p.slug"
                class="dropdown__item"
                :to="`/urunler/${p.slug}`"
              >
                <span class="dropdown__icon"><BaseIcon :name="p.icon" :size="20" /></span>
                <span>
                  <strong>{{ p.name }}</strong>
                  <small>{{ p.tagline }}</small>
                </span>
              </RouterLink>
            </div>
          </transition>
        </div>

        <RouterLink class="nav__link" to="/hakkimizda">Hakkımızda</RouterLink>
        <RouterLink class="nav__link" to="/iletisim">Bize Ulaşın</RouterLink>

        <div class="nav__actions">
          <RouterLink class="btn btn--primary" to="/teklif">Teklif Al</RouterLink>
          <a
            class="nav__whatsapp"
            :href="site.whatsapp.href"
            target="_blank"
            rel="noopener"
            title="WhatsApp Destek"
            aria-label="WhatsApp Destek"
          >
            <BaseIcon name="whatsapp" :size="22" />
            <span class="nav__whatsapp-text">WhatsApp Destek</span>
          </a>
        </div>
      </nav>

      <button
        class="burger"
        :aria-expanded="mobileOpen"
        aria-label="Menüyü aç/kapat"
        @click="mobileOpen = !mobileOpen"
      >
        <span :class="{ 'burger__bar--top': mobileOpen }"></span>
        <span :class="{ 'burger__bar--mid': mobileOpen }"></span>
        <span :class="{ 'burger__bar--bot': mobileOpen }"></span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: #fff;
  transition: box-shadow 0.2s ease;
}

.header--scrolled {
  box-shadow: 0 4px 20px rgba(10, 25, 56, 0.08);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: var(--header-h);
  gap: 24px;
}

.nav {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: auto;
}

.nav__group {
  position: relative;
}

.nav__link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 10px 14px;
  border-radius: 999px;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--ink);
  background: none;
  border: 0;
  transition: color 0.15s ease, background 0.15s ease;
}

.nav__link:hover,
.nav__link.router-link-active {
  color: var(--cyan-600);
  background: rgba(92, 225, 230, 0.12);
}

.nav__caret {
  transform: rotate(90deg);
  opacity: 0.6;
}

.dropdown {
  position: absolute;
  top: calc(100% + 10px);
  left: 0;
  width: 620px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px;
  padding: 12px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.dropdown__item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  transition: background 0.15s ease;
}

.dropdown__item:hover {
  background: var(--surface-alt);
}

.dropdown__icon {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  flex: none;
  border-radius: 10px;
  background: rgba(92, 225, 230, 0.16);
  color: var(--cyan-600);
}

.dropdown__item strong {
  display: block;
  font-size: 0.92rem;
}

.dropdown__item small {
  display: block;
  color: var(--ink-muted);
  font-size: 0.78rem;
  line-height: 1.4;
}

.nav__actions {
  display: flex;
  gap: 10px;
  margin-left: 14px;
}

.nav__actions .btn {
  padding: 10px 20px;
}

.nav__whatsapp {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  color: #fff;
  background: #25d366;
  transition: background 0.15s ease, transform 0.15s ease;
}

.nav__whatsapp:hover {
  background: #1eb355;
  transform: translateY(-1px);
}

.nav__whatsapp-text {
  display: none;
}

.burger {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: #fff;
}

.burger span {
  display: block;
  width: 18px;
  height: 2px;
  margin: 0 auto;
  background: var(--navy-800);
  border-radius: 2px;
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.burger__bar--top {
  transform: translateY(7px) rotate(45deg);
}
.burger__bar--mid {
  opacity: 0;
}
.burger__bar--bot {
  transform: translateY(-7px) rotate(-45deg);
}

@media (max-width: 1024px) {
  .burger {
    display: flex;
  }

  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 16px 20px 24px;
    background: #fff;
    border-top: 1px solid var(--line);
    box-shadow: var(--shadow);
    max-height: calc(100vh - var(--header-h));
    overflow-y: auto;
  }

  .nav--open {
    display: flex;
  }

  .nav__link {
    padding: 14px 12px;
  }

  .dropdown {
    position: static;
    width: 100%;
    grid-template-columns: 1fr;
    border: 0;
    box-shadow: none;
    padding: 0 0 8px;
  }

  .nav__actions {
    flex-direction: column;
    margin: 12px 0 0;
  }

  .nav__whatsapp {
    width: 100%;
    height: auto;
    padding: 12px 20px;
    border-radius: 10px;
    font-weight: 600;
  }

  .nav__whatsapp-text {
    display: inline;
  }
}
</style>
