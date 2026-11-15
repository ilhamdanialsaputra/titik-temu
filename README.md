# Sidang Penentu

## Setup Firebase (dari HP)
1. console.firebase.google.com, buat project, tambah Web app, salin nilai config ke `js/config.js`.
2. Build > Realtime Database > Create. Tempel isi `database.rules.json` di tab Rules, ganti `ilhamdanialsaputraa@gmail.com` dengan email GM.
3. Build > Authentication > Sign-in method: aktifkan Anonymous dan Google. Authorized domains: tambah domain deploy.
4. Isi `gmEmails` di `js/config.js` dengan email yang sama.

## Deploy
Upload semua file ke repo GitHub dari browser, aktifkan Pages (branch main, root). Netlify/Cloudflare Pages: drag folder.
Rute: `#/play`, `#/board`, `#/gm`, `#/gm/audit`. Tambah `?dev=1` untuk melihat badge merah "Belum diverifikasi".

## Ganti konten
Edit `data/data.js` saja. Tiap entri punya `sumber` dan `status`. Isi "BELUM ADA" dan "belum" jika tidak ada halaman rujukan.

## Palet
Terang: putih, teks #1d1d1b, merah kardinal #8c1515 sebagai satu-satunya aksen (rujukan Stanford/edX). Gelap: latar #17171a dengan merah dilunakkan #e5655f agar kontras tetap di atas 4,5:1, bukan inversi. Badge hijau, kuning, merah memakai pasangan teks gelap di latar pucat (terang) dan sebaliknya (gelap).

## Aset
| File | Ukuran |
|---|---|
| assets/tokoh/sukarno.webp, hatta.webp, oto-iskandardinata.webp | 800x1000, maks 150 KB |
| assets/latar/ronde-1.webp, ronde-2.webp | 1920x1080, maks 300 KB |
| assets/slide/01.webp dst | 1920x1080 |

Tanpa file, potret jatuh ke inisial.

## Belum dikerjakan
Gambar latar ronde dan slide belum dipakai di kode, preload, parallax, mode cadangan lokal, FLIP untuk opsi menjadi hasil.
