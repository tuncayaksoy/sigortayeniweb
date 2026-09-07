<script setup>
import { computed, onUnmounted, reactive, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { products, partners } from '@/data/products'
import { site } from '@/data/site'
import { createInsuranceClaim } from '@/services/insuranceApi'

const props = defineProps({
  initialProduct: { type: String, default: 'trafik' }
})

const steps = ['Bilgilerinizi Girin', 'Poliçe Teklifinizi Alın']
const step = ref(0)
const loading = ref(false)
const selectedOffer = ref(null)
const submitted = ref(false)

/** OTP doğrulama ekranı durumu (create-insurance-claim 2. adımı). */
const otpStage = ref(false)
const claimId = ref(null)
const otpCode = ref('')
const otpError = ref('')
const otpInfo = ref('')
const otpVerifying = ref(false)
const otpResending = ref(false)
/** OTP doğrulandı, talep oluşturuldu. */
const claimSent = ref(false)
/** Akışı hangi buton başlattı: 'quote' (teklif) veya 'callback' (beni arayın). */
const otpPurpose = ref('quote')
const callbackLoading = ref(false)

/** Yeniden gönderme kilidi: kod gönderildikten sonra 5 dakika beklenir. */
const OTP_RESEND_SECONDS = 300
const otpSeconds = ref(0)
let otpTimer = null

/** mm:ss biçiminde kalan süre. */
const otpCountdown = computed(() => {
  const m = Math.floor(otpSeconds.value / 60)
  const sec = otpSeconds.value % 60
  return `${m}:${String(sec).padStart(2, '0')}`
})

function stopOtpTimer() {
  if (otpTimer) {
    clearInterval(otpTimer)
    otpTimer = null
  }
  otpSeconds.value = 0
}

/**
 * Geri sayımı başlatır. Sekme arka plandayken tick'ler kısılabildiği için
 * kalan süre sabit bir bitiş zamanından hesaplanır.
 */
function startOtpTimer() {
  if (otpTimer) clearInterval(otpTimer)

  const deadline = Date.now() + OTP_RESEND_SECONDS * 1000
  otpSeconds.value = OTP_RESEND_SECONDS

  otpTimer = setInterval(() => {
    const left = Math.ceil((deadline - Date.now()) / 1000)
    otpSeconds.value = left > 0 ? left : 0
    if (left <= 0) {
      clearInterval(otpTimer)
      otpTimer = null
    }
  }, 1000)
}

onUnmounted(stopOtpTimer)
const apiError = ref('')

const form = reactive({
  product: props.initialProduct,
  identity: '',
  plate: '',
  phone: '',
  consent: false
})

watch(
  () => props.initialProduct,
  (val) => {
    if (val) form.product = val
  }
)

const activeProduct = computed(
  () => products.find((p) => p.slug === form.product) || products[0]
)

/** Sihirbaz sekmelerinde gösterilen ürünler ve sıraları. */
const TAB_ORDER = ['trafik', 'kasko', 'saglik', 'konut', 'dask']

const tabProducts = computed(() =>
  TAB_ORDER.map((slug) => products.find((p) => p.slug === slug)).filter(Boolean)
)

// Plaka yalnızca araç ürünlerinde (kasko / trafik) sorulur
const needsPlate = computed(() => ['kasko', 'trafik'].includes(form.product))

/**
 * Türk plaka standardı:
 *   - İl kodu 01-81
 *   - 1 harf + 4-5 rakam   (34 A 1234)
 *   - 2 harf + 3-4 rakam   (34 AB 123)
 *   - 3 harf + 2-3 rakam   (34 ABC 12)
 */
const PLATE_RE =
  /^(0[1-9]|[1-7]\d|8[01])(?:[A-Z]\d{4,5}|[A-Z]{2}\d{3,4}|[A-Z]{3}\d{2,3})$/

const TR_MAP = { İ: 'I', I: 'I', Ş: 'S', Ğ: 'G', Ü: 'U', Ö: 'O', Ç: 'C' }

/** Girdiyi boşluksuz, büyük harfli ve Latin karakterli hâle getirir. */
function normalizePlate(value) {
  return (value || '')
    .toUpperCase()
    .replace(/[İIŞĞÜÖÇ]/g, (ch) => TR_MAP[ch])
    .replace(/[^A-Z0-9]/g, '')
}

/** 34ABC123 -> 34 ABC 123 */
function formatPlate(value) {
  const raw = normalizePlate(value).slice(0, 8)
  const m = raw.match(/^(\d{0,2})([A-Z]{0,3})(\d{0,5})$/)
  if (!m) return raw
  return [m[1], m[2], m[3]].filter(Boolean).join(' ')
}

function onPlateInput(event) {
  form.plate = formatPlate(event.target.value)
}

/**
 * T.C. kimlik numarası doğrulaması (NVİ algoritması):
 *   - 11 hane, ilk hane 0 olamaz
 *   - 10. hane: (tek sıradakilerin toplamı * 7 - çift sıradakilerin toplamı) % 10
 *   - 11. hane: ilk 10 hanenin toplamı % 10
 */
function isValidTckn(value) {
  const v = (value || '').replace(/\D/g, '')
  if (!/^[1-9]\d{10}$/.test(v)) return false

  const d = v.split('').map(Number)
  const odd = d[0] + d[2] + d[4] + d[6] + d[8]
  const even = d[1] + d[3] + d[5] + d[7]

  if ((odd * 7 - even) % 10 !== d[9]) return false
  if ((odd + even + d[9]) % 10 !== d[10]) return false

  return true
}

/**
 * Vergi kimlik numarası doğrulaması (GİB algoritması):
 *   - 10 hane
 *   - İlk 9 hane için: t = (hane + 10 - sıra) % 10;
 *     t = 9 ise katkı 9, değilse (t * 2^(10-sıra)) % 9
 *   - Kontrol hanesi: (10 - toplam % 10) % 10
 */
function isValidVkn(value) {
  const v = (value || '').replace(/\D/g, '')
  if (!/^\d{10}$/.test(v)) return false

  const d = v.split('').map(Number)
  let sum = 0
  for (let i = 0; i < 9; i++) {
    const t = (d[i] + 9 - i) % 10
    sum += t === 9 ? 9 : (t * 2 ** (9 - i)) % 9
  }

  return (10 - (sum % 10)) % 10 === d[9]
}

function onIdentityInput(event) {
  form.identity = event.target.value.replace(/\D/g, '').slice(0, 11)
}

/** Girdiyi 11 haneli 0XXXXXXXXXX biçimine indirger (+90 / 90 / 0 önekleri temizlenir). */
function normalizePhone(value) {
  let v = (value || '').replace(/\D/g, '')
  if (v.startsWith('90')) v = v.slice(2)
  else if (v.startsWith('0')) v = v.slice(1)
  return v ? `0${v.slice(0, 10)}` : ''
}

/** 05321234567 -> 0532 123 45 67 */
function formatPhone(value) {
  const raw = normalizePhone(value)
  if (!raw) return ''
  const m = raw.match(/^(\d{0,4})(\d{0,3})(\d{0,2})(\d{0,2})$/)
  if (!m) return raw
  return [m[1], m[2], m[3], m[4]].filter(Boolean).join(' ')
}

/** Geçerli bir Türk GSM numarası mı? (05XX, operatör kodu 50-56 aralığı) */
function isValidPhone(value) {
  return /^05[0-6]\d{8}$/.test(normalizePhone(value))
}

function onPhoneInput(event) {
  form.phone = formatPhone(event.target.value)
}

const errors = reactive({})

/**
 * Basit bot koruması: iki basamaklı bir toplama sorusu.
 * Sunucu tarafı doğrulama yoktur; asıl sınırlama API'deki RequestLimit'tir.
 */
const captcha = reactive({ a: 0, b: 0, answer: '' })

function newCaptcha() {
  captcha.a = Math.floor(Math.random() * 9) + 1
  captcha.b = Math.floor(Math.random() * 9) + 1
  captcha.answer = ''
}

newCaptcha()

function onCaptchaInput(event) {
  captcha.answer = event.target.value.replace(/\D/g, '').slice(0, 2)
  event.target.value = captcha.answer
  delete errors.captcha
}

/** Doğruysa true; yanlışsa hata yazıp yeni soru üretir. */
function validateCaptcha() {
  if (!captcha.answer) {
    errors.captcha = 'Güvenlik sorusunu yanıtlayın.'
    return false
  }

  if (Number(captcha.answer) !== captcha.a + captcha.b) {
    errors.captcha = 'Güvenlik sorusunun yanıtı hatalı.'
    newCaptcha()
    return false
  }

  return true
}

// Araç dışı bir ürüne geçilirse plaka verisi ve hatası taşınmasın
watch(needsPlate, (val) => {
  if (!val) {
    form.plate = ''
    delete errors.plate
  }
})

function validateStep1() {
  Object.keys(errors).forEach((k) => delete errors[k])

  // 11 hane girildiyse T.C. kimlik, 10 hane girildiyse vergi no doğrulanır.
  const identity = form.identity.replace(/\D/g, '')
  if (!identity) errors.identity = 'T.C. kimlik numaranızı veya vergi numaranızı girin.'
  else if (identity.length === 11) {
    if (!isValidTckn(identity)) errors.identity = 'Geçerli bir T.C. kimlik numarası girin.'
  } else if (identity.length === 10) {
    if (!isValidVkn(identity)) errors.identity = 'Geçerli bir vergi numarası girin.'
  } else {
    errors.identity = 'T.C. kimlik no 11, vergi no 10 haneli olmalıdır.'
  }

  const phone = normalizePhone(form.phone)
  if (!phone) errors.phone = 'Cep telefonu numaranızı girin.'
  else if (phone.length !== 11)
    errors.phone = 'Cep telefonu 11 haneli olmalıdır (05XX XXX XX XX).'
  else if (!isValidPhone(phone))
    errors.phone = 'Geçerli bir cep telefonu girin (örn. 0532 123 45 67).'
  if (needsPlate.value && !PLATE_RE.test(normalizePlate(form.plate)))
    errors.plate = 'Geçerli bir plaka girin (örn. 34 ABC 123).'
  if (!form.consent) errors.consent = 'Devam etmek için onay vermelisiniz.'
  validateCaptcha()

  return Object.keys(errors).length === 0
}

/** Girilen bilgilerden deterministik "teklif" listesi üretir (demo amaçlı). */
const offers = ref([])

function buildOffers() {
  const base = Number(activeProduct.value.startingPrice.replace('.', ''))
  const seed = Number(form.identity.slice(-2) || 42)

  offers.value = partners
    .slice(0, 8)
    .map((company, i) => {
      const factor = 1 + ((seed + i * 17) % 55) / 100
      const price = Math.round((base * factor) / 10) * 10
      return {
        id: `${company}-${i}`,
        company,
        price,
        rating: (4 + ((seed + i * 7) % 10) / 10).toFixed(1),
        installment: 12,
        perks: [
          i % 2 === 0 ? 'Yol yardım dahil' : 'Anlaşmalı servis',
          i % 3 === 0 ? 'İkame araç' : 'Mini onarım',
          '12 taksit imkânı'
        ]
      }
    })
    .sort((a, b) => a.price - b.price)
}

const cheapest = computed(() => (offers.value.length ? offers.value[0].id : null))

/** API'ye gönderilecek ortak talep gövdesi. */
function claimPayload() {
  return {
    identity: form.identity.replace(/\D/g, ''),
    phone: normalizePhone(form.phone),
    licensePlateNumber: needsPlate.value ? normalizePlate(form.plate) : '',
    isCallMeRequest: otpPurpose.value === 'callback'
  }
}

/** 1. adım: id null gönderilir, telefona OTP gider. */
async function requestOtp() {
  const result = await createInsuranceClaim({ id: null, ...claimPayload() })

  if (!result.success) {
    apiError.value = result.message || 'Doğrulama kodu gönderilemedi. Lütfen tekrar deneyin.'
    return false
  }

  claimId.value = result.data?.id || null
  return true
}

/** OTP gönderir ve başarılıysa doğrulama ekranını açar. */
async function startOtpFlow(purpose) {
  apiError.value = ''
  otpPurpose.value = purpose

  const ok = await requestOtp()
  if (!ok) return

  otpCode.value = ''
  otpError.value = ''
  otpInfo.value = ''
  otpStage.value = true
  startOtpTimer()
  newCaptcha()
}

function next() {
  if (step.value === 0) {
    if (!validateStep1()) return

    loading.value = true
    startOtpFlow('quote').finally(() => {
      loading.value = false
    })
    return
  }

  if (step.value === 1) {
    if (!selectedOffer.value) return
    step.value = 2
  }
}

function back() {
  if (step.value > 0) step.value -= 1
}

function selectOffer(offer) {
  selectedOffer.value = offer.id
}

const chosen = computed(() => offers.value.find((o) => o.id === selectedOffer.value))

function completePurchase() {
  submitted.value = true
}

/**
 * Geri arama talebi: sadece telefon ve onay doğrulanır, ardından teklif akışıyla
 * aynı OTP doğrulaması işletilir.
 */
function requestCallback() {
  Object.keys(errors).forEach((k) => delete errors[k])

  const phone = normalizePhone(form.phone)
  if (!phone) errors.phone = 'Sizi arayabilmemiz için cep telefonu numaranızı girin.'
  else if (!isValidPhone(phone))
    errors.phone = 'Geçerli bir cep telefonu girin (örn. 0532 123 45 67).'
  if (!form.consent) errors.consent = 'Devam etmek için onay vermelisiniz.'
  validateCaptcha()

  if (Object.keys(errors).length) return

  callbackLoading.value = true
  startOtpFlow('callback').finally(() => {
    callbackLoading.value = false
  })
}

function onOtpInput(event) {
  otpCode.value = event.target.value.replace(/\D/g, '').slice(0, 6)
  // Rakam dışı karakterler girildiğinde model değişmediği için DOM'u elle eşitliyoruz
  event.target.value = otpCode.value
  otpError.value = ''
}

/** Rakam dışı tuşları en baştan engeller (mobil klavye + masaüstü). */
function onOtpKeypress(event) {
  if (!/\d/.test(event.key)) event.preventDefault()
}

/** 2. adım: 1. adımdan dönen id ile OTP doğrulanır. */
async function verifyOtp() {
  if (otpCode.value.length !== 6) {
    otpError.value = 'Doğrulama kodu 6 haneli olmalıdır.'
    return
  }

  otpError.value = ''
  otpInfo.value = ''
  otpVerifying.value = true

  try {
    const result = await createInsuranceClaim({
      id: claimId.value,
      ...claimPayload(),
      otpCode: Number(otpCode.value)
    })

    if (!result.success) {
      otpError.value = result.message || 'Doğrulama kodu doğrulanamadı.'
      return
    }

    otpStage.value = false
    claimSent.value = true
    stopOtpTimer()
  } finally {
    otpVerifying.value = false
  }
}

/** Yeni bir OTP ister; dönen id bir sonraki doğrulamada kullanılır. */
async function resendOtp() {
  if (otpSeconds.value > 0 || otpResending.value) return

  otpError.value = ''
  otpInfo.value = ''
  otpResending.value = true

  try {
    apiError.value = ''
    const ok = await requestOtp()
    if (ok) {
      otpCode.value = ''
      otpInfo.value = 'Yeni doğrulama kodu gönderildi.'
      startOtpTimer()
    } else {
      otpError.value = apiError.value
      apiError.value = ''
    }
  } finally {
    otpResending.value = false
  }
}

/** OTP ekranından bilgi girişine döner. */
function cancelOtp() {
  stopOtpTimer()
  otpStage.value = false
  claimSent.value = false
  claimId.value = null
  otpCode.value = ''
  otpError.value = ''
  otpInfo.value = ''
}

function restart() {
  step.value = 0
  submitted.value = false
  selectedOffer.value = null
  offers.value = []
  cancelOtp()
  newCaptcha()
  apiError.value = ''
}

const formatPrice = (v) => new Intl.NumberFormat('tr-TR').format(v)

/** Üstteki adım göstergesi: talep oluşturulunca ikinci adıma geçer. */
const stepperIndex = computed(() => (claimSent.value ? 1 : 0))
</script>

<template>
  <div class="wizard">
    <ol class="stepper">
      <li
        v-for="(label, i) in steps"
        :key="label"
        class="stepper__item"
        :class="{ 'is-active': stepperIndex === i, 'is-done': stepperIndex > i }"
      >
        <span class="stepper__dot">
          <BaseIcon v-if="stepperIndex > i" name="check" :size="15" />
          <template v-else>{{ i + 1 }}</template>
        </span>
        <span class="stepper__label">{{ label }}</span>
      </li>
    </ol>

    <!-- 1. Adım: Bilgi girişi -->
    <div v-if="step === 0" class="panel">
      <template v-if="!otpStage && !claimSent">
      <div class="product-tabs">
        <button
          v-for="p in tabProducts"
          :key="p.slug"
          class="product-tab"
          :class="{ 'is-active': form.product === p.slug }"
          type="button"
          @click="form.product = p.slug"
        >
          <BaseIcon :name="p.icon" :size="22" />
          {{ p.short }}
        </button>
      </div>

      <form class="form-grid" novalidate @submit.prevent="next">
        <div class="field">
          <label for="identity">T.C. Kimlik No / Vergi No</label>
          <input
            id="identity"
            :value="form.identity"
            inputmode="numeric"
            autocomplete="off"
            maxlength="11"
            @input="onIdentityInput"
          />
          <span v-if="errors.identity" class="field__error">{{ errors.identity }}</span>
        </div>

        <div class="field">
          <label for="phone">Cep Telefonu</label>
          <input
            id="phone"
            :value="form.phone"
            inputmode="tel"
            autocomplete="tel"
            maxlength="14"
            @input="onPhoneInput"
          />
          <span v-if="errors.phone" class="field__error">{{ errors.phone }}</span>
        </div>

        <div v-if="needsPlate" class="field field--full">
          <label for="plate">Plaka</label>
          <input
            id="plate"
            :value="form.plate"
            maxlength="10"
            autocapitalize="characters"
            @input="onPlateInput"
          />
          <span v-if="errors.plate" class="field__error">{{ errors.plate }}</span>
        </div>

        <div class="field field--full">
          <label for="captcha">Güvenlik Sorusu</label>
          <div class="captcha">
            <span class="captcha__question" aria-hidden="true">
              {{ captcha.a }} + {{ captcha.b }} = ?
            </span>
            <button
              class="captcha__refresh"
              type="button"
              title="Yeni soru"
              aria-label="Yeni güvenlik sorusu"
              @click="newCaptcha"
            >
              ⟳
            </button>
            <input
              id="captcha"
              class="captcha__input"
              :value="captcha.answer"
              inputmode="numeric"
              pattern="[0-9]*"
              autocomplete="off"
              maxlength="2"
              :aria-label="`${captcha.a} artı ${captcha.b} kaç eder?`"
              placeholder="Sonuç"
              @input="onCaptchaInput"
            />
          </div>
          <span v-if="errors.captcha" class="field__error">{{ errors.captcha }}</span>
        </div>

        <label class="consent">
          <input v-model="form.consent" type="checkbox" />
          <span>
            Kişisel verilerimin teklif oluşturulması amacıyla işlenmesini ve tarafıma
            ticari elektronik ileti gönderilmesini kabul ediyorum.
          </span>
        </label>
        <span v-if="errors.consent" class="field__error consent__error">{{ errors.consent }}</span>

        <div class="actions">
          <button class="btn btn--primary" type="submit" :disabled="loading || callbackLoading">
            <template v-if="loading">Kod gönderiliyor…</template>
            <template v-else>
              {{ activeProduct.short }} Teklifi Al
              <BaseIcon name="arrow" :size="18" />
            </template>
          </button>
          <button
            class="btn btn--outline"
            type="button"
            :disabled="loading || callbackLoading"
            @click="requestCallback"
          >
            <template v-if="callbackLoading">Kod gönderiliyor…</template>
            <template v-else>
              <BaseIcon name="headset" :size="18" /> Beni Arayın
            </template>
          </button>
        </div>

        <p v-if="apiError" class="field__error api-error">{{ apiError }}</p>

      </form>

      <p class="note">
        <BaseIcon name="lock" :size="14" /> Bilgileriniz 256-bit SSL ile şifrelenir,
        üçüncü kişilerle paylaşılmaz.
      </p>
      </template>

      <!-- OTP doğrulama -->
      <template v-else-if="otpStage">
        <div class="otp">
          <span class="otp__icon"><BaseIcon name="lock" :size="26" /></span>
          <h3>Telefonunuzu Doğrulayın</h3>
          <p>
            <strong>{{ form.phone }}</strong> numarasına gönderdiğimiz 6 haneli
            doğrulama kodunu girin.
          </p>

          <form novalidate @submit.prevent="verifyOtp">
            <input
              class="otp__input"
              :value="otpCode"
              inputmode="numeric"
              pattern="[0-9]*"
              autocomplete="one-time-code"
              maxlength="6"
              placeholder="______"
              @keypress="onOtpKeypress"
              @input="onOtpInput"
            />
            <span v-if="otpError" class="field__error">{{ otpError }}</span>
            <span v-else-if="otpInfo" class="otp__info">{{ otpInfo }}</span>

            <p class="otp__timer">
              <template v-if="otpSeconds > 0">
                Kodun geçerlilik süresi: <strong>{{ otpCountdown }}</strong>
              </template>
              <template v-else>
                Süre doldu. Yeni bir doğrulama kodu isteyebilirsiniz.
              </template>
            </p>

            <button
              class="btn btn--primary btn--block"
              type="submit"
              :disabled="otpVerifying || otpCode.length !== 6"
            >
              <template v-if="otpVerifying">Doğrulanıyor…</template>
              <template v-else>Doğrula ve Gönder</template>
            </button>
          </form>

          <div class="otp__actions">
            <button class="btn btn--outline" type="button" @click="cancelOtp">
              Bilgileri Düzenle
            </button>
            <button
              class="btn btn--outline"
              type="button"
              :disabled="otpResending || otpSeconds > 0"
              @click="resendOtp"
            >
              <template v-if="otpResending">Gönderiliyor…</template>
              <template v-else-if="otpSeconds > 0">Tekrar Gönder ({{ otpCountdown }})</template>
              <template v-else>Kodu Tekrar Gönder</template>
            </button>
          </div>
        </div>
      </template>

      <!-- Talep oluşturuldu -->
      <template v-else>
        <div class="success">
          <span class="success__icon"><BaseIcon name="check" :size="34" /></span>
          <h3>Talebiniz Alındı</h3>
          <p v-if="otpPurpose === 'callback'">
            Geri arama talebiniz oluşturuldu. Müşteri temsilcimiz en kısa sürede
            <strong>{{ site.callbackPhone.display }}</strong> numarasından sizinle irtibata geçecek.
          </p>
          <p v-else>
            {{ activeProduct.name }} talebiniz oluşturuldu. Müşteri temsilcimiz en kısa
            sürede <strong>{{ site.callbackPhone.display }}</strong> numarasından sizinle irtibata geçecek.
          </p>
          <button class="btn btn--navy" type="button" @click="restart">Yeni Talep Oluştur</button>
        </div>
      </template>
    </div>

    <!-- 2. Adım: Teklif karşılaştırma -->
    <div v-else-if="step === 1" class="panel">
      <div class="panel__head">
        <div>
          <h3>{{ activeProduct.name }} için {{ offers.length }} teklif bulundu</h3>
          <p>En uygun fiyattan pahalıya doğru sıralandı. Devam etmek için bir teklif seçin.</p>
        </div>
        <button class="btn btn--outline" type="button" @click="back">Bilgileri Düzenle</button>
      </div>

      <ul class="offers">
        <li
          v-for="offer in offers"
          :key="offer.id"
          class="offer"
          :class="{ 'is-selected': selectedOffer === offer.id }"
          @click="selectOffer(offer)"
        >
          <div class="offer__company">
            <span class="offer__avatar">{{ offer.company.charAt(0) }}</span>
            <div>
              <strong>{{ offer.company }}</strong>
              <span class="offer__rating">
                <BaseIcon name="star" :size="14" /> {{ offer.rating }}
              </span>
              <span v-if="offer.id === cheapest" class="offer__badge">En uygun</span>
            </div>
          </div>

          <ul class="offer__perks">
            <li v-for="perk in offer.perks" :key="perk">
              <BaseIcon name="check" :size="14" /> {{ perk }}
            </li>
          </ul>

          <div class="offer__price">
            <strong>{{ formatPrice(offer.price) }} ₺</strong>
            <small>{{ offer.installment }} taksit: {{ formatPrice(Math.round(offer.price / offer.installment)) }} ₺</small>
          </div>

          <span class="offer__radio" aria-hidden="true">
            <BaseIcon v-if="selectedOffer === offer.id" name="check" :size="15" />
          </span>
        </li>
      </ul>

      <button class="btn btn--primary btn--block" type="button" :disabled="!selectedOffer" @click="next">
        Seçilen Teklifle Devam Et
        <BaseIcon name="arrow" :size="18" />
      </button>
    </div>

    <!-- 3. Adım: Satın alma -->
    <div v-else class="panel">
      <template v-if="!submitted">
        <div class="summary">
          <h3>Poliçe Özeti</h3>
          <dl>
            <div><dt>Ürün</dt><dd>{{ activeProduct.name }}</dd></div>
            <div><dt>Sigorta Şirketi</dt><dd>{{ chosen?.company }}</dd></div>
            <div v-if="needsPlate"><dt>Plaka</dt><dd>{{ form.plate }}</dd></div>
            <div><dt>Cep Telefonu</dt><dd>{{ form.phone }}</dd></div>
            <div class="summary__total">
              <dt>Toplam Prim</dt>
              <dd>{{ formatPrice(chosen?.price || 0) }} ₺</dd>
            </div>
          </dl>
        </div>

        <div class="pay">
          <h3>Ödeme Bilgileri</h3>
          <div class="form-grid">
            <div class="field field--full">
              <label for="cardName">Kart Üzerindeki İsim</label>
              <input id="cardName" placeholder="Ad Soyad" autocomplete="cc-name" />
            </div>
            <div class="field field--full">
              <label for="cardNo">Kart Numarası</label>
              <input id="cardNo" placeholder="0000 0000 0000 0000" inputmode="numeric" autocomplete="cc-number" />
            </div>
            <div class="field">
              <label for="exp">Son Kullanma</label>
              <input id="exp" placeholder="AA/YY" autocomplete="cc-exp" />
            </div>
            <div class="field">
              <label for="cvv">CVV</label>
              <input id="cvv" placeholder="000" inputmode="numeric" autocomplete="cc-csc" />
            </div>
          </div>

          <div class="pay__actions">
            <button class="btn btn--outline" type="button" @click="back">Geri Dön</button>
            <button class="btn btn--primary" type="button" @click="completePurchase">
              <BaseIcon name="lock" :size="17" /> 3D Secure ile Öde
            </button>
          </div>
          <p class="note">Bu bir demo ekranıdır; gerçek bir tahsilat yapılmaz.</p>
        </div>
      </template>

      <div v-else class="success">
        <span class="success__icon"><BaseIcon name="check" :size="34" /></span>
        <h3>Poliçeniz hazır!</h3>
        <p>
          {{ chosen?.company }} tarafından düzenlenen {{ activeProduct.name.toLowerCase() }}
          poliçeniz <strong>{{ form.phone }}</strong> numarasına SMS ile gönderildi.
        </p>
        <button class="btn btn--navy" type="button" @click="restart">Yeni Teklif Al</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.wizard {
  background: #fff;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  /* Dar ekranlarda içerik genişliği kartı taşırmasın */
  min-width: 0;
  max-width: 100%;
}

/* Adım göstergesi */
.stepper {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  background: var(--navy-800);
}

.stepper__item {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px 12px;
  color: rgba(255, 255, 255, 0.55);
  font-size: 0.88rem;
  font-weight: 600;
  position: relative;
}

.stepper__item.is-active {
  color: #fff;
  background: rgba(92, 225, 230, 0.12);
}

.stepper__item.is-done {
  color: var(--cyan-400);
}

.stepper__dot {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  flex: none;
  border-radius: 50%;
  border: 1.5px solid currentColor;
  font-size: 0.8rem;
}

.stepper__item.is-done .stepper__dot {
  background: var(--cyan-400);
  border-color: var(--cyan-400);
  color: var(--navy-800);
}

.panel {
  padding: 28px;
  min-width: 0;
}

.panel__head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
}

