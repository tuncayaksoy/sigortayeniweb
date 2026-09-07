<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import ComingSoonOverlay from '@/components/ComingSoonOverlay.vue'
import WhatsappPopup from '@/components/WhatsappPopup.vue'
import { site } from '@/data/site'
import { config } from '@/data/config'
import { onMounted, onUnmounted, ref } from 'vue'

/** true iken site kapalı: perde açılır ve arka plan tamamen devre dışı kalır. */
const comingSoon = config.comingSoon.enabled

/**
 * Mobilde sabit WhatsApp butonu, sayfa başındaki teklif formunun aksiyon
 * butonlarının üzerine biniyordu. Bu yüzden dar ekranlarda buton yalnızca
 * kullanıcı hero alanını geçtikten sonra görünür olur; masaüstünde her zaman açıktır.
 */
const MOBILE_BP = 640
const SHOW_AFTER = 420

const fabVisible = ref(true)

function updateFab() {
  fabVisible.value =
    window.innerWidth > MOBILE_BP || window.scrollY > SHOW_AFTER
}

onMounted(() => {
  updateFab()
  window.addEventListener('scroll', updateFab, { passive: true })
  window.addEventListener('resize', updateFab)
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateFab)
  window.removeEventListener('resize', updateFab)
})
</script>

<template>
  <!--
    Perde açıkken arka plan `inert` ile işaretlenir: fare tıklaması, klavye odağı ve
    ekran okuyucu erişimi tarayıcı seviyesinde engellenir.
  -->
  <div :inert="comingSoon || null" :aria-hidden="comingSoon || null">
    <AppHeader />

    <main>
      <!--
        Sayfa bileşenleri çok köklü (fragment) olduğu için <transition> geçiş
        kancalarını bir DOM elemanına bağlayamıyor; mode="out-in" ile giden
        bileşenin "afterLeave" çağrısı hiç gerçekleşmediğinden yeni sayfa
        mount edilmiyor ve ekran boş kalıyordu. Tek köklü sarmalayıcı bunu çözer.
      -->
      <RouterView v-slot="{ Component, route }">
        <transition name="fade" mode="out-in">
          <div :key="route.path" class="view">
            <component :is="Component" />
          </div>
        </transition>
      </RouterView>
    </main>

    <AppFooter />

    <a
      v-show="fabVisible"
      class="whatsapp-fab"
      :href="site.whatsapp.href"
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp destek hattı"
    >
      <BaseIcon name="chat" :size="24" />
      <span>Destek</span>
    </a>
  </div>

  <ComingSoonOverlay v-if="comingSoon" />

  <!-- Perde açıkken duyuru penceresi gösterilmez. -->
  <WhatsappPopup v-else />
</template>

<style scoped>
main {
  min-height: 60vh;
}

.view {
  min-width: 0;
}

.whatsapp-fab {
  position: fixed;
  right: 20px;
  bottom: calc(20px + env(safe-area-inset-bottom, 0px));
  z-index: 90;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 20px;
  border-radius: 999px;
  background: var(--navy-800);
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
  box-shadow: var(--shadow-lg);
  transition: background 0.15s ease, transform 0.15s ease;
}

.whatsapp-fab:hover {
  background: var(--cyan-500);
  color: var(--navy-900);
  transform: translateY(-2px);
}

@media (max-width: 560px) {
  .whatsapp-fab span {
    display: none;
  }

  .whatsapp-fab {
    padding: 14px;
  }
}
</style>
