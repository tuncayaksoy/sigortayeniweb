/**
 * SigortaYeni API istemcisi.
 *
 * Tüm istekler `X-Api-Key` header'ı ile gönderilir (ApiKeyMiddleware zorunlu tutar).
 * API, iş kuralı hatalarında da HTTP 200 döndürüp gövdedeki `success` alanını
 * false yapar; bu yüzden hata kontrolü status yerine `success` üzerinden yapılır.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.sigortayeni.com'
const API_KEY = import.meta.env.VITE_API_KEY || 'zYrSCW6w6dZA3G4yRCxCy6c6Cd45WR9s'

async function post(path, body) {
  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': API_KEY
      },
      body: JSON.stringify(body)
    })
  } catch {
    return { success: false, message: 'Sunucuya ulaşılamadı. Lütfen tekrar deneyin.' }
  }

  let payload = null
  try {
    payload = await response.json()
  } catch {
    payload = null
  }

  if (!payload) {
    return {
      success: false,
      message: response.ok ? 'Beklenmeyen bir hata oluştu.' : `Sunucu hatası (${response.status}).`
    }
  }

  return payload
}

/**
 * api/v1/insurance/create-insurance-claim
 *
 * 1. adım: id null gönderilir -> telefona OTP gider, dönen data.id saklanır.
 * 2. adım: aynı endpoint'e 1. adımdaki id + otpCode gönderilir -> talep oluşur.
 *
 * @param {object} params
 * @param {string|null} params.id           1. adımda null, 2. adımda OTP kaydının id'si
 * @param {string} params.identity          T.C. kimlik numarası
 * @param {string} params.phone             05XXXXXXXXX biçiminde cep telefonu
 * @param {string} [params.licensePlateNumber] Plaka (araç ürünlerinde)
 * @param {number} [params.otpCode]         2. adımda 6 haneli doğrulama kodu
 * @param {boolean} [params.isCallMeRequest] "Beni Arayın" akışı ise true
 */
export function createInsuranceClaim({
  id = null,
  identity,
  phone,
  licensePlateNumber = '',
  otpCode = 0,
  isCallMeRequest = false
}) {
  return post('/api/v1/insurance/create-insurance-claim', {
    id,
    identity,
    phone,
    licensePlateNumber,
    otpCode,
    isCallMeRequest
  })
}

export default { createInsuranceClaim }
