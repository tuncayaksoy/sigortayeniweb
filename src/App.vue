<script setup>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { site } from '@/data/site'
</script>

<template>
  <AppHeader />

  <main>
    <RouterView v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </main>

  <AppFooter />

  <a
    class="whatsapp-fab"
    :href="site.whatsapp.href"
    target="_blank"
    rel="noopener"
    aria-label="WhatsApp destek hattı"
  >
    <BaseIcon name="chat" :size="24" />
    <span>Destek</span>
  </a>
</template>

<style scoped>
main {
  min-height: 60vh;
}

.whatsapp-fab {
  position: fixed;
  right: 20px;
  bottom: 20px;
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
