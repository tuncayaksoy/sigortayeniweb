<script setup>
import { reactive, ref } from 'vue'
import BaseIcon from '@/components/BaseIcon.vue'
import { site } from '@/data/site'

const form = reactive({ name: '', email: '', phone: '', subject: 'Genel bilgi', message: '' })
const errors = reactive({})
const sent = ref(false)

const subjects = ['Genel bilgi', 'Teklif hakkında', 'Poliçe işlemleri', 'Hasar bildirimi', 'Şikâyet / öneri']

function submit() {
  Object.keys(errors).forEach((k) => delete errors[k])

  if (form.name.trim().length < 3) errors.name = 'Adınızı ve soyadınızı yazın.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errors.email = 'Geçerli bir e-posta girin.'
  if (!/^0?5\d{9}$/.test(form.phone.replace(/[\s()-]/g, '')))
    errors.phone = 'Cep telefonu 05XX XXX XX XX biçiminde olmalıdır.'
  if (form.message.trim().length < 10) errors.message = 'Mesajınız en az 10 karakter olmalı.'

  if (Object.keys(errors).length) return

  // Gerçek entegrasyonda burada form bir API'ye gönderilir
  sent.value = true
}

const channels = [
  { icon: 'phone', title: 'Çağrı Merkezi', lines: [site.phone.display], href: site.phone.href },
  { icon: 'chat', title: 'WhatsApp', lines: [site.whatsapp.display], href: site.whatsapp.href },
  { icon: 'mail', title: 'E-posta', lines: [site.email.display], href: site.email.href },
  { icon: 'pin', title: 'Merkez Ofis', lines: site.address.lines }
]
</script>

<template>
  <section class="chero">
    <div class="container">
      <span class="eyebrow">Bize Ulaşın</span>
      <h1>Size nasıl yardımcı olabiliriz?</h1>
      <p>Sorularınız, poliçe işlemleriniz ve hasar bildirimleriniz için buradayız.</p>
    </div>
  </section>

  <section class="section">
    <div class="container contact">
      <div class="channels">
        <a
          v-for="c in channels"
          :key="c.title"
          class="channel"
          :href="c.href || undefined"
          :target="c.href && c.href.startsWith('http') ? '_blank' : undefined"
          rel="noopener"
        >
          <span class="channel__icon"><BaseIcon :name="c.icon" :size="22" /></span>
          <div>
            <h3>{{ c.title }}</h3>
            <p v-for="line in c.lines" :key="line">{{ line }}</p>
          </div>
        </a>

        <div class="hours">
          <h3><BaseIcon name="clock" :size="18" /> Çalışma Saatleri</h3>
          <p v-for="h in site.workingHours" :key="h.label">{{ h.label }}: {{ h.value }}</p>
          <p class="hours__note">Hasar ihbar hattı 7/24 açıktır.</p>
        </div>
      </div>

      <div class="card formcard">
        <template v-if="!sent">
          <h2>Bize yazın</h2>
          <p class="formcard__lead">En geç 1 iş günü içinde size dönüş yapıyoruz.</p>

          <form class="form-grid" novalidate @submit.prevent="submit">
            <div class="field">
              <label for="name">Ad Soyad</label>
              <input id="name" v-model="form.name" placeholder="Adınız ve soyadınız" />
              <span v-if="errors.name" class="field__error">{{ errors.name }}</span>
            </div>

            <div class="field">
              <label for="cemail">E-posta</label>
              <input
                id="cemail"
                v-model="form.email"
                type="email"
                :placeholder="site.placeholders.email"
              />
              <span v-if="errors.email" class="field__error">{{ errors.email }}</span>
            </div>

            <div class="field">
              <label for="cphone">Telefon</label>
              <input id="cphone" v-model="form.phone" :placeholder="site.placeholders.phone" />
              <span v-if="errors.phone" class="field__error">{{ errors.phone }}</span>
            </div>

            <div class="field">
              <label for="subject">Konu</label>
              <select id="subject" v-model="form.subject">
                <option v-for="s in subjects" :key="s">{{ s }}</option>
              </select>
            </div>

            <div class="field field--full">
              <label for="message">Mesajınız</label>
              <textarea id="message" v-model="form.message" rows="5" placeholder="Size nasıl yardımcı olabiliriz?"></textarea>
              <span v-if="errors.message" class="field__error">{{ errors.message }}</span>
            </div>

            <button class="btn btn--primary btn--block field--full" type="submit">
              Mesajı Gönder <BaseIcon name="arrow" :size="18" />
            </button>
          </form>
        </template>

        <div v-else class="sent">
          <span class="sent__icon"><BaseIcon name="check" :size="32" /></span>
          <h2>Mesajınız alındı</h2>
          <p>
            Teşekkür ederiz {{ form.name.split(' ')[0] }}. Ekibimiz en kısa sürede
            <strong>{{ form.email }}</strong> adresinden size dönüş yapacak.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chero {
  background: radial-gradient(110% 110% at 20% 0%, var(--navy-700), var(--navy-900) 65%);
  color: #fff;
  padding: 56px 0;
}

.chero p {
  margin: 0;
  color: rgba(255, 255, 255, 0.72);
}

.contact {
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 40px;
  align-items: start;
}

.channels {
  display: grid;
  gap: 14px;
}

.channel {
  display: flex;
  gap: 14px;
  padding: 18px 20px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.channel:hover {
  border-color: var(--cyan-500);
  box-shadow: var(--shadow-sm);
}

.channel__icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 12px;
  background: var(--navy-800);
  color: var(--cyan-400);
}

.channel h3 {
  font-size: 0.98rem;
  margin-bottom: 2px;
}

.channel p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.hours {
  padding: 20px;
  border-radius: var(--radius);
  background: var(--surface-alt);
}

.hours h3 {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.98rem;
  margin-bottom: 10px;
}

.hours h3 svg {
  color: var(--cyan-600);
}

.hours p {
  margin: 0 0 4px;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

.hours__note {
  margin-top: 10px !important;
  font-weight: 600;
  color: var(--navy-800) !important;
}

.formcard {
  padding: 30px;
}

.formcard__lead {
  color: var(--ink-muted);
  margin-bottom: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.field--full {
  grid-column: 1 / -1;
}

.sent {
  text-align: center;
  padding: 30px 10px;
}

.sent__icon {
  display: grid;
  place-items: center;
  width: 68px;
  height: 68px;
  margin: 0 auto 16px;
  border-radius: 50%;
  background: rgba(92, 225, 230, 0.18);
  color: var(--cyan-600);
}

.sent p {
  color: var(--ink-muted);
  max-width: 420px;
  margin: 0 auto;
}

@media (max-width: 900px) {
  .contact {
    grid-template-columns: 1fr;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }
}
</style>
