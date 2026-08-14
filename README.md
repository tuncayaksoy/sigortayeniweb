# sigortayeni.com — Web

Vue 3 + Vite ile geliştirilmiş sigorta karşılaştırma/acente sitesi. Yapı ve akış
[vdfsigorta.com.tr](https://www.vdfsigorta.com.tr/) referans alınarak, renk paleti ve
marka dili ise `Sigortayeni.png` logosundan (lacivert `#0a1938` + turkuaz `#5ce1e6`)
türetilerek kurgulanmıştır.

## Kurulum

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ klasörüne üretim derlemesi
npm run preview  # üretim derlemesini yerelde önizle
```

## Sayfalar

| Rota | Açıklama |
| --- | --- |
| `/` | Ana sayfa: hero + teklif sihirbazı, ürünler, 3 adım, avantajlar, iş ortakları, yorumlar, S.S.S., CTA |
| `/teklif` | Tam ekran teklif sihirbazı (`?urun=kasko` ile ön seçim) |
| `/urunler/:slug` | Ürün detayı — teminatlar, başlangıç primi, S.S.S., diğer ürünler |
| `/hakkimizda` | Kurumsal tanıtım, değerler ve zaman çizelgesi |
| `/sss` | Tüm sıkça sorulan sorular |
| `/iletisim` | İletişim kanalları + doğrulamalı iletişim formu |
| `*` | 404 sayfası |

## Teklif sihirbazı

`src/components/QuoteWizard.vue`, referans sitedeki "üç adımda teklif" akışını uygular:

1. **Bilgilerinizi girin** — ürün seçimi + TCKN, doğum yılı, plaka/il, telefon, e-posta
   alanları ve istemci tarafı doğrulama.
2. **Teklifleri karşılaştırın** — anlaşmalı şirket listesinden fiyata göre sıralı,
   seçilebilir teklif kartları ("En uygun" rozetiyle).
3. **Poliçenizi alın** — poliçe özeti, ödeme formu ve başarı ekranı.

Teklifler girilen bilgilerden deterministik olarak üretilen **demo** verilerdir; gerçek
kullanımda `buildOffers()` yerine sigorta şirketi servisleri çağrılmalıdır. Ödeme adımı
da yalnızca arayüz düzeyindedir, tahsilat yapmaz.

## Yapı

```
src/
  assets/main.css        Tasarım sistemi (CSS değişkenleri, buton/form/grid yardımcıları)
  components/
    AppHeader.vue        Yapışkan header, ürün mega menüsü, mobil menü
    AppFooter.vue        Footer: ürünler, kurumsal, yasal, iletişim
    SiteLogo.vue         Logonun vektör karşılığı (açık/koyu zemin varyantları)
    BaseIcon.vue         Tek dosyada toplanmış SVG ikon seti
    ProductCard.vue      Ürün kartı
    QuoteWizard.vue      3 adımlı teklif akışı
    FaqAccordion.vue     S.S.S. akordeonu
  data/site.js           İletişim bilgileri: telefon, WhatsApp, e-posta, adres, saatler
  data/products.js       Ürünler, iş ortakları ve S.S.S. içeriği (tek kaynak)
  router/index.js        Rotalar, başlık yönetimi, scroll davranışı
  views/                 Sayfa bileşenleri
public/
  sigortayeni-logo.png   Orijinal logo (OG görseli)
  favicon.svg            Marka renklerinden üretilmiş favicon
```

İçerik değişikliklerinin çoğu (yeni ürün, S.S.S., iş ortağı) yalnızca
`src/data/products.js` düzenlenerek yapılabilir; menü, footer, ürün kartları ve
sihirbaz aynı kaynaktan beslenir.

## İletişim bilgileri (güncellenmeli)

Telefon, WhatsApp, e-posta, adres, çalışma saatleri, sosyal medya bağlantıları ve form
placeholder'larının **tamamı** `src/data/site.js` içindedir; site genelinde başka hiçbir
yerde sabit yazılmış iletişim bilgisi yoktur. Değiştirmek için yalnızca bu dosyayı
düzenlemek yeterlidir.

> ⚠️ Şu anki telefon numarası (`444 5 833`) referans alınan vdfsigorta.com.tr sitesinden
> geldiği için **başka bir şirkete aittir**. Canlıya çıkmadan önce mutlaka
> değiştirilmelidir. Adres ve e-posta da örnek değerlerdir.

## Notlar

- Demo amaçlı bir çalışmadır; iletişim bilgileri ve prim tutarları örnektir.
- Marka isimleri (iş ortakları listesi) yalnızca örnek amaçlı kullanılmıştır.