.panel__head h3 {
  margin-bottom: 4px;
}

.panel__head p {
  margin: 0;
  color: var(--ink-muted);
  font-size: 0.9rem;
}

/* Ürün sekmeleri */
.product-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
  margin-bottom: 22px;
}

.product-tab {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 88px;
  padding: 12px 8px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--ink-muted);
  font-size: 0.82rem;
  font-weight: 600;
  transition: all 0.15s ease;
}

.product-tab:hover {
  border-color: var(--cyan-500);
  color: var(--ink);
}

.product-tab.is-active {
  background: var(--navy-800);
  border-color: var(--navy-800);
  color: #fff;
}

.product-tab.is-active svg {
  color: var(--cyan-400);
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px 16px;
  min-width: 0;
}

/* input'ların varsayılan iç genişliği grid sütununu şişirmesin */
.form-grid .field,
.form-grid .field input {
  min-width: 0;
}

/* Alanlar arası ve etiket–kutu arası boşluk sihirbazda daha sıkı */
.form-grid .field {
  gap: 4px;
}

.field--full {
  grid-column: 1 / -1;
}

.consent {
  grid-column: 1 / -1;
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 0.82rem;
  color: var(--ink-muted);
  line-height: 1.5;
  cursor: pointer;
}

.consent span {
  min-width: 0;
}

