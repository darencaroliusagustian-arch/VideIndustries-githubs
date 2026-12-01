# Vide Industries

Situs statis untuk label fashion gothic **Vide Industries**. Dibuat dengan HTML, CSS, dan JavaScript murni — tanpa framework, tanpa build step.

## Menjalankan secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
cd vide-industries
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080`.

## Struktur proyek

```
vide-industries/
├── index.html        # Kerangka halaman, ikon SVG, dan meta
├── styles.css        # Seluruh desain, animasi, dan responsivitas
├── script.js         # Rendering, katalog, modal, keranjang, formulir
├── config.js         # Data brand, kontak, teks, dan pengaturan UI
├── products.js       # Data produk
├── images/           # Gambar hero, tentang, produk, dan fallback
└── README.md
```

Semua konten terlihat dirender dari `config.js` dan `products.js`. `index.html` hanya berisi kerangka dan elemen struktural.

## Mengubah data brand

Buka `config.js` dan sesuaikan:

- `brand` — nama, monogram, tagline, pengumuman.
- `seo` — judul, deskripsi, keyword, dan gambar Open Graph.
- `contact` — WhatsApp, Instagram, email, alamat, jam buka, serta tautan/embed Google Maps.
- `hero`, `about`, `catalog`, `order`, `faq`, `contactSection`, `cart`, `footer` — seluruh teks halaman.
- `messages` — template pesan WhatsApp.

Data yang belum tersedia dibiarkan sebagai string kosong (`""`) atau array kosong (`[]`). Situs akan menampilkan placeholder yang sopan, bukan data karangan.

Setelah deploy, isi `site.url` dengan alamat situs agar canonical dan Open Graph memakai URL absolut. Contoh:

```js
site: {
  url: "https://vide-industries.vercel.app"
}
```

## Menambah atau mengubah produk

Tiga produk di `products.js` adalah contoh. Ganti dengan koleksi sebenarnya sebelum situs dipublikasikan.

Tambahkan objek baru ke array di `products.js`:

```js
{
  id: "nama-produk-baru",          // unik, tanpa spasi
  name: "Nama Produk",
  category: "Kategori",
  price: 450000,                   // angka rupiah, atau null jika belum ada
  sizes: ["S", "M", "L"],
  images: [
    "./images/nama-produk-1.jpg",
    "./images/nama-produk-2.jpg"
  ],
  description: "Deskripsi singkat produk.",
  stock: 8                         // angka, 0 jika habis, atau null jika via WhatsApp
}
```

Catatan:

- Gambar pertama dipakai sebagai sampul katalog.
- `price: null` akan menampilkan **“Tanya harga”**.
- `stock: null` akan menampilkan **“Dikonfirmasi via WhatsApp”**.
- `stock: 0` menandai produk habis dan menonaktifkan tombol pesan.
- Kategori dan filter dibuat otomatis dari data produk.
- Jangan menebak harga, stok, atau data pelanggan. Isi hanya angka yang benar-benar tersedia.

## Mengganti gambar

Gambar yang disertakan adalah artwork abstrak sementara, bukan foto produk. Ganti dengan foto asli sebelum publikasi.

Letakkan gambar di folder `images/`, lalu perbarui path di `config.js` atau `products.js`. Path relatif diawali `./images/`.

Rekomendasi:

- Produk: rasio 3:4, misalnya 900 × 1200 px.
- Hero dan tentang: rasio 4:5.
- Format JPG/WebP, ukuran wajar agar halaman tetap ringan.
- Nama file tanpa spasi.

Jika gambar gagal dimuat, situs otomatis memakai `images/placeholder.jpg`.

## Keranjang dan pemesanan

- Keranjang disimpan di `localStorage` dan tetap ada saat halaman dimuat ulang.
- Jumlah dan catatan dapat diubah dari panel keranjang. Ukuran dipilih saat produk ditambahkan.
- Tombol pemesanan membuka WhatsApp dengan pesan yang sudah terisi.
- Formulir kontak juga membuka WhatsApp; tidak ada data yang dikirim ke server.
- Nomor WhatsApp diatur di `config.contact.whatsapp` (format internasional tanpa `+`, contoh `6285133753898`).

## Deploy ke Vercel

Karena situs statis, tidak ada build command yang diperlukan.

### Lewat dashboard

1. Unggah folder proyek ke GitHub, atau impor repositori yang sudah ada di Vercel.
2. Pilih **Add New → Project**.
3. Framework preset: **Other**.
4. Build command: kosongkan.
5. Output directory: `.` (root proyek).
6. Deploy.

### Lewat CLI

```bash
npm i -g vercel
cd vide-industries
vercel
```

Ikuti instruksi, lalu jalankan `vercel --prod` untuk produksi.

Setelah mendapat domain, perbarui `site.url` di `config.js` agar metadata SEO memakai URL final.
