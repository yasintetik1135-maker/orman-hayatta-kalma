# ORMAN: Hayatta Kalma

*The Forest* benzeri, tamamen **çevrimdışı**, **yatay (`sensorLandscape`)** çalışan **Android** 3D hayatta kalma oyunu.

## İndirme ve Kurulum
1. Direkt indir: **[OrmanHayattaKalma.apk İndir (3.3 MB)](https://github.com/yasintetik1135-maker/orman-hayatta-kalma/raw/main/OrmanHayattaKalma.apk)** (veya **Releases** sayfasından aç).
2. İndirilen APK dosyasına dokun ve gerekirse **Bilinmeyen kaynaklardan yükleme** iznini etkinleştir.
3. Yüklemeyi tamamlayıp oyunu aç; oyun otomatik olarak yatay ekranda başlayacaktır.

## Öne Çıkan Özellikler
- **Uçak Enkazı:** Parçalanmış gövde, koltuklar, tüten jet motoru dumanı, yolcu listesi ve 14 kırılabilir bavul.
- **Orman ve Kesim:** 335 çam/huş ağacı, V çentiği ile kesim, devrilme fiziği ve omuzda kütük taşıma (en fazla 2).
- **24 Saat Döngüsü & Hava Durumu:** Gündüz/gece, yıldızlar, yağmur/fırtına, şimşek, okyanus kıyısı ve tatlı su göleti.
- **Yeraltı Mağarası:** Modern Balta, Katana, malzeme sandıkları, biyoluminesan mantarlar ve Mağarada Uyan mekaniği.
- **İnşa & Üretim:** 9 yapı taslağı (ateş, taş ocak, barınak, ahşap kulübe, savunma duvarı, totem vb.) ve 11 üretim tarifi (mızrak, yay/ok, molotof, meşale, zırhlar vb.).
- **Yapay Zekâ & Vahşi Doğa:** Gözcü/savaşçı yamyamlar, mağara yaratığı ve geyik, tavşan, kertenkele, kuşlar.

## Kontroller (Yatay Android)
- **Sol ekran:** Hareket için yüzen sanal joystick, koşu tuşu (`KOŞ`), kütük bırakma.
- **Sağ ekran:** Kamera döndürme, `VUR`, `Blok`, `Al / Kullan`, `Zıpla`, `Çömel`, `Çakmak`.
- **Üst bar:** 4 hızlı silah slotu, Rehber, Çanta, Harita ve Duraklat.

## Kaynaktan Derleme
```bash
# 1. Web paketini derle
cd game
npm install
npm run build

# 2. Android APK'yı derle
cd ../android
./gradlew assembleDebug
```
