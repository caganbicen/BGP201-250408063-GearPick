# Firebase kurulumu

1. Firebase Console’da ayrı bir proje ve bir Web uygulaması oluştur. Expo, Firebase JavaScript SDK kullanır.
2. PowerShell’de `Copy-Item .env.example .env` komutunu yalnızca .env yoksa çalıştır. Web uygulaması ayarlarındaki değerleri eşleşen satırlara yaz. API_KEY, PROJECT_ID ve APP_ID başlangıç için gereklidir. Servis hesabı veya özel anahtar kullanma.
3. Authentication bölümünde Email/Password yöntemini aç. Firestore için (default) veritabanını üretim modunda oluştur. Bu projeye ayrılan veritabanında Rules bölümüne firestore.rules içeriğini aktar ve yayımla.
4. `node kontrol.cjs` ile katalog okumasını dene. Ardından `npx expo start --go --clear` çalıştır. Profilde yeni bir hesap aç.
5. Yetkili bir hesap gerekiyorsa yalnızca proje sahibi konsoldan admins koleksiyonunda o hesabın UID değeriyle bir belge oluşturur. Örnek alan olarak label metni eklenebilir. Bu belgeye sahip hesaplar ürün detaylarında fiyat, stok ve Tier değişikliklerini yayımlayabilir.

## Veri düzeni

- users/{uid}/items/{id} belgelerindeki l değeri 0 ise istek, 1 ise sahiplik listesidir. k seçili rengi tutar. Aynı belgeyi tekrar yazmak ürünü taşır. Tekrar seçmek belgeyi siler.
- products/{id} kayıtları yerel katalogdaki ürünlerin değiştirilen alanlarını tutar. Başlangıçta koleksiyon boş olabilir.
- admins/{uid} yalnızca yetki kontrolü içindir. Kullanıcı kendisini yönetici yapamaz.

.env ve .env.local Git dışında kalır. EXPO_PUBLIC_ değişkenleri uygulama paketine girer. Erişim denetimini Firestore kuralları sağlar. Başkasının veritabanına yönetici erişimi gerekmez.
