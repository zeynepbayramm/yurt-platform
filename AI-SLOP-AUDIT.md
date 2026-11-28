# Yerin. — AI slop ve arayüz güvenilirliği denetimi

**Tarih:** 4 Kasım 2026  
**Kapsam:** Ana sayfa, firma listesi/detayları, ortak bileşenler, mock veri ve proje metinleri.  
**Yöntem:** Kaynak kod üzerinden statik inceleme. Canlı tarayıcı, görsel karşılaştırma veya işlev testi yapılmadı. “AI slop” burada üretim yöntemi iddiası değil; özgünlük, kanıt, tutarlılık ve kullanıcı değeri açısından gözlenen belirtilerin kısa adı.

## Özet

Proje bazı dosyalarda prototip ve kurgusal veri olduğunu söylüyor. Asıl risk, bu verilerin gerçek platform güven işaretleriyle (doğrulanmış işletme rozeti, ruhsat/denetim iddiası, kesin kapasite ve mesafe, doğrudan iletişim) sunulması. Stok fotoğraf tekrarları, birbirine benzeyen kartlar ve genel pazarlama metinleri de arayüzü cilalı ama ürüne özgü olmayan bir şablon gibi hissettiriyor.

## Öncelik sırası

| Öncelik | Bulgu | Etki |
| --- | --- | --- |
| P0 | Kurgusal doğrulama ve hizmet iddiaları | Yanlış güven oluşturabilir. |
| P1 | Çalışmayan yurt arama/detay bağlantıları | Temel keşif akışı tamamlanmıyor. |
| P1 | Stok görseller ve jenerik metin | Marka ayırt edilemiyor. |
| P1 | Tekrarlanan görsel kalıplar ve tipografi tutarsızlığı | Jenerik şablon hissi. |
| P2 | Demo verisi ve yarım etkileşimler | Ürünün güvenilirliğini düşürüyor. |
| P2 | Erişilebilirlik ve medya performansı | Klavye/yavaş bağlantı deneyimi zayıf. |

## Bulgular

### 1. Demo verisi gerçek doğrulama gibi sunuluyor — P0

