<script setup>
/**
 * Site girişinde bir kez açılan WhatsApp hattı duyuru penceresi.
 * Kullanıcı kapattığında `sessionStorage` işaretlenir; aynı sekmede tekrar açılmaz.
 * Açıkken sayfa kaydırması kilitlenir ve odak pencere içinde tutulur.
 */
import { onBeforeUnmount, onMounted, nextTick, ref } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { config } from '@/data/config'
import { site } from '@/data/site'

const promo = config.whatsappPopup
const open = ref(false)
const panel = ref(null)

/** Aynı oturumda tekrar göstermemek için kullanılan anahtar. */
const STORAGE_KEY = 'sy-whatsapp-popup-seen'

function seenThisSession() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    // Gizli sekme gibi depolamanın kapalı olduğu durumlarda popup yine gösterilir.
    return false
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(STORAGE_KEY, '1')
  } catch {
    /* depolama yoksa sessizce geç */
  }
}

function close() {
  open.value = false
  markSeen()
  document.body.style.overflow = ''
}

/** Odağı pencere içinde tut; ESC ile kapat. */
function onKeydown(event) {
  if (!open.value) return
  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }
  if (event.key === 'Tab' && panel.value && !panel.value.contains(event.target)) {
    event.preventDefault()
    panel.value.focus()
  }
}

let timer = null

onMounted(() => {
  if (!promo.enabled || seenThisSession()) return

  timer = setTimeout(async () => {
    open.value = true
    document.body.style.overflow = 'hidden'
    await nextTick()
    panel.value?.focus()
  }, promo.delayMs)

  document.addEventListener('keydown', onKeydown, true)
})

onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('keydown', onKeydown, true)
  document.body.style.overflow = ''
})
</script>

<template>
  <transition name="popup">
    <div
      v-if="open"
      class="promo"
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-title"
      @click.self="close"
    >
      <div ref="panel" class="promo__panel" tabindex="-1">
        <button class="promo__close-x" type="button" aria-label="Kapat" @click="close">
          <span aria-hidden="true">&times;</span>
        </button>

        <h2 id="promo-title" class="promo__title">
          sigortayeni WhatsApp Hattı
          <span class="promo__phone">{{ site.whatsapp.display }}</span>
        </h2>

        <div class="promo__card">
          <div class="promo__copy">
            <p class="promo__brand">sigortayeni</p>
            <p class="promo__headline">
              WhatsApp<br />
              <span>hattı yayında!</span>
            </p>
            <p class="promo__lead">
              Tüm sigorta işlemleriniz için size <strong>bir mesaj kadar yakınız!</strong>
            </p>

            <ul class="promo__list">
              <li v-for="item in promo.items" :key="item">{{ item }}</li>
            </ul>
          </div>

          <!-- Telefon görseli tamamen CSS ile çizilir; ek görsel dosyası gerektirmez. -->
          <div class="promo__phone-mock" aria-hidden="true">
            <div class="promo__screen">
              <div class="promo__bubble promo__bubble--in">sigortayeni'ye hoş geldiniz</div>
              <div class="promo__bubble promo__bubble--in">
                İşlem yapmak istediğiniz alanı seçiniz.
              </div>
              <div class="promo__bubble promo__bubble--out">Merhaba</div>
              <ul class="promo__menu">
                <li v-for="item in promo.items" :key="item">{{ item }}</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="promo__actions">
          <a
            class="promo__cta"
            :href="site.whatsapp.href"
            target="_blank"
            rel="noopener"
            @click="close"
          >
            <BaseIcon name="chat" :size="20" />
            <span>WhatsApp'tan Yazın</span>
          </a>
          <button class="promo__close" type="button" @click="close">Kapat</button>
        </div>
      </div>
    </div>
  </transition>
</template>

<style scoped>
.promo {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  overflow-y: auto;
  background: rgba(6, 15, 38, 0.62);
  backdrop-filter: blur(3px);
}

.promo__panel {
  position: relative;
  width: min(560px, 100%);
  margin: auto;
  padding: 32px 28px 28px;
  border-radius: var(--radius-lg);
  background: var(--surface);
  box-shadow: var(--shadow-lg);
  outline: none;
}

