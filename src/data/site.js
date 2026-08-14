/**
 * Kurumsal iletişim bilgileri — tek kaynak.
 *
 * DİKKAT: Buradaki değerler şu an örnek (placeholder) verilerdir; telefon numarası
 * referans alınan siteden geldiği için canlıya çıkmadan önce mutlaka güncellenmelidir.
 * Site genelinde iletişim bilgisi gösteren tüm bileşenler bu dosyadan beslenir.
 */
export const site = {
  name: 'sigortayeni.com',

  phone: {
    /** Ekranda görünen biçim */
    display: '0546 297 03 30',
    /** tel: bağlantısı için E.164 biçimi */
    href: 'tel:+905462970330'
  },

  whatsapp: {
    display: '+90 546 297 03 30',
    href: 'https://wa.me/905462970330'
  },

  email: {
    display: 'destek@sigortayeni.com',
    href: 'mailto:destek@sigortayeni.com'
  },

  address: {
    /** Çok satırlı gösterim için parçalı */
    lines: ['Esentepe Mah. Büyükdere Cad.', 'No: 120, Şişli / İstanbul'],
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
    phone: '0546 297 03 30',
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
