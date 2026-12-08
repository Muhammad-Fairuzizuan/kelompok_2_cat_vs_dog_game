# Panduan Build APK Android (Capacitor + GitHub Actions)

Project ini sudah disiapkan dengan **Touch support (untuk layar sentuh Android + mouse PC)**, konfigurasi **Capacitor** (`capacitor.config.json`, `package.json`), skrip orientasi **Landscape & Fullscreen** (`scripts/configure-android.mjs`), dan workflow **GitHub Actions** (`.github/workflows/build-android.yml`).

## Langkah 1: Export HTML5 dari Construct 2
1. Buka **Construct 2**.
2. Buka file `BoneBattle-PvP.capx` (atau `BoneBattle-Ronde-Uji-v4-HUD RILLLL.capx (1)\Cat vs Dog - Bone Battle.caproj`).
3. Klik **File → Export project... → HTML5 website → Next**.
4. Pilih **Export folder** ke folder `www` di dalam folder project ini (`...\project game cat vs dog\www`).
5. Pastikan di dalam folder `www\` muncul `index.html`, `c2runtime.js`, `data.js`, `images\`, dll.

## Langkah 2: Push ke Repository GitHub
Jalankan perintah berikut di terminal (dari folder project ini):

```bash
git init
git add .
git commit -m "Add PvP mode, Touch controls, and Capacitor Android workflow"
git branch -M main
git remote add origin https://github.com/<USERNAME>/<NAMA-REPO>.git
git push -u origin main
```

*(Jika sudah terhubung ke GitHub sebelumnya, cukup `git add .`, `git commit -m "..."`, dan `git push`.)*

## Langkah 3: Download APK dari GitHub Actions
1. Buka repository Anda di GitHub → klik tab **Actions**.
2. Pilih workflow **Build Android APK** yang sedang berjalan/selesai (~2–3 menit).
3. Scroll ke bagian **Artifacts**, lalu klik **CatVsDog-BoneBattle-PvP-debug-apk** untuk mengunduh file `.zip` berisi `app-debug.apk`.
4. Ekstrak dan instal `app-debug.apk` di HP Android Anda.