.promo__close-x {
  position: absolute;
  top: 12px;
  right: 14px;
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--ink-muted);
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.promo__close-x:hover {
  background: var(--surface-alt);
  color: var(--ink);
}

.promo__title {
  margin: 0 0 20px;
  text-align: center;
  color: var(--navy-700);
  font-size: clamp(1.15rem, 3.4vw, 1.5rem);
}

.promo__phone {
  display: block;
  color: var(--cyan-600);
}

.promo__card {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 18px;
  align-items: center;
  padding: 22px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: linear-gradient(140deg, #f2fbfc 0%, var(--surface-alt) 55%, #eef4fb 100%);
}

.promo__brand {
  margin: 0;
  color: var(--navy-800);
  font-size: 1.35rem;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.promo__headline {
  margin: 2px 0 12px;
  color: var(--navy-800);
  font-size: 1.35rem;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.promo__headline span {
  color: var(--cyan-600);
}

.promo__lead {
  margin: 0 0 12px;
  max-width: 26ch;
  color: var(--ink-muted);
  font-size: 0.92rem;
}

.promo__lead strong {
  color: var(--ink);
}

.promo__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 5px;
}

.promo__list li {
  position: relative;
  padding-left: 16px;
  color: var(--ink);
  font-size: 0.9rem;
  font-weight: 500;
}

.promo__list li::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.6em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--cyan-500);
}

/* --- Telefon görseli --- */
.promo__phone-mock {
  width: 152px;
  padding: 9px;
  border-radius: 22px;
  background: var(--navy-900);
  box-shadow: var(--shadow);
}

.promo__screen {
  display: grid;
  gap: 5px;
  padding: 9px 7px;
  border-radius: 15px;
  background: #eef3f2;
  font-size: 0.5rem;
  line-height: 1.35;
}

.promo__bubble {
  padding: 4px 6px;
  border-radius: 7px;
  background: #fff;
  color: var(--ink);
  box-shadow: var(--shadow-sm);
}

.promo__bubble--out {
  justify-self: end;
  background: #d7f8e0;
}

.promo__menu {
  margin: 3px 0 0;
  padding: 5px 6px;
  list-style: none;
  display: grid;
  gap: 4px;
  border-radius: 7px;
  background: #fff;
  box-shadow: var(--shadow-sm);
}

.promo__menu li {
  padding-bottom: 4px;
  border-bottom: 1px solid var(--line);
  color: var(--ink-muted);
}

.promo__menu li:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

/* --- Aksiyonlar --- */
.promo__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.promo__cta,
.promo__close {
  flex: 1 1 160px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 20px;
  border-radius: 999px;
  font-size: 0.98rem;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

.promo__cta {
  border: 0;
  background: var(--cyan-500);
  color: var(--navy-900);
}

.promo__cta:hover {
  background: var(--cyan-400);
  transform: translateY(-1px);
}

.promo__close {
  border: 1px solid var(--line);
  background: var(--surface);
  color: var(--ink);
}

.promo__close:hover {
  background: var(--surface-alt);
}

/* --- Geçiş --- */
.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.22s ease;
}

.popup-enter-active .promo__panel,
.popup-leave-active .promo__panel {
  transition: transform 0.22s ease;
}

.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}

.popup-enter-from .promo__panel,
.popup-leave-to .promo__panel {
  transform: translateY(14px) scale(0.98);
}

@media (prefers-reduced-motion: reduce) {
  .popup-enter-active,
  .popup-leave-active,
  .popup-enter-active .promo__panel,
  .popup-leave-active .promo__panel {
    transition: none;
  }
}

@media (max-width: 520px) {
  .promo__panel {
    padding: 28px 18px 22px;
  }

  .promo__card {
    grid-template-columns: 1fr;
    justify-items: center;
    text-align: center;
  }

  .promo__lead {
    max-width: none;
  }

  .promo__list {
    justify-items: center;
  }

  .promo__list li {
    text-align: left;
  }
}
</style>