.consent input {
  margin-top: 3px;
  width: 17px;
  height: 17px;
  flex: none;
  accent-color: var(--cyan-600);
}

.consent__error {
  grid-column: 1 / -1;
  margin-top: -8px;
}

.actions {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.actions .btn {
  padding: 15px 18px;
  font-size: 1rem;
  min-width: 0;
  white-space: normal;
}

.note {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 16px 0 0;
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.api-error {
  grid-column: 1 / -1;
}

/* Basit güvenlik sorusu */
.captcha {
  display: flex;
  align-items: center;
  gap: 10px;
}

.captcha__question {
  flex: none;
  padding: 10px 14px;
  border-radius: var(--radius-sm);
  background: var(--surface-alt);
  border: 1px dashed var(--line);
  color: var(--navy-800);
  font-weight: 700;
  font-size: 1.02rem;
  letter-spacing: 0.14em;
  font-style: italic;
  user-select: none;
}

.captcha__refresh {
  flex: none;
  width: 38px;
  height: 38px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--ink-muted);
  font-size: 1.05rem;
  line-height: 1;
}

.captcha__refresh:hover {
  border-color: var(--cyan-500);
  color: var(--ink);
}

.captcha__input {
  flex: 1;
  min-width: 0;
}

/* OTP doğrulama ekranı */
.otp {
  text-align: center;
  max-width: 380px;
  margin: 0 auto;
  padding: 10px 0 6px;
}

.otp__icon {
  display: grid;
  place-items: center;
  width: 58px;
  height: 58px;
  margin: 0 auto 14px;
  border-radius: 50%;
  background: rgba(92, 225, 230, 0.18);
  color: var(--cyan-600);
}

.otp p {
  color: var(--ink-muted);
  font-size: 0.9rem;
  margin-bottom: 18px;
}

.otp form {
  display: grid;
  gap: 10px;
}

.otp__input {
  width: 100%;
  text-align: center;
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.5em;
  text-indent: 0.5em;
  padding: 14px 10px;
}

.otp__info {
  font-size: 0.82rem;
  color: var(--cyan-600);
}

.otp__timer {
  margin: 2px 0 0;
  font-size: 0.82rem;
  color: var(--ink-muted);
}

.otp__timer strong {
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}

.otp__actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}

