# Famly website

Laman pemasaran statik untuk app Famly. Ia hanya HTML, CSS dan JS, tanpa build step.
Folder ini berasingan daripada projek app (`../Famly`).

## Fail
- `index.html`: kandungan. Teks BM ditulis terus dalam fail ini.
- `main.js`: teks EN (objek `EN`), butang BM/EN, menu mudah alih dan animasi.
- `styles.css`: gaya. Warna diambil daripada logo, dan mod gelap ikut tetapan peranti.
- `assets/logo.webp`: logo.

## Lihat secara lokal
Buka `index.html` terus dalam pelayar, atau jalankan:

    npx serve .

## Deploy
Website ini boleh di-host di mana-mana hos statik, contohnya Netlify, Vercel, Cloudflare Pages atau GitHub Pages. Muat naik folder ini sahaja.

## Perlu dikemas kini sebelum pelancaran
- Lencana "Akan datang di App Store / Google Play" sengaja tidak boleh diklik. Tukar kepada pautan stor sebenar selepas app diterbitkan.
- Harga dan had pelan mesti sama dengan `Famly/docs/SUBSCRIPTIONS.md`.
- App Store dan Play Store memerlukan URL Dasar Privasi dan Terma. Halaman ini belum dibuat.
