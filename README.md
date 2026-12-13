# IG Tracker

Alat untuk menganalisis ekspor data Instagram: akun yang **tidak follow balik**, akun yang **belum kamu follow balik**, **mutual**, dan **perubahan** antar dua ekspor (siapa yang unfollow, follower baru).

Semua proses berjalan di browser. File ZIP tidak diunggah ke server mana pun dan situs ini tidak punya backend.

Situs: https://igt.kurniawanhafiz.web.id

Gaya tampilan mengikuti portfolio: https://kurniawanhafiz.web.id

## Fitur

- Upload ZIP (klik atau seret), analisis jalan otomatis, ada log ala terminal.
- Tiga tab saat ini: tidak follow balik, belum kamu follow balik, mutual.
- **Bandingkan dua ekspor.** Hasil upload disimpan sebagai snapshot di browser. Upload ZIP lain di lain waktu, lalu muncul empat tab perubahan: unfollow kamu, follower baru, kamu unfollow, kamu follow baru. Jika ZIP yang diupload lebih lama dari yang tersimpan, ia dipakai sebagai pembanding.
- Salin username atau unduh daftar yang sedang tampil (sesuai pencarian dan urutan) lewat modal ekspor:
  - **Excel (.xlsx)**: tabel siap pakai dengan filter, header terkunci dan berwarna, lebar kolom pas, link profil yang bisa diklik, tanggal asli, dan sheet Info. Dibuat di browser dengan JSZip.
  - **CSV (.csv)**: kolom No, Username, Link, Tanggal, UTF-8 dengan BOM. Pemisah bisa dipilih. Default titik koma untuk perangkat dengan locale koma desimal (misal Indonesia) agar Excel memisahkan kolom, koma untuk locale lain.
  - Nama file bisa diubah, format terakhir diingat.
- Deteksi ekspor yang salah: format HTML, atau ZIP tanpa data followers dan following, masing-masing dengan pesan cara memperbaikinya.
- Cari username, urut tanggal follow, tombol Tandai, daftar dimuat bertahap.
- Dua bahasa (ID/EN) dan tema dark/light, pilihan tersimpan di `localStorage`.

Catatan: akun yang hilang dari followers bisa karena unfollow, akun dinonaktifkan, atau dihapus. File ekspor tidak membedakannya.

## Cara pakai

1. Di Instagram: Pusat Akun, Informasi dan izin Anda, Unduh informasi Anda.
2. Pilih **Followers dan following**, format **JSON**, lalu unduh ZIP-nya.
3. Buka situs dan upload ZIP-nya.

## Struktur

```
ig-tracker/
  index.html
  style.css
  app.js
  img/avatar-sm.webp
  img/og.png              gambar preview link (1200x630)
  tools/og.html           sumber gambar OG
  tools/build_og.js       render og.html menjadi img/og.png (butuh Playwright)
  vendor/
    jszip.min.js          JSZip 3.10.1 untuk membaca ZIP
    JSZIP-LICENSE.markdown
  LICENSE
  README.md
```

JSZip dimuat dari `vendor/`. Jika file itu hilang, halaman memakai cadangan dari cdnjs. Font (Space Grotesk dan JetBrains Mono) dimuat dari Google Fonts, dengan fallback font sistem.

## Gambar OG

Edit `tools/og.html`, lalu render ulang:

```
npm i -D playwright
node tools/build_og.js
```

URL situs untuk `og:url`, `og:image`, dan canonical ada di `index.html`. Ganti jika domain berubah.

## Menjalankan lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```
python3 -m http.server 8000
```

## Deploy ke Netlify

1. Push repo ke GitHub.
2. Di Netlify: Add new site, Import an existing project, pilih repo ini.
3. Build command dikosongkan, Publish directory diisi `.` (root).
4. Deploy.

## Privasi

Data hanya dibaca di browser dan disimpan di `localStorage` perangkat yang sama. Tombol "Hapus data tersimpan" menghapus snapshot dan tanda.

## Lisensi

MIT, hak cipta 2026 Kurniawan Hafiz. JSZip dilisensikan terpisah (MIT atau GPLv3), lihat `vendor/JSZIP-LICENSE.markdown`.