- [data/companies.ts](data/companies.ts#L1) tüm firma kayıtlarının kurgusal olduğunu söylerken işletmeleri doğrulanmış olarak işaretliyor ve resmî kurum, ruhsat, yangın/deprem raporu iddiaları içeriyor ([L104-L108](data/companies.ts#L104), [L156-L160](data/companies.ts#L156), [L208-L212](data/companies.ts#L208), [L302-L306](data/companies.ts#L302), [L391-L395](data/companies.ts#L391)). Bu içerik kartta ve firma detayında “Doğrulanmış İşletme” rozetiyle gösteriliyor ([components/CompanyCard.tsx](components/CompanyCard.tsx#L48), [app/firmalar/[slug]/CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L125)).
- “Tüm faturalar”, “gizli masrafsız”, “kesintisiz fiber”, “ortalama 8 dk.” ve “24/7 sessiz salon” ölçülebilir vaatleri kaynak gösterilmeden yazılmış ([components/StorytellingSection.tsx](components/StorytellingSection.tsx#L33), [L46-L69](components/StorytellingSection.tsx#L46)).
- Detay sayfası verileri işletmenin sunduğu resmî bilgiler gibi tanıtıyor ([CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L697)); veri dosyası ise kurgusal olduğunu söylüyor.
- İletişim bilgileri örnek telefonlar ve example.com adresleri ([data/companies.ts](data/companies.ts#L134-L138), [L186-L190], [L238-L242]).

**Öneri:** Prototipte rozetleri “Örnek profil / doğrulama demosu” yapın. Denetim, kapasite, mesafe ve fiyat iddialarını yanlarında demo olarak işaretleyin veya kaldırın. Gerçek üründe her iddia için kaynak ve güncelleme tarihi saklayın; onaylanmamış kayıtları doğrulanmış göstermeyin.

### 2. Ana keşif CTA’ları olmayan /yurtlar akışına gidiyor — P1

- Ana sayfa araması /yurtlar’a gönderiliyor ([app/page.tsx](app/page.tsx#L82-L85)); şehir ve yurt bağlantıları da /yurtlar, /yurtlar?sehir=… ve /yurtlar/ornek-yurt hedeflerini kullanıyor ([L167-L178](app/page.tsx#L167), [L228-L230](app/page.tsx#L228)).
- Firma detayındaki yurt kartları /yurtlar/[slug] yoluna gidiyor ([app/firmalar/[slug]/CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L547)); projede bu URL’leri karşılayan app/yurtlar rotası yok.
- Ana sayfadaki üç ayrı örnek kart aynı /yurtlar/ornek-yurt hedefine bağlı ([app/page.tsx](app/page.tsx#L228)).

**Öneri:** Yurt arama/listesi/detayı tamamlanana dek CTA’ları mevcut firma akışına bağlayın veya demo durumunu açıkça gösterin. Her kart kendi kaydına gitmeli.

### 3. Stok fotoğraflar marka ve lokasyon verisinin yerini alıyor — P1

- Ana sayfa, firma ve yurt görselleri Unsplash URL’lerinden geliyor ([app/page.tsx](app/page.tsx#L8-L53), [data/companies.ts](data/companies.ts#L91-L110), [data/dorms.ts](data/dorms.ts#L31-L45)).
- Aynı fotoğraflar farklı yerlerde firma kapağı, yurt görseli ve tanıtım görseli olarak tekrar kullanılıyor. Örneğin ana sayfa fotoğrafı firma kapağında da yer alıyor ([app/page.tsx](app/page.tsx#L126-L128), [data/companies.ts](data/companies.ts#L297-L299)).
- Şehir kartlarındaki fotoğrafın İstanbul, Ankara veya İzmir’i temsil ettiğini doğrulayan bilgi yok ([app/page.tsx](app/page.tsx#L5-L23)).
- Görsellerde genellikle açık width/height yok; CSS oranı olan bazı alanlar hariç ([components/CompanyCard.tsx](components/CompanyCard.tsx#L27-L35), [components/StorytellingSection.tsx](components/StorytellingSection.tsx#L284-L291), [CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L106-L110)).

**Öneri:** Şehirlerde gerçek/lisanslı yerel fotoğraflar, işletmelerde gerçek tesis fotoğrafları kullanın. İçerik yoksa “temsili görsel” ibaresini görsel yanında gösterin; aynı fotoğrafı farklı işletme kimliği gibi tekrar etmeyin.

### 4. Metinler genel kategori diliyle dolu, farkı anlatmıyor — P1

- Firma tanımlarında güvenli, modern, tam donanımlı, kaliteli, denetimli, çağdaş, konforlu gibi sıfatlar sık tekrarlanıyor ([data/companies.ts](data/companies.ts#L93), [L145-L146](data/companies.ts#L145), [L197-L198](data/companies.ts#L197), [L249-L250](data/companies.ts#L249)).
- “Aile sıcaklığı”, “ilham verici”, “kurumsal güvence”, “stratejik lokasyon”, “yüksek konfor” sloganları kaynak/ölçüm olmadan gerçek özellik izlenimi veriyor ([data/companies.ts](data/companies.ts#L91-L110), [components/StorytellingSection.tsx](components/StorytellingSection.tsx#L23-L95)).
- “Keşfet”, “doğru yer”, “yeni başlangıç” ve “yaşam alanı” tekrarları ile genel CTA’lar ekranlar arasında ayrışmıyor ([app/page.tsx](app/page.tsx#L69-L76), [L162-L167](app/page.tsx#L162), [L206-L214](app/page.tsx#L206); [CompaniesClient.tsx](app/firmalar/CompaniesClient.tsx#L110-L124)).
- Dört adımlı hikâye kampüse yakınlık, güven, konfor ve olanakları farklı başlıklarla yeniden anlatıyor; karar vermeye yarayan kanıt az ([components/StorytellingSection.tsx](components/StorytellingSection.tsx#L17-L95)).

**Öneri:** Genel sıfatları tesis başına somut mesafe, ücrete dahil hizmet, oda türü, politika ve güncelleme tarihiyle değiştirin. Her metinde “kullanıcı burada ne öğreniyor ve iddia nereden geliyor?” sorusuna cevap verin.

### 5. Kart, rozet, gölge ve gradient aynı formülde tekrarlanıyor — P1

- Şehir, yurt, firma, hizmet, filtre ve boş durum blokları yuvarlak beyaz kart, adaçayı kenarlık ve yumuşak gölgeyi yineliyor ([app/page.tsx](app/page.tsx#L182-L190), [CompanyCard.tsx](components/CompanyCard.tsx#L25-L26), [CompanyFilters.tsx](components/CompanyFilters.tsx#L75), [CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L607)).
- Fotoğraflar sık sık gradient, hover zoom ve kapsül rozetle kaplanıyor ([CompanyCard.tsx](components/CompanyCard.tsx#L41-L78), [StorytellingSection.tsx](components/StorytellingSection.tsx#L268-L321)).
- Serif italik başlık vurgusu birçok bölümde tekrar eden “premium” dekoruna dönüşüyor ([app/page.tsx](app/page.tsx#L69-L76), [CompaniesClient.tsx](app/firmalar/CompaniesClient.tsx#L113-L120), [CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L281-L290), [StorytellingSection.tsx](components/StorytellingSection.tsx#L160-L164)).

**Öneri:** Dekoru azaltıp karar bilgilerini öne alın. Liste, karşılaştırma veya harita gibi farklı bilgi düzenleri kullanın; serif vurguyu ve fotoğraf üstü rozetleri sınırlayın.

### 6. Tipografi sistemi tanımlı ama Geist uygulanmıyor — P1

- [app/layout.tsx](app/layout.tsx#L2-L12) Geist ve Geist Mono değişkenlerini tanımlıyor; [app/globals.css](app/globals.css#L34-L38) body’ye doğrudan Arial uyguluyor. Geist metin fontu olarak devreye girmiyor; Mono değişkeni de görünür biçimde kullanılmıyor.
- font-serif başlıklar tarayıcı varsayılanına dayanıyor. Bu, tanımlı marka tipografisi yerine varsayılanları karıştırıyor.

**Öneri:** Bir gövde ve gerekçeli bir vurgu fontu seçin; font değişkenlerini font-family tokenlarına bağlayın veya kullanılmayan fontları kaldırın. Başlık boyutu, satır aralığı ve ağırlık kurallarını ortaklaştırın.

### 7. Örnek veri ekranlar arasında ayrı tutuluyor — P2

- Ana sayfa öne çıkan yurtları ayrı sabit dizide, firma detayları başka veri dizisinde tutuyor ([app/page.tsx](app/page.tsx#L27-L55), [data/dorms.ts](data/dorms.ts#L31-L45)); kayıtlar zamanla farklılaşabilir.
- Kapasite, tarih, fiyat ve doğrulama metinleri elle yazılmış; kaynak veya değişim geçmişi yok ([data/companies.ts](data/companies.ts#L104-L139), [data/dorms.ts](data/dorms.ts#L19-L29)).
- Kapasite gösteriliyor ama sayının kapsamı/kaynağı açıklanmıyor ([CompanyCard.tsx](components/CompanyCard.tsx#L109-L114), [CompanyModal.tsx](components/CompanyModal.tsx#L101-L118)).

**Öneri:** Tek veri kaynağı kullanın. Demo kayıtlarına açık demo durumu, kaynak ve güncelleme tarihi ekleyin; tarih, fiyat ve mesafe biçimlerini standardize edin.

### 8. Bazı etkileşimler gerçek akış değil, yalnızca görünüm — P2

- Firma listesinde hata görünümü hasSimulatedError state’ine bağlı; false başlıyor ve görünen kodda true yapan akış yok ([CompaniesClient.tsx](app/firmalar/CompaniesClient.tsx#L23), [L144-L175]).
- Kartta profile giden birden fazla bağlantının yanında hızlı önizleme de var ([CompanyCard.tsx](components/CompanyCard.tsx#L81-L103), [L146-L178]); eylem yoğunluğu gereksiz.
- Modal Escape ile kapanıyor ama odak modal içine taşınmıyor/kilitlenmiyor, arka plan da inert değil. aria-modal tek başına klavye odağını yönetmez ([CompanyModal.tsx](components/CompanyModal.tsx#L15-L35]).
- Firma detayındaki şehir/yurt filtreleri URL’ye yazılmıyor ([CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L19-L20]); yenileme veya paylaşımda seçim korunmaz.

**Öneri:** Hata görünümünü gerçek veri akışına bağlayın ya da kaldırın. Kart başına tek ana eylem bırakın. Modal için odak tuzağı, açan elemana odak dönüşü ve arka plan izolasyonu ekleyin. Paylaşılması beklenen filtreleri URL’ye yansıtın.

### 9. Görsel polish, performans ve okunabilirlik borcunu örtüyor — P2

- Uzak görseller ham img olarak eklenmiş ve açık boyut taşımıyor; örnekler [CompanyCard.tsx](components/CompanyCard.tsx#L27-L35), [CompanyModal.tsx](components/CompanyModal.tsx#L48-L54), [CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L106-L110).
- Filtre ve detay alanlarında transition-all kullanılıyor ([CompanyFilters.tsx](components/CompanyFilters.tsx#L108), [CompanyDetailClient.tsx](app/firmalar/[slug]/CompanyDetailClient.tsx#L444)); geçiş hedefi açıkça sınırlandırılmamış.
- Önemli ayrıntıların çoğu text-xs veya 11px; küçük metin/rozet yoğunluğu taramayı zorlaştırıyor ([CompanyCard.tsx](components/CompanyCard.tsx#L109-L143), [CompanyFilters.tsx](components/CompanyFilters.tsx#L82-L83)).
- Harici Unsplash erişimi kesilirse görsel alanları boş kalabilir.

**Öneri:** Görsel boyut/oranlarını belirtin, ekran altı görsellerini lazy-load edin ve ilk ekran görselini önceliklendirin. Metin hiyerarşisini büyütün; rozetleri azaltın; transition-colors/opacity/transform gibi hedefli geçişler kullanın.

### 10. Proje çerçevesinde başlangıç şablonu izleri var — P2

- [README.md](README.md#L1) create-next-app açıklaması ve genel Next/Vercel tanıtımı içeriyor; ürünün amacını ve sınırlarını anlatmıyor.
- Alt bilgi yılı elle 2026 yazılmış ([Footer.tsx](components/Footer.tsx#L33), [app/page.tsx](app/page.tsx#L296)); yıl değişince eskir.
- Metadata ürünün gerçek kapsamını ve prototip durumunu README ile ortak bir dille tanımlamıyor ([app/layout.tsx](app/layout.tsx#L16-L20)).

**Öneri:** README’ye ürün özeti, mevcut rotalar, demo sınırları ve çalıştırma adımlarını yazın. Yılı dinamik üretin; metadata’yı gerçek kapsama göre belirleyin.

## Uygulama sırası

1. **Güven:** Demo durumunu kart/detay seviyesinde gösterin; kanıtsız doğrulama ve resmî/güvenlik iddialarını kaldırın.
2. **Çalışan akış:** /yurtlar rotalarını tamamlayın veya CTA’ları mevcut rotalara bağlayın.
3. **İçerik:** Firma başına somut ve kaynaklı özellik yazın; slogan ve genel sıfatları azaltın.
4. **Görsel kimlik:** Stok görselleri gerçek/lisanslı materyalle değiştirin; kart/rozet/gradient yoğunluğunu azaltın.
5. **Sistem:** Fontları ve veri kaynağını düzenleyin; tarih, fiyat ve ölçü biçimlerini ortaklaştırın.
6. **Son kontrol:** Mobil/masaüstü inceleme, klavyeyle modal/filtre dolaşımı, link hedefleri ve kırık görselleri kontrol edin.

## Sınırlar

Rapor kaynak kodda görünen bulgulara dayanır. Görsel lisansları, doğrulama süreçleri ve tesislerle benzerlik bağımsız araştırılmadı. Mock verinin prototip amaçlı olduğu belirtilmiş; risk, demo notunun ekran düzeyindeki güven vaatleriyle çelişmesidir. Canlı sayfa üzerinde görsel veya işlev testi yapılmadı.
