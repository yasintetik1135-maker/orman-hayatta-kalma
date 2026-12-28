# ORMAN: Hayatta Kalma

*The Forest* benzeri, tamamen **çevrimdışı**, **yatay (`sensorLandscape`)** çalışan **Android** 3D hayatta kalma oyunu.

## İndirme ve Kurulum (v2.0.0 — Gerçekçi PBR Grafikler)
1. Direkt indir: **[OrmanHayattaKalma.apk İndir (v2.0.0)](https://github.com/yasintetik1135-maker/orman-hayatta-kalma/raw/main/OrmanHayattaKalma.apk)** (veya **Releases** sayfasından aç).
2. İndirilen APK dosyasına dokun ve gerekirse **Bilinmeyen kaynaklardan yükleme** iznini etkinleştir.
3. Yüklemeyi tamamlayıp oyunu aç; oyun otomatik olarak yatay ekranda başlayacaktır.

## v2.0 Yenilikleri & Özellikler
- **90° Kamera Eğimi Düzeltmesi:** Menüden oyuna geçerken oluşan yan yatık kamera açısı kalıcı olarak düzeltildi (`rotation.z = 0`).
- **Gerçekçi PBR Grafikler & HDRI:** Poly Haven CC0 normal/roughness dokulu **4 katmanlı arazi splatting** shader'ı, **1K orman HDRI** yansımaları ve `UnrealBloomPass` sinematik ışık parlaması.
- **Gerçek Dallı Ağaçlar & 3D Modeller:** Koni yerine iğneli dallı çam/huş ağaçları, rüzgâr salınım shader'ı, fotogrametri **balta (`hatchet`)**, **eğrelti otu (`fern_02`)** ve **kütük (`tree_stump_01`)** modelleri.
- **GLSL Gökyüzü & Su:** Hareketli bulutlu atmosferik gökyüzü ve Fresnel yansımalı dalgalı su/gölet shader'ı.
- **Uçak Enkazı:** Fırçalanmış perçinli alüminyum gövde, kabin kirişleri, parlayan acil çıkış lambası, yanan jet motoru çekirdeği ve 14 kırılabilir bavul.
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
