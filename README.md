# Event Ticket Selling System (Etkinlik Bilet Satış Sistemi)

Bu proje, modern web teknolojileri kullanılarak geliştirilmiş kapsamlı bir online bilet satış uygulamasıdır. Kullanıcıların etkinlikleri inceleyebileceği, koltuk seçimi yapabileceği ve güvenli bir şekilde ödeme (simülasyonu) yapabileceği bir akış sunar.

## 🚀 Kurulum (Installation)

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları takip edin:

```bash
# Bağımlılıkları yükleyin
npm install

# Geliştirme sunucusunu başlatın
npm run dev
```

## 🛠️ Teknoloji Yığını (Tech Stack)

- **Vue 3 (Composition API)**: Reaktif ve modüler frontend mimarisi.
- **Vite**: Hızlı build ve geliştirme aracı.
- **Pinia**: Gelişmiş state management (Sepet yönetimi için).
- **Vue Router**: Sayfalar arası navigasyon.
- **Tailwind CSS**: Modern ve responsive tasarım.
- **Axios**: API istekleri için HTTP istemcisi.

## ⭐ Öne Çıkan Özelleştirmeler ve Özellikler (Key Customizations)

Bu proje standart bir CRUD uygulamasının ötesine geçerek, kullanıcı deneyimini (UX) ve veri bütünlüğünü artıran bir dizi özel çözüm içerir:

### 1. Sepet ve Veri Kalıcılığı (Persistence & Robust Cart)

- **LocalStorage Entegrasyonu**: Sayfa yenilense bile sepetinizdeki ürünler kaybolmaz.
- **Silinen Biletleri Saklama**: Kullanıcı bir bileti sepetten sildiğinde, bu bilet kalıcı olarak kaybolmaz. "Silinen Biletler" bölümünde saklanır ve sayfa yenilense dahi **Geri Al** butonu ile tekrar sepete eklenebilir.
- **Strict Context Safety (Bağlam Güvenliği)**: Kullanıcı bir etkinlik için bilet seçip, daha sonra farklı bir etkinliğe geçerse, sistem önceki etkinliğe ait sepet verilerini (silinenler dahil) otomatik olarak temizler. Bu sayede veri karışıklığı önlenir.

### 2. Dinamik Fiyatlandırma (Dynamic Pricing)

- **Kategori Bazlı Fiyat**: Her koltuk, seçilen kategoriye (örn. VIP veya Genel) ait özel fiyatı taşır.
- **API Fallback Mekanizması**: Etkinlik detay sayfasında veya koltuk seçiminde API fiyat bilgisi dönmezse, sistem akıllı bir "yedek mekanizma" (fallback) kullanarak VIP (150 TRY) ve Genel (50 TRY) fiyatlarını otomatik olarak tanımlar. Bu sayede kullanıcı asla hatalı veya eksik fiyat görmez.
- **Anlık Senkronizasyon**: Koltuk seçim ekranında API'den fiyat bilgisi geç gelse bile, sistem mevcut seçili koltukları anında güncel fiyatla senkronize eder.

### 3. Ödeme Sayfası ve UI Deneyimi

- **3D Kredi Kartı Animasyonu**: Kart bilgilerini girerken, CVV alanına odaklanıldığında kart görseli 3D olarak arkasını çevirir.
- **Anlık Veri Doğrulama (Sanitization)**:
  - E-posta girişlerinde Türkçe karakterler (ş, ı, ğ vb.) anlık olarak İngilizce karşılıklarına dönüştürülür.
  - Ay/Yıl seçimleri dinamik olarak kontrol edilir.
- **Bilet Bazlı Para Birimi**: Sistem, her bir biletin kendi para birimini (TRY, USD vb.) destekleyecek şekilde tasarlanmıştır.

### 4. Gelişmiş Koltuk Seçimi

- **Görsel Koltuk Planı**: Dolu ve boş koltuklar renk kodlarıyla (Yeşil: Seçili, Gri: Dolu, Beyaz: Boş) ayrılmıştır.
- **Yedekli Veri**: API'den koltuk verisi gelmezse, kullanıcı deneyimini test etmek için otomatik mock (sahte) veri devreye girer.

## 📂 Proje Yapısı

- `src/views`: Ana sayfa görünümleri (Etkinlikler, Detay, Koltuk Seçimi, Ödeme).
- `src/stores`: Pinia sepet (cart) stores.
- `src/components`: UI bileşenleri.
- `src/services`: API entegrasyon katmanı.
