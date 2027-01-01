#!/bin/sh
# Oyunun güncel dosyalarını Android ve iOS projelerine kopyalar. Derlemeden önce çalıştır.
set -e
cd "$(dirname "$0")/.."
for hedef in mobil/android/app/src/main/assets/www mobil/ios/www; do
  rm -rf "$hedef"; mkdir -p "$hedef"
  cp -r index.html js fonts kure "$hedef/"
done
