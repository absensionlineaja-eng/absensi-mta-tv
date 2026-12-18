# ABSENSI MTA TV — Paket awal EdgeOne Pages

## Isi paket
- `index.html`: shell PWA yang responsif dan memuat Web App Google Apps Script di dalam iframe.
- `app-config.js`: tempat mengisi URL deployment Web App Google Apps Script.
- `manifest.json`, `service-worker.js`, `icons/`: fondasi PWA.
- `source-gas/`: salinan file sumber asli dari ZIP yang dikirim. File-file ini disimpan sebagai arsip/referensi dan **tidak diunggah sebagai halaman statis terpisah**.

## PENTING — belum siap dipakai produksi
Paket ini adalah kerangka hosting awal. Sebelum deploy dan digunakan:
1. Buka `app-config.js`.
2. Ganti `ISI_URL_WEB_APP_GOOGLE_APPS_SCRIPT_DI_SINI` dengan URL deployment Web App GAS yang berakhiran `/exec`.
3. Pastikan deployment GAS dapat diakses oleh akun/pengguna yang memang diizinkan.
4. Uji login, kamera registrasi wajah, GPS, unggah foto/dokumen, dan seluruh fungsi admin di HP.

## Batasan teknis yang harus diketahui
Aplikasi GAS asli menggunakan `google.script.run`. API tersebut hanya tersedia di halaman yang disajikan oleh Google Apps Script, bukan pada halaman statis EdgeOne. Karena itu paket ini mempertahankan aplikasi GAS di dalam iframe, bukan memindahkan file HTML asli langsung ke EdgeOne. Shell PWA hanya menangani pemasangan/penyajian kerangka aplikasi; halaman GAS dan data absensi tetap memerlukan koneksi internet.

## Rute
- Karyawan: buka alamat situs tanpa parameter.
- Karyawan: buka alamat utama situs (contoh: `https://domain-anda/`).
- Admin: buka `https://domain-anda/admin`.
- Pendaftaran wajah: buka `https://domain-anda/face-register`.
- Tautan lama `?mode=admin` dan `?mode=face-register` tetap didukung.

## Pembaruan
Setelah file shell di EdgeOne diperbarui, Service Worker akan mengambil shell terbaru saat jaringan tersedia. Data dan halaman GAS tetap mengikuti deployment Google Apps Script. Perubahan backend `Kode.gs` tetap harus dipublikasikan melalui deployment GAS.

## Keamanan
Jangan memasukkan PIN admin, token, password, ID rahasia, atau kredensial Google ke `app-config.js`.
