/**
 * Site geneli açma/kapama ayarları.
 *
 * comingSoon.enabled = true  -> Site tamamen "Çok yakında hizmetinizde" perdesiyle kapatılır,
 *                              arka plandaki hiçbir yere tıklanamaz.
 * comingSoon.enabled = false -> Site normal çalışır.
 *
 * Perde kalıcı olarak kapatıldı; site her ortamda normal çalışır.
 */

export const config = {
  comingSoon: {
    /** Perde açık mı? Kapalı: site normal çalışır. */
    enabled: false,

    /** Perde üzerindeki metinler */
    title: 'Çok Yakında Hizmetinizde',
    message:
      'sigortayeni.com üzerinde son hazırlıklarımızı yapıyoruz. Kasko, trafik, sağlık ve konut sigortasında en iyi teklifleri karşılaştırabileceğiniz yeni platformumuz çok yakında sizlerle.',
    note: 'Bu süreçte sorularınız için bize telefon veya e-posta ile ulaşabilirsiniz.',

    /** Perde üzerinde iletişim bağlantıları gösterilsin mi? */
    showContact: true
  },

  /**
   * Site girişinde açılan WhatsApp hattı duyurusu.
   * Kullanıcı kapattığında aynı sekmede (oturumda) tekrar gösterilmez.
   */
  whatsappPopup: {
    /** Popup açık mı? Kapatmak için false yapın. */
    enabled: true,

    /** Sayfa açıldıktan kaç ms sonra görünsün? */
    delayMs: 1200,

    /** WhatsApp hattından yapılabilecek işlemler */
    items: [
      'Sigorta Yenileme',
      'Yeni Teklif / Satış',
      'Hasar / Destek',
      'Talep, Öneri & Şikayet',
      'İptal & İade'
    ]
  }
}

export default config
