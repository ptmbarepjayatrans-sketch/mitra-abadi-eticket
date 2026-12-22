# Mitra Abadi E-Ticket

Portal prototipe E-Ticket untuk **Mitra Abadi Transport** (PT MBAREP JAYA TRANS).

## Status
Frontend prototype. Fitur yang tersedia: formulir data tiket, pratinjau tiket, pilihan armada, QR berisi ringkasan data tiket, dan cetak/simpan PDF melalui dialog browser.

## Batasan penting
Belum layak menerbitkan tiket pelanggan sungguhan. Belum tersedia autentikasi admin, database server, private ticket URL, audit pembayaran, endpoint verifikasi QR, pembatasan akses, maupun pengiriman WhatsApp otomatis. Jangan memasukkan data pribadi pelanggan nyata sebelum backend aman tersedia. Status pembayaran di form ini hanya tampilan dan bukan bukti pembayaran.

## Menjalankan
Buka `index.html` melalui hosting statis atau server lokal. Asset armada diletakkan di folder `assets/` dengan nama PNG yang dipanggil oleh halaman.

## Identitas
- Brand: Mitra Abadi Transport
- Badan usaha: PT MBAREP JAYA TRANS
- Email: info@mitraabadi.biz.id
- WhatsApp: 0882-0192-70163
- Website: https://mitraabadi.biz.id

## Deploy
Dapat dipublikasikan melalui Cloudflare Pages setelah aset PNG ditambahkan dan backend produksi (auth, database, verifikasi) disiapkan.
