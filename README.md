# Asian Food — Website toko online

Website toko online sederhana untuk Asian Food: katalog, pencarian dan filter kategori, keranjang belanja, checkout WhatsApp, serta dashboard admin untuk mengelola produk dan foto.

## Yang sudah tersedia

- Tampilan responsif untuk HP dan komputer, warna hijau sage dan putih.
- Katalog produk, pencarian, filter kategori, varian, harga, dan stok.
- Keranjang belanja tersimpan di browser pembeli.
- Form alamat penerima dan checkout yang menyusun rincian pesanan ke WhatsApp toko.
- Dashboard admin dengan login untuk tambah/edit/hapus produk, unggah foto, stok, kategori, varian, dan pengaturan WhatsApp toko.
- Cloudflare Pages Functions + D1 + R2 untuk API, database, dan foto produk.

## Penting sebelum dipublikasikan

File ini adalah paket website siap-deploy, bukan website yang sudah online. Pemilik toko perlu membuat akun Cloudflare dan menghubungkan proyek. Domain `*.pages.dev` gratis jika nama proyek tersedia. Nama `asianfood` belum dijamin tersedia.

Website ini sengaja belum memakai payment gateway, cek ongkir otomatis, atau cetak resi otomatis agar biaya layanan tetap Rp0. Pembeli mengirim pesanan ke WhatsApp; admin mengonfirmasi stok dan ongkir, lalu mengirim instruksi pembayaran. Pastikan pembayaran diterima sebelum mengirim barang.

## Struktur

- `public/` — tampilan website.
- `functions/` — API Cloudflare Pages.
- `schema.sql` — tabel database.
- `wrangler.toml` — konfigurasi binding Cloudflare.

## Cara menyiapkan Cloudflare (perlu akun milik pemilik toko)

**Penting:** proyek ini memakai Pages Functions, D1, dan R2. Karena itu, jangan memakai unggah ZIP langsung (Direct Upload) di dashboard Pages: metode drag-and-drop tersebut tidak menjalankan folder `functions/`. Gunakan Git integration atau deploy lewat Wrangler. Untuk pemula, Git integration lebih mudah.

1. Buat akun Cloudflare di https://dash.cloudflare.com/.
2. Buat akun GitHub di https://github.com/ jika belum punya.
3. Buat repository baru di https://github.com/new. Beri nama `asian-food-store`.
4. Buka repository, pilih **Add file → Upload files**, lalu unggah seluruh isi folder `asian-food-store` dari ZIP ini (bukan folder pembungkusnya). Pastikan `public/`, `functions/`, `schema.sql`, dan file `wrangler.toml` terlihat di root repository. Tekan **Commit changes**.
5. Di Cloudflare, buka **Workers & Pages → Create application → Pages → Connect to Git** lalu pilih repository `asian-food-store`.
6. Pada pengaturan build gunakan:
   - Framework preset: **None**
   - Production branch: `main`
   - Build command: kosongkan (atau `exit 0`)
   - Build output directory: `public`
   - Root directory: `/` (default)
7. Buat database D1 bernama `asian-food-db`. Buka database tersebut, pilih **Console**, lalu jalankan seluruh isi file `schema.sql` dari repository.
8. Buat bucket R2 bernama `asian-food-images`.
9. Pada proyek Pages, buka **Settings → Functions → D1 database bindings**. Tambahkan binding `DB` dan pilih database `asian-food-db`.
10. Tambahkan R2 binding dengan variable name `IMAGES` dan pilih bucket `asian-food-images`.
11. Buka **Settings → Variables and Secrets** dan tambahkan secret untuk Production:
    - `ADMIN_PASSWORD` — kata sandi admin yang kuat dan unik.
    - `SESSION_SECRET` — string acak panjang minimal 32 karakter.
12. Simpan perubahan lalu jalankan deployment baru. Tunggu status deployment berhasil.
13. Buka alamat `https://NAMA-PROYEK.pages.dev`. Di bagian footer pilih **Admin**, login menggunakan kata sandi admin, lalu buka **Pengaturan toko** dan isi nomor WhatsApp format internasional tanpa tanda `+` (contoh format: `62812...`). Simpan.
14. Buka **Produk → Tambah produk** untuk mengunggah foto, nama, harga, stok, kategori, berat, dan varian.

Panduan resmi Cloudflare untuk Git integration dan Direct Upload: https://developers.cloudflare.com/pages/ . Cloudflare menyatakan folder `functions/` perlu diproses melalui alur Pages yang mendukung Functions; unggahan drag-and-drop dashboard tidak mengompilasi folder tersebut.

## Konfigurasi lokal / CLI (opsional)

Jika menggunakan Wrangler, ganti `database_id` di `wrangler.toml` dengan ID database D1 milikmu, lalu jalankan:

```bash
npx wrangler pages dev public
```

Untuk deploy dari CLI setelah project Pages, D1, dan R2 dibuat serta bindings disiapkan, gunakan Cloudflare Wrangler sesuai panduan Pages. Git integration di dashboard lebih mudah untuk pemula.

## Alur pesanan

1. Pembeli memilih produk dan menambahkan ke keranjang.
2. Pembeli mengisi data penerima dan alamat.
3. Tombol checkout membuka WhatsApp toko dengan ringkasan item dan subtotal.
4. Admin mengonfirmasi stok, ongkir, dan total akhir melalui WhatsApp.
5. Admin memberi instruksi pembayaran dan mengatur pengiriman secara manual.

**Ongkir belum dihitung otomatis.** Nomor resi dan status pengiriman juga dikelola manual di layanan ekspedisi.

## Catatan keamanan dan biaya

- Jangan membagikan `ADMIN_PASSWORD` atau `SESSION_SECRET`.
- Gunakan kata sandi admin yang unik, bukan kata sandi akun lain.
- Jangan memasukkan data kartu pembayaran atau data sensitif pembeli ke catatan publik.
- Paket gratis Cloudflare memiliki batas penggunaan. Penggunaan di atas kuota gratis dapat menimbulkan biaya; pantau dashboard Cloudflare.
- Penyimpanan foto memakai R2. Pastikan bucket binding `IMAGES` telah dibuat sebelum admin mengunggah foto.
- Foto produk dan pengaturan toko tersimpan di layanan Cloudflare milik pemilik akun, bukan di akun pembuat website.