.otp__actions .btn {
  min-width: 0;
  white-space: normal;
  font-size: 0.88rem;
}

/* Teklif listesi */
.offers {
  list-style: none;
  margin: 0 0 20px;
  padding: 0;
  display: grid;
  gap: 12px;
  max-height: 460px;
  overflow-y: auto;
}

.offer {
  display: grid;
  grid-template-columns: 1.1fr 1.2fr auto 28px;
  align-items: center;
  gap: 16px;
  padding: 16px 18px;
  border: 1.5px solid var(--line);
  border-radius: var(--radius);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.offer:hover {
  border-color: var(--cyan-500);
}

.offer.is-selected {
  border-color: var(--cyan-500);
  background: rgba(92, 225, 230, 0.07);
  box-shadow: 0 0 0 3px rgba(92, 225, 230, 0.18);
}

.offer__company {
  display: flex;
  align-items: center;
  gap: 12px;
}

.offer__avatar {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  flex: none;
  border-radius: 12px;
  background: var(--navy-800);
  color: var(--cyan-400);
  font-weight: 700;
}

.offer__company strong {
  display: block;
  font-size: 0.95rem;
}

.offer__rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.offer__badge {
  display: inline-block;
  margin-left: 8px;
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--cyan-400);
  color: var(--navy-800);
  font-size: 0.68rem;
  font-weight: 700;
}

