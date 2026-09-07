/**
 * Kurumsal iletişim bilgileri — tek kaynak.
 *
 * Site genelinde iletişim bilgisi gösteren tüm bileşenler bu dosyadan beslenir.
 * Sosyal medya bağlantıları hâlâ örnek veridir; canlıya çıkmadan güncellenmeli.
 */
export const site = {
  name: 'sigortayeni.com',

  phone: {
    /** Ekranda görünen biçim */
    display: '0216 448 00 24',
    /** tel: bağlantısı için E.164 biçimi */
    href: 'tel:+902164480024'
  },

  /** Müşteri temsilcisinin geri dönüş yaptığı numara (talep sonrası mesajlarda gösterilir) */
  callbackPhone: {
    display: '0540 448 00 24',
    href: 'tel:+905404480024'
  },

  whatsapp: {
    display: '0540 448 00 24',
    href: 'https://wa.me/905404480024'
  },

  email: {
    display: 'destek@sigortayeni.com',
    href: 'mailto:destek@sigortayeni.com'
  },

  address: {
    /** Çok satırlı gösterim için parçalı */
    lines: ['Abdurrahmangazi Mah. Fatih Blv.', 'No: 97, Sultanbeyli / İstanbul'],
    get full() {
      return this.lines.join(' ')
    }
  },

  workingHours: [
    { label: 'Hafta içi', value: '09:00 - 19:00' },
    { label: 'Cumartesi', value: '10:00 - 16:00' }
  ],

  /** Form alanlarında kullanıcıya gösterilen biçim örnekleri */
  placeholders: {
    phone: '05XX XXX XX XX',
    email: 'ornek@eposta.com'
  },

  social: [
    { label: 'Facebook', short: 'f', href: '#' },
    { label: 'Instagram', short: 'ig', href: '#' },
    { label: 'LinkedIn', short: 'in', href: '#' },
    { label: 'YouTube', short: 'yt', href: '#' }
  ]
}

export default site
