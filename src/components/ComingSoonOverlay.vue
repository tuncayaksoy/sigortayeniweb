<script setup>
/**
 * Tam ekran "çok yakında" perdesi.
 * Açıkken sayfa kaydırması kilitlenir ve arka plandaki içeriğe erişim engellenir
 * (arka plan App.vue tarafında `inert` ile devre dışı bırakılır).
 */
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteLogo from '@/components/SiteLogo.vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { config } from '@/data/config'
import { site } from '@/data/site'

const cs = config.comingSoon
const panel = ref(null)

/** Perde açıkken klavye ile arka plana sekme yapılmasını da engelle. */
function trapFocus(event) {
  if (event.key !== 'Tab' || !panel.value) return
  if (!panel.value.contains(event.target)) {
    event.preventDefault()
    panel.value.focus()
  }
}

onMounted(() => {
  document.body.style.overflow = 'hidden'
  document.addEventListener('keydown', trapFocus, true)
  panel.value?.focus()
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  document.removeEventListener('keydown', trapFocus, true)
})
</script>

<template>
  <div class="coming-soon" role="dialog" aria-modal="true" aria-labelledby="coming-soon-title">
    <div ref="panel" class="coming-soon__panel" tabindex="-1">
      <SiteLogo variant="light" size="lg" />

      <span class="coming-soon__badge">
        <span class="coming-soon__dot" aria-hidden="true"></span>
        Yayına hazırlanıyor
      </span>

      <h1 id="coming-soon-title">{{ cs.title }}</h1>
      <p class="coming-soon__message">{{ cs.message }}</p>

      <template v-if="cs.showContact">
        <div class="coming-soon__contact">
          <a :href="site.phone.href">
            <BaseIcon name="phone" :size="18" />
            <span>{{ site.phone.display }}</span>
          </a>
          <a :href="site.email.href">
            <BaseIcon name="mail" :size="18" />
            <span>{{ site.email.display }}</span>
          </a>
        </div>
        <p class="coming-soon__note">{{ cs.note }}</p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.coming-soon {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  overflow-y: auto;
  background:
    radial-gradient(circle at 20% 20%, rgba(53, 205, 212, 0.22), transparent 55%),
    radial-gradient(circle at 80% 80%, rgba(26, 52, 104, 0.6), transparent 60%),
    var(--navy-900);
}

.coming-soon__panel {
  width: min(680px, 100%);
  text-align: center;
  color: #fff;
  outline: none;
}

.coming-soon__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 28px;
  padding: 7px 16px;
  border: 1px solid rgba(92, 225, 230, 0.35);
  border-radius: 999px;
  background: rgba(92, 225, 230, 0.1);
  color: var(--cyan-400);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.coming-soon__dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--cyan-400);
  animation: pulse 1.8s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.35;
    transform: scale(0.75);
  }
}

@media (prefers-reduced-motion: reduce) {
  .coming-soon__dot {
    animation: none;
  }
}

.coming-soon__panel h1 {
  margin: 20px 0 0;
  font-size: clamp(1.9rem, 5vw, 2.9rem);
}

.coming-soon__message {
  margin: 16px auto 0;
  max-width: 52ch;
  color: rgba(255, 255, 255, 0.78);
  font-size: 1.02rem;
}

.coming-soon__contact {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
}

.coming-soon__contact a {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 20px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  transition: background 0.15s ease, border-color 0.15s ease;
}

.coming-soon__contact a:hover {
  background: rgba(92, 225, 230, 0.14);
  border-color: rgba(92, 225, 230, 0.45);
}

.coming-soon__note {
  margin-top: 18px;
  color: rgba(255, 255, 255, 0.5);
  font-size: 0.88rem;
}
</style>
