ASIAN FOOD — PAKET WEBSITE CLOUDFLARE

Isi:
- Toko katalog produk
- Keranjang belanja
- Checkout ke WhatsApp 62811227668
- Panel admin untuk tambah, edit, dan hapus produk
- Database Cloudflare D1

PENTING:
1. Jangan bagikan kata sandi Cloudflare, Google, GitHub, atau OTP.
2. Alamat rumah tidak ditampilkan pada halaman publik.
3. Harga contoh dan produk contoh pada database perlu disesuaikan.
4. Admin perlu membuat Worker secret bernama ADMIN_PASSWORD.
5. Isi database_id di wrangler.toml dengan ID database D1 milik akun Cloudflare.

PENERAPAN:
A. Buat D1 database bernama asian-food-db di Cloudflare.
B. Salin Database ID, lalu ganti ISI_DATABASE_ID_DARI_CLOUDFLARE di wrangler.toml.
C. Hubungkan repository GitHub asianfood668-boop/asian-food-store ke Workers & Pages (deploy sebagai Worker, bukan Pages statis).
D. Build/deploy menggunakan Wrangler. Jalankan migrasi D1 ke database production:
   npx wrangler d1 migrations apply asian-food-db --remote
E. Pada Worker Settings > Variables and Secrets, tambahkan secret:
   ADMIN_PASSWORD = kata sandi admin pilihan Anda.
F. Setelah deploy, buka alamat Worker. Panel admin ada di /admin.html.

Catatan:
Konfigurasi build di dashboard perlu menggunakan perintah deploy yang menjalankan Wrangler dari repository. Jangan menaruh kata sandi admin di file atau GitHub.
