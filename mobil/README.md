# Mobil uygulamalar

Önce `mobil/hazirla.sh` çalıştır: oyunun güncel dosyalarını iki projeye kopyalar.

## Android
`cd mobil/android && gradle :app:bundleRelease :app:assembleRelease` (JDK 17+, Android SDK 36).
İmza için `keystore.properties` ve `.jks` dosyasını bu klasöre koy. Bunları depoya **ekleme**.
Her Play güncellemesinde `versionCode` artırılmalı.

## iOS
`.github/workflows/ios.yml` xtool'un yayımlanmış sürümüyle imzasız bir IPA üretir
(GitHub'da Actions sekmesi). iPhone'a kurmak için kendi Apple kimliğinle imzalaman gerekir:
`xtool install YercekimiUstasi.ipa`.
