# Hubna website

Laman pemasaran statik untuk app Hubna. Ia hanya HTML, CSS dan JS, tanpa build step.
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
Di-host di Cloudflare (Workers & Pages), disambungkan ke repo GitHub ini.
Setiap push ke `main` dideploy secara automatik dalam kira-kira 30 saat.
Untuk undur, pilih versi lama dalam senarai Deployments dan tekan Deploy.

## Halaman undang-undang
- Dasar Privasi: https://famlytechnologies.com/privacy
- Terma Perkhidmatan: https://famlytechnologies.com/terms
- Sokongan: https://famlytechnologies.com/support
Guna URL ini untuk App Store Connect dan Google Play Console.

## Perlu dikemas kini
- Tambah butang "Cuba Hubna" ke https://app.famlytechnologies.com selepas
  app web live. Jangan tambah sebelum itu (pautan mati).
- Lencana "Akan datang di App Store / Google Play" sengaja tidak boleh
  diklik. Tukar kepada pautan stor sebenar selepas app diterbitkan.
- Harga dan had pelan mesti sama dengan `Famly/docs/SUBSCRIPTIONS.md`.
- Jika maklumat syarikat, e-mel atau wilayah pelayan berubah, kemas kini
  privacy.html dan terms.html (BM dan EN) serta tarikh berkuat kuasa.
