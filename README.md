# yerin.

Öğrencilerin şehir ve yurt seçeneklerini keşfetmesi, örnek işletme profillerini karşılaştırması için hazırlanmış bir arayüz prototipi.

## Kapsam

- Ana sayfada şehir seçimi ve öne çıkan konaklama seçenekleri
- `/yurtlar` sayfasında arama ve şehir filtresi
- `/yurtlar/[slug]` adresinde tesis detayları
- `/firmalar` sayfasında örnek firma arama, filtreleme ve sıralama
- `/firmalar/[slug]` adresinde firma ve ilişkili yurt profilleri

Firma, tesis, kapasite, fiyat, iletişim ve rozet verileri örnek amaçlıdır. Gerçek işletme doğrulaması, canlı envanter, rezervasyon veya iletişim entegrasyonu bulunmaz.

## Geliştirme

Node.js ve npm kurulumundan sonra:

```bash
npm install
npm run dev
```

Uygulama varsayılan olarak [http://localhost:3000](http://localhost:3000) adresinde açılır.

## Teknoloji

- Next.js App Router
- React ve TypeScript
- Tailwind CSS
- Yerel örnek veri kaynakları (`data/`)