.offer__perks {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 3px;
  font-size: 0.8rem;
  color: var(--ink-muted);
}

.offer__perks li {
  display: flex;
  align-items: center;
  gap: 6px;
}

.offer__perks svg {
  color: var(--cyan-600);
  flex: none;
}

.offer__price {
  text-align: right;
}

.offer__price strong {
  display: block;
  font-size: 1.32rem;
  color: var(--navy-800);
}

.offer__price small {
  color: var(--ink-muted);
  font-size: 0.75rem;
}

.offer__radio {
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 1.5px solid var(--line);
  color: #fff;
}

.offer.is-selected .offer__radio {
  background: var(--cyan-500);
  border-color: var(--cyan-500);
}

/* Özet & ödeme */
.summary {
  background: var(--surface-alt);
  border-radius: var(--radius);
  padding: 20px 22px;
  margin-bottom: 24px;
}

.summary dl {
  margin: 0;
  display: grid;
  gap: 10px;
}

.summary dl > div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 0.92rem;
}

.summary dt {
  color: var(--ink-muted);
}

.summary dd {
  margin: 0;
  font-weight: 600;
}

.summary__total {
  border-top: 1px solid var(--line);
  padding-top: 10px;
  font-size: 1.05rem !important;
}

.summary__total dd {
  color: var(--cyan-600);
  font-size: 1.25rem;
}

.pay__actions {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}

.pay__actions .btn {
  flex: 1;
}

.success {
  text-align: center;
  padding: 30px 10px;
}

.success__icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: rgba(92, 225, 230, 0.18);
  color: var(--cyan-600);
}

.success p {
  color: var(--ink-muted);
  max-width: 440px;
  margin: 0 auto 22px;
}

/* Çok dar ekranlarda ikonlar metni ikinci satıra itmesin */
@media (max-width: 430px) {
  .actions .btn svg {
    display: none;
  }
}

@media (max-width: 720px) {
  .panel {
    padding: 20px 16px;
  }

  .form-grid {
    grid-template-columns: 1fr;
  }

  .actions {
    gap: 10px;
  }

  .actions .btn {
    padding: 14px 12px;
    font-size: 0.9rem;
    gap: 6px;
  }

  .product-tab {
    min-width: 80px;
  }

  .stepper__label {
    display: none;
  }

  .offer {
    grid-template-columns: 1fr auto;
  }

  .offer__perks {
    grid-column: 1 / -1;
  }

  .offer__radio {
    display: none;
  }

  .panel__head {
    flex-direction: column;
  }
}
</style>
