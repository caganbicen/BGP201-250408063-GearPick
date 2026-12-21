# GearPick

**Çağan Biçen · 250408063 · BGP 201 Mobil Programlama · 2026 Güz**

Bireysel dönem projesi · Alışveriş ve İlan

GearPick, oyuncuların bütçelerine ve kullanım alışkanlıklarına uygun mouse, klavye ve mousepad bulmasına yardımcı olur. Örneğin bir kullanıcı Claw tutuşunu ve bütçesini seçip önerilen iki mouse’un teknik özelliklerini yan yana inceleyebilir.

 · [Firebase kurulumu](FIREBASE.md) · 

## Özellikler

- **Bul** bölümünde bütçe, tutuş, el uzunluğu, klavye boyutu, yüzey, malzeme ve renk tercihleri kategoriye göre değişir.
- **Ürünler** ekranı 508 modeli marka ve model önerileriyle arar. Fiyatları TL, USD veya EUR cinsinden gösterir. Kurlar yaklaşık dönüşüm içindir. Stok ve mağaza fiyatları anlık değildir.
- **Karşılaştır** bölümünde aynı kategoriden iki ürün seçilebilir ve seçimler bağımsız değiştirilebilir.
- **Tier** ekranı 112 modeli S, A, B ve C seviyelerinde gösterir. Bir modele dokunmak detay ekranını açar.
- **Profil** üzerinden kayıt, giriş, şifre sıfırlama ve çıkış yapılır. İstek ve sahiplik listeleri kullanıcı hesabıyla eşitlenir. Galeriden seçilen profil fotoğrafı yalnızca ilgili cihazda saklanır.

## Teknolojiler ve API

React Native, Expo SDK 58 ve TypeScript kullanılır. React Navigation Native Stack ürün detaylarını, Bottom Tabs beş ana ekranı yönetir. Context ve React state ekranlar arasında seçimleri paylaşır. FlatList ürünleri gösterir. Expo Image Picker galeri iznini ve görsel seçimini, AsyncStorage cihazdaki verileri yönetir.

Firebase Authentication ve Cloud Firestore hesapları, listeleri ve ürün değişikliklerini yönetir. [ExchangeRate-API](https://www.exchangerate-api.com/) üzerinden `fetch` ile [TL bazlı kurlar](https://open.er-api.com/v6/latest/TRY) alınır. Bağlantı hatasında TL ile devam edilebilir. Kur tarihine dokunarak veya ürün listesini aşağı çekerek yenileme yapılır.

## Çalıştırma

1- Node.js 24 ve Expo Go kullan. VS Code terminalini package.json dosyasının bulunduğu klasörde aç.
2- Node.js 24 ve Expo Go kullan. Expo kurulumunu yaptıktan sonra Exe dosyasını çalıştır. Qr kodu telefonundan okut.

```powershell
cd "BGP201-250408063-GearPick-main"
npm ci
npx expo start --go
```

Aynı Wi-Fi ağındaki telefonda QR kodunu okut. Expo oturum isterse terminalde `npx expo login` çalıştır ve telefonda aynı hesabı kullan. Görseller ve bulut özellikleri internet gerektirir.

Firebase yapılandırması olmadan cihaz profili açılır. Kayıt ve eşitleme için [Firebase rehberini](FIREBASE.md) uygula. Kendi .env dosyanı depoya ekleme.

## Kontroller

```powershell
npm test
npx tsc --noEmit
node kontrol.cjs
```


## Ekran görüntüleri

Expo web önizlemesi, 412 × 900 ekran boyutu.

| Bul | Ürünler | Arama |
|---|---|---|
| ![Tercihler](docs/bul.png) | ![Ürün kartı](docs/urunler.png) | ![Öneriler](docs/arama.png) |
| Karşılaştır | Tier | Profil |
| ![Kıyas](docs/karsilastir.png) | ![Sıralama](docs/tier.png) | ![Üyelik](docs/profil.png) |

## Yapay zekâ kullanım beyanı

Proje fikrini, gereksinimleri ve tasarım tercihlerini kendim belirledim. Uygulama kodunun önemli bir bölümünün oluşturulması, Firebase entegrasyonu, arayüz düzenlemeleri, test, demo kaydı ve dokümantasyon süreçlerinde ChatGPT ve Codex'ten destek aldım. Hata ayıklama ve karşılaşılan sorunların çözümünü kendim gerçekleştirdim. Katalog bilgileri, değerlendirme puanları ve ürün görselleri dış kaynaklardan temin edilmiştir.
