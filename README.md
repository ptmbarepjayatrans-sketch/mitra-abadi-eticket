# Mitra Abadi E-Ticket

Portal E-Ticket Mitra Abadi Transport — PT MBAREP JAYA TRANS.

## Infrastruktur
- Cloudflare Pages project: `mitra-abadi-eticket`
- Domain: `eticket.mitraabadi.biz.id`
- Repository: `ptmbarepjayatrans-sketch/mitra-abadi-eticket`
- D1 database: `mitra-abadi-eticket-db` (binding `DB`)
- Static visual assets: 11 PNG files inside the ZIP package.

## Fitur backend
- Login admin menggunakan secret environment `ADMIN_PASSWORD`.
- Session admin disimpan sebagai hash di D1, cookie HttpOnly, Secure, SameSite Strict.
- Pembuatan draft tiket dan penerbitan setelah admin memilih DP dikonfirmasi atau Lunas.
- Tautan tiket pelanggan menggunakan ID acak yang tidak mudah ditebak.
- Halaman E-Ticket pelanggan dan endpoint QR verification.
- Admin dapat mengubah status pembayaran dan mencabut penerbitan tiket.

## Setup wajib sebelum operasional
Cloudflare Pages project settings → Settings → Variables and Secrets → Production (dan Preview bila diperlukan):
- Tambahkan secret bernama `ADMIN_PASSWORD` dengan password kuat milik admin.

Tanpa secret tersebut, endpoint login sengaja menolak autentikasi. Jangan menaruh password di source code atau GitHub.

## Build
- Build command: `unzip -o mitra-abadi-eticket-studio.zip -d . && cp index.html mitra-abadi-eticket/index.html && cp _headers mitra-abadi-eticket/_headers`
- Output directory: `mitra-abadi-eticket`
- Functions directory: `functions/`

## Identitas
- Brand: Mitra Abadi Transport
- Badan usaha: PT MBAREP JAYA TRANS
- Email: info@mitraabadi.biz.id
- WhatsApp: 0882-0192-70163
- Website: https://mitraabadi.biz.id
- Pemesanan: 24 jam

Seluruh 11 aset PNG dari paket ZIP ditampilkan atau dipakai di website. Aset visual menggunakan PNG; source UI tidak memakai SVG.

Asset build: extract the uploaded ZIP into the Pages output and generate a raster-image manifest during deployment.

Visual policy: production ticket UI uses PNG, WebP, JPG, and JPEG assets only. SVG assets from the supplied ZIP are excluded during the Cloudflare Pages build. Photo crops use cover framing; logo and security marks retain contain framing.
