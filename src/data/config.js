/**
 * Site geneli açma/kapama ayarları.
 *
 * comingSoon.enabled = true  -> Site tamamen "Çok yakında hizmetinizde" perdesiyle kapatılır,
 *                              arka plandaki hiçbir yere tıklanamaz.
 * comingSoon.enabled = false -> Site normal çalışır.
 *
 * Kodu değiştirmeden ortam değişkeniyle de kontrol edilebilir:
 *   .env dosyasında  VITE_COMING_SOON=true  ya da  VITE_COMING_SOON=false
 * Ortam değişkeni tanımlıysa aşağıdaki varsayılanı ezer.
 */

const envFlag = import.meta.env?.VITE_COMING_SOON

/** Ortam değişkeni string gelir; sadece açıkça yazılmışsa dikkate alınır. */
function resolveFlag(defaultValue) {
  if (envFlag === undefined || envFlag === '') return defaultValue
  return String(envFlag).toLowerCase() === 'true' || envFlag === '1'
}

export const config = {
  comingSoon: {
    /** Perde açık mı? Canlıya çıkarken false yapın. */
    enabled: resolveFlag(true),

    /** Perde üzerindeki metinler */
    title: 'Çok Yakında Hizmetinizde',
    message:
      'sigortayeni.com üzerinde son hazırlıklarımızı yapıyoruz. Kasko, trafik, sağlık ve konut sigortasında en iyi teklifleri karşılaştırabileceğiniz yeni platformumuz çok yakında sizlerle.',
    note: 'Bu süreçte sorularınız için bize telefon veya e-posta ile ulaşabilirsiniz.',

    /** Perde üzerinde iletişim bağlantıları gösterilsin mi? */
    showContact: true
  }
}

export default config
