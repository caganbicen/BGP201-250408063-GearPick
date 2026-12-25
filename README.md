# GearPick

**Çağan Biçen · 250408063 · BGP 201 Mobil Programlama · 2026 Güz**

Bireysel dönem projesi · Alışveriş ve İlan

GearPick, oyuncuların bütçelerine ve kullanım alışkanlıklarına uygun mouse, klavye ve mousepad bulmasına yardımcı olur. Örneğin bir kullanıcı Claw tutuşunu ve bütçesini seçip önerilen iki mouse’un teknik özelliklerini yan yana inceleyebilir.

## Demo videosu

**[GearPick demosunu izle veya indir (MP4, 2 dk 56 sn)](docs/demo.mp4)**

Videoda hesap girişi, kişiselleştirilmiş ekipman önerileri, ürün arama, fiyat karşılaştırması ve kişisel listeler telefonda gösteriliyor.

[Firebase kurulum rehberi](FIREBASE.md)

## Özellikler

- **Bul** bölümünde bütçe, tutuş, el uzunluğu, klavye boyutu, yüzey, malzeme ve renk tercihleri kategoriye göre değişir.
- **Ürünler** ekranı 508 modeli marka ve model önerileriyle arar. Fiyatları TL, USD veya EUR cinsinden gösterir. Kurlar yaklaşık dönüşüm içindir. Stok ve mağaza fiyatları anlık değildir.
- **Karşılaştır** bölümünde aynı kategoriden iki ürün seçilebilir ve seçimler bağımsız değiştirilebilir.
- **Tier** ekranı 112 modeli S, A, B ve C seviyelerinde gösterir. Bir modele dokunmak detay ekranını açar.
- **Profil** üzerinden kayıt, giriş, şifre sıfırlama ve çıkış yapılır. İstek ve sahiplik listeleri kullanıcı hesabıyla eşitlenir. Profil fotoğrafı için kamerayla fotoğraf çekilebilir veya galeriden görsel seçilebilir. Uygulama seçilen kaynak için izin ister. İzin tekrar istenemiyorsa Ayarlar seçeneğini gösterir. Fotoğraf yalnızca cihazda, ilgili hesap için saklanır.

## Teknolojiler ve API

React Native, Expo SDK 58 ve TypeScript kullanılır. React Navigation Native Stack ürün detaylarını, Bottom Tabs beş ana ekranı yönetir. Context ve React state ekranlar arasında seçimleri paylaşır. FlatList ürünleri gösterir. Expo Image Picker kamera ve galeri izinlerini ve fotoğraf seçimini, AsyncStorage cihazdaki verileri yönetir.

Firebase Authentication ve Cloud Firestore hesapları, listeleri ve ürün değişikliklerini yönetir. [ExchangeRate-API](https://www.exchangerate-api.com/) üzerinden `fetch` ile [TL bazlı kurlar](https://open.er-api.com/v6/latest/TRY) alınır. Bağlantı hatasında TL ile devam edilebilir. Kur tarihine dokunarak veya ürün listesini aşağı çekerek yenileme yapılır.

## Kurulum ve çalıştırma

Bilgisayara Node.js 24, telefona Expo Go kur. Projeyi indirdiysen ZIP dosyasını çıkar. VS Code ile `package.json`, `App.tsx` ve `src` klasörünün birlikte bulunduğu dizini aç. Terminali bu dizinde başlat.

### Firebase

Uygulama önce yerel Firebase ayarlarını kullanır. Gerekli alanlar eksikse GearPick yapılandırmasını Firebase Hosting üzerinden alır. Hosting yayına alındığında projeyi indiren kişi için ek ayar gerekmez. Kişisel listeler için Profil ekranından kendi hesabını oluştur. Hosting erişilemezse katalog ve cihaz listeleri kullanılabilir. Cihaz listeleri hesaba otomatik aktarılmaz.

[Hosting kurulumu ve bağlantı testi](FIREBASE.md)

### Expo Go

```powershell
npm ci
npx expo start --go
```

Telefon ve bilgisayarı aynı Wi-Fi ağına bağla. Terminaldeki QR kodunu telefonla okut. Expo oturum isterse terminalde `npx expo login` çalıştır ve telefonda aynı hesabı kullan. Görseller, kurlar ve bulut özellikleri internet gerektirir.

Windows’ta alternatif olarak proje klasöründeki `GearPick.exe` dosyasını çalıştırabilirsin. Başlatıcı Expo sunucusunu açar. QR kodunu okuttuktan sonra terminal penceresini açık tut.

## Kontroller

Öneri testlerini ve TypeScript denetimini çalıştırmak için aşağıdaki komutları kullan.

```powershell
npm test
npx tsc --noEmit
```

Firebase kurulumu tamamlandıysa `node kontrol.cjs` ile Firestore katalog okumasını dene. Hesap ve liste işlemlerini sınamak için giriş yap, bir ürünü Almak İstediklerim listesine ekle, Elimdekiler listesine taşı ve kaldır.

## Ekran görüntüleri

Expo web önizlemesi, 412 × 900 ekran boyutu.

| Bul | Ürünler | Arama |
|---|---|---|
| ![Tercihler](docs/bul.png) | ![Ürün kartı](docs/urunler.png) | ![Öneriler](docs/arama.png) |
| Karşılaştır | Tier | Profil |
| ![Kıyas](docs/karsilastir.png) | ![Sıralama](docs/tier.png) | ![Üyelik](docs/profil.png) |

## Yapay zekâ kullanım beyanı

Proje fikrini, gereksinimleri ve tasarım tercihlerini kendim belirledim. Uygulama kodunun önemli bir bölümünün oluşturulması, Firebase entegrasyonu, arayüz düzenlemeleri, test, demo kaydı ve dokümantasyon süreçlerinde ChatGPT ve Codex'ten destek aldım. Hata ayıklama ve karşılaşılan sorunların çözümünü kendim gerçekleştirdim. Katalog bilgileri, değerlendirme puanları ve ürün görselleri dış kaynaklardan temin edilmiştir.


