import { site } from './site'

/**
 * Ürün kataloğu. Hem menü, hem ürün kartları, hem de teklif sihirbazı
 * bu tek kaynaktan beslenir.
 */
export const products = [
  {
    slug: 'kasko',
    icon: 'car',
    name: 'Kasko Sigortası',
    short: 'Kasko',
    tagline: 'Hızlı ve avantajlı tekliflerle aracınızı güvence altına alın.',
    description:
      'Çarpma, çarpışma, hırsızlık, yanma ve doğal afet risklerine karşı aracınızı tam kapsamlı koruyun. 20+ sigorta şirketinin kasko teklifini tek ekranda karşılaştırın.',
    covers: [
      'Çarpma, çarpışma ve devrilme',
      'Hırsızlık ve hırsızlığa teşebbüs',
      'Yanma ve patlama',
      'Sel, deprem, fırtına gibi doğal afetler',
      'Cam kırılması ve mini onarım',
      'Yol yardım ve ikame araç'
    ],
    startingPrice: '4.750',
    highlight: true
  },
  {
    slug: 'trafik',
    icon: 'road',
    name: 'Trafik Sigortası',
    short: 'Trafik',
    tagline: 'Dakikalar içinde zorunlu trafik sigortanızı yaptırın.',
    description:
      'Yasal olarak zorunlu olan trafik sigortanızı plaka ve TC kimlik numaranızla saniyeler içinde sorgulayın, en uygun primi seçip anında poliçeleştirin.',
    covers: [
      'Karşı tarafın maddi zararları',
      'Karşı tarafın bedeni zararları',
      'Tedavi ve sağlık giderleri',
      'Sakatlanma ve vefat teminatı',
      'Basamak (hasarsızlık) indirimi korunur',
      'e-Poliçe anında e-postanıza'
    ],
    startingPrice: '2.180',
    highlight: true
  },
  {
    slug: 'saglik',
    icon: 'heart',
    name: 'Özel Sağlık Sigortası',
    short: 'Sağlık',
    tagline: 'Siz ve aileniz için anlaşmalı hastanelerde ayrıcalıklı sağlık.',
    description:
      'Yatarak ve ayakta tedavi teminatlarıyla özel hastanelerde fark ödemeden tedavi olun. Tamamlayıcı sağlık sigortası seçenekleriyle bütçenize uygun planı bulun.',
    covers: [
      'Yatarak tedavi ve ameliyat',
      'Ayakta tedavi, tahlil ve görüntüleme',
      'Doğum teminatı',
      'Acil durumlarda ambulans',
      'Check-up hizmetleri',
      'Online doktor görüşmesi'
    ],
    startingPrice: '1.290',
    highlight: true
  },
  {
    slug: 'konut',
    icon: 'home',
    name: 'Konut Sigortası',
    short: 'Konut',
    tagline: 'Eviniz ve eşyalarınız her koşulda güvende kalsın.',
    description:
      'Yangın, su baskını, hırsızlık ve deprem risklerine karşı hem binanızı hem de eşyalarınızı koruyun. DASK poliçenizi de aynı ekrandan yenileyin.',
    covers: [
      'Yangın, yıldırım ve infilak',
      'Dahili su ve su baskını',
      'Hırsızlık ve kapkaç',
      'Deprem ve yanardağ püskürmesi',
      'Cam kırılması',
      'Asistans: tesisat, elektrik, çilingir'
    ],
    startingPrice: '890',
    highlight: true
  },
  {
    slug: 'dask',
    icon: 'shield',
    name: 'DASK (Zorunlu Deprem)',
    short: 'DASK',
    tagline: 'Zorunlu deprem sigortanızı online yaptırın ya da yenileyin.',
    description:
      'DASK, deprem ve deprem kaynaklı yangın, infilak, tsunami ve yer kaymasının binada doğrudan yaratacağı maddi zararları karşılar. Abonelik işlemleri için de zorunludur.',
    covers: [
      'Deprem kaynaklı bina hasarları',
      'Deprem sonrası yangın ve infilak',
      'Tsunami ve yer kayması',
      'Temeller, ana duvarlar, çatı',
      'Merdiven ve asansörler',
      'Anında e-poliçe'
    ],
    startingPrice: '410',
    highlight: false
  },
  {
    slug: 'seyahat',
    icon: 'plane',
    name: 'Seyahat Sağlık Sigortası',
    short: 'Seyahat',
    tagline: 'Vize başvurularına uygun, dünya çapında geçerli teminat.',
    description:
      'Yurt dışı seyahatlerinizde ani hastalık ve kaza durumlarında tedavi masraflarınız karşılansın. Schengen vizesi için gerekli 30.000 EUR teminat dahil.',
    covers: [
      'Ani hastalık ve kaza tedavisi',
      'Tıbbi nakil ve ülkeye dönüş',
      'Bagaj kaybı ve gecikmesi',
      'Pasaport kaybı desteği',
      'Seyahat iptali',
      '7/24 çok dilli asistans'
    ],
    startingPrice: '320',
    highlight: false
  },
  {
    slug: 'isyeri',
    icon: 'store',
    name: 'İşyeri Sigortası',
    short: 'İşyeri',
    tagline: 'Emeğinizle kurduğunuz işi beklenmedik risklere karşı koruyun.',
    description:
      'Dükkân, ofis, atölye ve depolarınızı yangından hırsızlığa, iş durmasından üçüncü şahıs mali sorumluluğa kadar geniş bir teminat setiyle güvence altına alın.',
    covers: [
      'Yangın, infilak ve duman',
      'Hırsızlık ve kasa hırsızlığı',
      'Makine kırılması',
      'Elektronik cihaz',
      'İş durması ve kâr kaybı',
      'Üçüncü şahıs mali sorumluluk'
    ],
    startingPrice: '1.640',
    highlight: false
  },
  {
    slug: 'ferdi-kaza',
    icon: 'user',
    name: 'Ferdi Kaza Sigortası',
    short: 'Ferdi Kaza',
    tagline: 'Beklenmedik kazalarda siz ve sevdikleriniz yalnız kalmayın.',
    description:
      'Kaza sonucu vefat, sürekli sakatlık ve tedavi masraflarına karşı uygun primlerle güvence sağlayın. Kredi başvurularında da tercih edilir.',
    covers: [
      'Kaza sonucu vefat',
      'Sürekli sakatlık',
      'Tedavi masrafları',
      'Gündelik tazminat',
      'Deprem ek teminatı',
      'Aile paketi seçeneği'
    ],
    startingPrice: '240',
    highlight: false
  }
]

