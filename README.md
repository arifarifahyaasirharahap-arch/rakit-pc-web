# Rakit PC Simulator (Web)

Simulasi rakit PC: pilih komponen, cek kompatibilitas otomatis, pilih paket **Spek Biasa** / **Spek Luar Biasa**, simpan rakitan, dan baca panduan perawatan PC. Versi web dari aplikasi Android Rakit_PC_Ku.

## Fitur
- Pilih 7 komponen (CPU, Motherboard, GPU, RAM, SSD, PSU, Casing) dengan total harga dan estimasi daya.
- Cek kompatibilitas: socket CPU, tipe RAM, ukuran motherboard vs casing, dan kapasitas PSU.
- Paket siap pakai: Spek Biasa (Rp8.900.000) dan Spek Luar Biasa (Rp20.900.000).
- Simpan, muat, dan hapus rakitan. Data disimpan di `localStorage` browser, jadi tidak perlu server.
- Salin spesifikasi ke clipboard.
- Panduan perawatan PC (5 tahap).

## Struktur
```
index.html
css/style.css
js/data.js     <- data komponen, paket, dan panduan perawatan
js/app.js      <- logika aplikasi
assets/        <- logo dan favicon
```

## Menjalankan
Buka `index.html` di browser. Tidak perlu build atau library tambahan.

## Deploy ke GitHub Pages
1. Buat repository baru di GitHub, lalu upload semua file proyek ini ke branch `main`.
2. Buka **Settings > Pages**.
3. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu 1-2 menit. Situs tersedia di `https://<username>.github.io/<nama-repo>/`.

## Mengubah data
Edit `js/data.js` untuk menambah komponen atau mengubah harga. Untuk komponen baru, isi `socketOrType` (mis. `AM5|DDR5` untuk motherboard) dan `formFactor` agar pengecekan kompatibilitas tetap berjalan.
