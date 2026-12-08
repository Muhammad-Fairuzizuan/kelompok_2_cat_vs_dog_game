# Cat vs Dog - Bone Battle (Kelompok 4)

Proyek game 2D artileri yang dibuat menggunakan **Construct 2 (r280)**.

## Struktur Repository

- `project/` - **Source utama proyek Construct 2** dalam format *Project Folder* (direkomendasikan untuk kolaborasi Git dan edit menggunakan AI).
  - Buka file `project/Cat vs Dog - Bone Battle.caproj` di Construct 2.
- `CatVsDog.capx` - Versi *single-file* (`.capx`) terbaru yang 100% sinkron dengan isi folder `project/`.

## Fitur Versi Terbaru

- Mode **Single Player (vs AI)** dan **PvP**
- Sistem ronde & skor kemenangan (`CatWins` / `DogWins`)
- Kontrol **Mouse** dan **Keyboard**
- Fitur **Pause** (`PauseBtn`)
- Animasi karakter 15 frame & aset visual terbaru

## Cara Membuka & Menjalankan

1. Buka **Construct 2**.
2. Pilih **File -> Open**, lalu buka:
   - `project/Cat vs Dog - Bone Battle.caproj` *(disarankan saat development)*, **atau**
   - `CatVsDog.capx` *(jika ingin membuka versi single-file)*.
3. Pilih layout `L_MainMenu`, lalu tekan **F5** untuk preview di browser.

## Aturan Development agar Tidak Terjadi Percabangan Versi

- Jadikan `project/` sebagai **satu-satunya sumber edit** saat bekerja dengan Git atau AI.
- Setelah selesai mengedit di Construct 2, simpan ulang `CatVsDog.capx` via **File -> Save as single file...** agar tetap sinkron dengan `project/`.
- Folder hasil ekspor seperti `HTML5/` tidak perlu di-commit ke repository (sudah diabaikan di `.gitignore`).