export const featuredProducts = products.filter((p) => p.highlight)

export function findProduct(slug) {
  return products.find((p) => p.slug === slug)
}

export const partners = [
  'Anadolu Sigorta',
  'Allianz',
  'Axa Sigorta',
  'HDI Sigorta',
  'Sompo Sigorta',
  'Türkiye Sigorta',
  'Quick Sigorta',
  'Ray Sigorta',
  'Zurich',
  'Neova Sigorta',
  'Mapfre',
  'Doga Sigorta'
]

export const faqs = [
  {
    q: 'sigortayeni.com üzerinden poliçe almak güvenli mi?',
    a: 'Evet. Tüm işlemler 256-bit SSL ile şifrelenir, ödeme adımı 3D Secure ile bankanız tarafından doğrulanır. Poliçeniz doğrudan ilgili sigorta şirketi tarafından düzenlenir ve e-posta adresinize iletilir.'
  },
  {
    q: 'Teklif almak için ücret ödüyor muyum?',
    a: 'Hayır. Teklif sorgulama tamamen ücretsizdir ve hiçbir yükümlülük doğurmaz. Yalnızca beğendiğiniz teklifi satın almak istediğinizde ödeme yaparsınız.'
  },
  {
    q: 'Poliçemi ne zaman alırım?',
    a: 'Ödeme onayının hemen ardından e-poliçeniz düzenlenir ve genellikle 1 dakika içinde e-posta adresinize ulaşır. Ayrıca "Online İşlemler" sayfasından her zaman indirebilirsiniz.'
  },
  {
    q: 'Aynı anda kaç şirketten teklif alıyorum?',
    a: 'Anlaşmalı olduğumuz 20’den fazla sigorta şirketinin fiyatını tek sorguda karşılaştırıyoruz. Böylece piyasadaki en uygun primi kolayca görebilirsiniz.'
  },
  {
    q: 'Hasar durumunda ne yapmalıyım?',
    a: `${site.phone.display} numaralı çağrı merkezimizi arayarak ya da WhatsApp hattımızdan yazarak hasar dosyanızı açtırabilirsiniz. Süreç boyunca uzman ekibimiz size eşlik eder.`
  },
  {
    q: 'Poliçemi iptal edebilir miyim?',
    a: 'Cayma hakkı süresi içinde poliçenizi iptal ettirebilirsiniz. Zorunlu trafik sigortası gibi ürünlerde iptal, mevzuatta belirtilen koşullara (araç satışı, hurdaya ayırma vb.) bağlıdır.'
  }
]
