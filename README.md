# Mitra Abadi E-Ticket

Portal E-Ticket Mitra Abadi Transport — PT MBAREP JAYA TRANS.

## Aset dan aplikasi
Paket lengkap aplikasi dan aset PNG berada di `mitra-abadi-eticket-studio.zip`. Build Cloudflare Pages mengekstrak paket ini ke folder `mitra-abadi-eticket/` dan menerbitkan folder tersebut sebagai situs statis.

## Identitas perusahaan
- Brand: Mitra Abadi Transport
- Badan usaha: PT MBAREP JAYA TRANS
- Email: info@mitraabadi.biz.id
- WhatsApp: 0882-0192-70163
- Website: https://mitraabadi.biz.id
- Pemesanan: 24 jam

## Status aplikasi
Versi yang ada saat ini adalah **frontend prototype** untuk membuat pratinjau tiket dan PDF. Data riwayat masih tersimpan di browser lokal. Status DP/Lunas pada formulir belum menjadi kontrol pembayaran server.

## Syarat sebelum menerbitkan tiket pelanggan sungguhan
Belum tersedia autentikasi admin server, database terpusat, tautan tiket privat, audit konfirmasi pembayaran, QR verification endpoint, atau pengiriman WhatsApp otomatis. Jangan gunakan prototipe ini sebagai bukti pembayaran atau tiket terverifikasi sampai komponen tersebut dibangun dan diuji.

## Build Cloudflare Pages
- Repository: ptmbarepjayatrans-sketch/mitra-abadi-eticket
- Production branch: main
- Build command: `unzip -o mitra-abadi-eticket-studio.zip -d .`
- Output directory: `mitra-abadi-eticket`
- Custom domain target: `eticket.mitraabadi.biz.id`

Aset visual tetap menggunakan PNG/WEBP; source tidak menggunakan SVG.
