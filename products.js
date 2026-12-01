/**
 * VIDE INDUSTRIES — DATA PRODUK
 * ------------------------------------------------------------
 * Tambahkan atau ubah produk di array ini. Katalog akan
 * dirender ulang otomatis tanpa menyentuh index.html.
 *
 * Bentuk data:
 * {
 *   id:          string unik, tanpa spasi (dipakai di keranjang)
 *   name:        nama produk
 *   category:    kategori (filter dibuat otomatis dari data ini)
 *   price:       angka rupiah, atau null bila harga belum tersedia
 *   sizes:       array ukuran, contoh ["S", "M", "L"]
 *   images:      array path gambar, gambar pertama menjadi sampul
 *   description: deskripsi singkat
 *   stock:       jumlah stok (angka), 0 bila habis, atau null bila
 *                ketersediaan dikonfirmasi via WhatsApp
 * }
 *
 * Catatan: contoh di bawah sengaja belum memuat harga dan stok.
 * Isi angka nyata saat sudah tersedia — jangan menebak.
 */

window.VIDE_PRODUCTS = [
  {
    "id": "requiem-tee",
    "name": "Requiem Tee",
    "category": "Atasan",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "./images/requiem-tee-1.jpg",
      "./images/requiem-tee-2.jpg"
    ],
    "description": "Kaos hitam dengan print wajah monokrom dan aksara not musik di seluruh badan. Hem dibiarkan raw.",
    "stock": null
  },
  {
    "id": "elegy-long-sleeve",
    "name": "Elegy Long Sleeve",
    "category": "Atasan",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "./images/elegy-long-sleeve-1.jpg"
    ],
    "description": "Atasan lengan panjang abu dengan print ilustrasi, cipratan merah, dan kancing di bahu.",
    "stock": null
  },
  {
    "id": "rosette-flare-jeans",
    "name": "Rosette Flare Jeans",
    "category": "Bawahan",
    "price": null,
    "sizes": [
      "26",
      "28",
      "30",
      "32"
    ],
    "images": [
      "./images/rosette-flare-jeans-1.jpg"
    ],
    "description": "Flare jeans washed ungu dengan bordir bunga dan payet di satu sisi.",
    "stock": null
  },
  {
    "id": "ash-flare-jeans",
    "name": "Ash Flare Jeans",
    "category": "Bawahan",
    "price": null,
    "sizes": [
      "26",
      "28",
      "30",
      "32"
    ],
    "images": [
      "./images/ash-flare-jeans-1.jpg"
    ],
    "description": "Flare jeans abu washed dengan ilustrasi cetak di bagian paha.",
    "stock": null
  },
  {
    "id": "cross-panel-flares",
    "name": "Cross Panel Flares",
    "category": "Bawahan",
    "price": null,
    "sizes": [
      "26",
      "28",
      "30",
      "32"
    ],
    "images": [
      "./images/cross-panel-flares-1.jpg"
    ],
    "description": "Flare jeans biru washed dengan panel kontras, zipper kecil di ujung, dan bordir salib.",
    "stock": null
  },
  {
    "id": "stud-cargo-flares",
    "name": "Stud Cargo Flares",
    "category": "Bawahan",
    "price": null,
    "sizes": [
      "26",
      "28",
      "30",
      "32"
    ],
    "images": [
      "./images/stud-cargo-flares-1.jpg"
    ],
    "description": "Cargo flare hitam dengan banyak kantong zipper dan panel berpaku di bagian bawah.",
    "stock": null
  },
  {
    "id": "barbed-zip-hoodie",
    "name": "Barbed Zip Hoodie",
    "category": "Outerwear",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "images": [
      "./images/barbed-zip-hoodie-1.jpg"
    ],
    "description": "Zip hoodie hitam dengan print tengkorak, tali lace-up di sisi, dan motif kawat berduri di lengan.",
    "stock": null
  },
  {
    "id": "crimson-corset-set",
    "name": "Crimson Corset Set",
    "category": "Busana",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "images": [
      "./images/crimson-corset-set-1.jpg"
    ],
    "description": "Set korset merah bergaya kulit dengan gesper, grommet, tali lace-up, dan rok lipit hitam.",
    "stock": null
  },
  {
    "id": "starlight-gothic-dress",
    "name": "Starlight Gothic Dress",
    "category": "Busana",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "images": [
      "./images/starlight-gothic-dress-1.jpg"
    ],
    "description": "Dress hitam dengan lengan sheer, kerah putih, tali lace-up, dan aksen bintang perak.",
    "stock": null
  },
  {
    "id": "victorian-vest-set",
    "name": "Victorian Vest Set",
    "category": "Busana",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "images": [
      "./images/victorian-vest-set-1.jpg"
    ],
    "description": "Set kemeja putih, rompi, dan rok hitam dengan pita, sabuk, dan kalung rantai.",
    "stock": null
  },
  {
    "id": "serpent-fur-corset",
    "name": "Serpent Fur Corset",
    "category": "Busana",
    "price": null,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "images": [
      "./images/serpent-fur-corset-1.jpg"
    ],
    "description": "Korset motif ular dengan trim bulu, gesper hitam, dan liontin pentagram.",
    "stock": null
  },
  {
    "id": "zip-strap-boots",
    "name": "Zip Strap Boots",
    "category": "Sepatu",
    "price": null,
    "sizes": [
      "36",
      "37",
      "38",
      "39",
      "40"
    ],
    "images": [
      "./images/zip-strap-boots-1.jpg"
    ],
    "description": "Boots tinggi abu gelap dengan zipper panjang, tali gesper, dan sol platform hitam.",
    "stock": null
  }
];
