/**
 * VIDE INDUSTRIES — PUSAT DATA BRAND
 * ------------------------------------------------------------
 * Semua teks, kontak, dan tautan situs diatur dari file ini.
 * HTML tidak perlu disentuh saat mengganti konten.
 *
 * Tanda {kurung} adalah placeholder yang diisi otomatis oleh
 * script.js (contoh: {count}, {name}, {price}).
 *
 * Nilai yang belum tersedia dibiarkan sebagai string kosong "",
 * dan situs akan menampilkan status "belum tersedia" yang sopan.
 */

window.VIDE_CONFIG = {
  site: {
    lang: "id",
    locale: "id-ID",
    currency: "IDR",
    themeColor: "#0b0a0d",
    // Isi setelah deploy, contoh: "https://vide-industries.vercel.app"
    url: ""
  },

  brand: {
    name: "Vide Industries",
    monogram: "VI",
    tagline: "Keanggunan yang lahir dari bayangan.",
    announcement: "Pemesanan dikonfirmasi langsung melalui WhatsApp.",
    description:
      "Label fashion gothic asal Indonesia yang merangkai siluet gelap, detail presisi, dan keanggunan yang tenang."
  },

  nav: [
    { label: "Tentang", href: "#tentang" },
    { label: "Katalog", href: "#katalog" },
    { label: "Cara Pesan", href: "#cara-pesan" },
    { label: "FAQ", href: "#faq" },
    { label: "Kontak", href: "#kontak" }
  ],

  seo: {
    title: "Vide Industries — Gothic Apparel",
    description:
      "Vide Industries menghadirkan fashion gothic dengan siluet gelap, detail presisi, dan keanggunan yang tenang. Jelajahi katalog dan pesan langsung via WhatsApp.",
    keywords: [
      "Vide Industries",
      "fashion gothic",
      "gothic apparel Indonesia",
      "pakaian gothic",
      "korset gothic",
      "gaun gothic"
    ],
    ogImage: "./images/hero.jpg",
    ogImageAlt:
      "Siluet gothic Vide Industries dalam cahaya gelap dengan aksen emas redup."
  },

  contact: {
    // Nomor WhatsApp dalam format internasional tanpa tanda + atau spasi.
    whatsapp: "6285133753898",
    whatsappDisplay: "+62 851-3375-3898",
    email: "",
    instagram: {
      handle: "",
      url: ""
    },
    address: "",
    mapsUrl: "https://maps.app.goo.gl/oFd9eM43cYyvA3Mx5",
    mapsEmbedUrl: "",
    // Contoh format:
    // [{ days: "Senin — Sabtu", time: "10.00 — 20.00" }]
    hours: [{ days: "", time: "08.30 — 22.00" }]
  },

  hero: {
    eyebrow: "Gothic Apparel · Indonesia",
    titleLead: "Keanggunan yang",
    titleAccent: "lahir dari bayangan.",
    lead:
      "Siluet gothic yang tenang, gelap, dan disengaja. Diciptakan untuk dikenakan sebagai pernyataan — bukan sekadar pakaian.",
    primaryCta: { label: "Jelajahi Koleksi", href: "#katalog" },
    secondaryCta: { label: "Kenali Vide", href: "#tentang" },
    image: "./images/hero.jpg",
    imageAlt:
      "Zip hoodie hitam Vide Industries dengan print tengkorak dan tali lace-up.",
    caption: "Koleksi Vide Industries",
    scrollHint: "Gulir untuk masuk lebih dalam"
  },

  about: {
    eyebrow: "Tentang",
    title: "Dilahirkan dari bayangan. Dibentuk dengan kesadaran.",
    paragraphs: [
      "Vide Industries percaya bahwa kegelapan bukan sesuatu yang perlu disembunyikan. Kami merangkai pakaian untuk mereka yang menemukan keindahan dalam bayangan — tenang, tajam, dan tak tergesa-gesa.",
      "Setiap potongan dirancang dengan perhatian pada siluet dan detail: garis yang jatuh dengan presisi, tekstur yang mengundang sentuhan, serta aksen yang hanya berbicara ketika didekati. Kami tidak mengejar keramaian; kami merawat keintiman.",
      "Koleksi dihadirkan dalam jumlah terbatas. Setiap pesanan dibaca, dikonfirmasi, dan diproses secara personal melalui WhatsApp."
    ],
    image: "./images/about.jpg",
    imageAlt:
      "Dress hitam bergaya gothic dengan lengan sheer dan aksen bintang perak.",
    quote: "Gothic bukan kostum. Ia adalah bahasa tubuh.",
    pillars: [
      {
        numeral: "I",
        title: "Siluet yang disengaja",
        text: "Garis yang dibiarkan berbicara. Potongan yang tidak berlebihan, tetapi tidak bisa diabaikan."
      },
      {
        numeral: "II",
        title: "Detail yang meresap",
        text: "Aksen emas redup, jahitan tersembunyi, dan tekstur yang menemani cahaya paling sedikit."
      },
      {
        numeral: "III",
        title: "Ritme yang lambat",
        text: "Produksi kecil dan perhatian penuh. Kami memilih membuat lebih sedikit agar setiap karya mendapat ruang."
      }
    ]
  },

  catalog: {
    eyebrow: "Katalog",
    title: "Karya yang menolak cahaya terang.",
    description:
      "Telusuri koleksi Vide Industries. Gunakan pencarian atau saring berdasarkan kategori.",
    searchLabel: "Cari produk",
    searchPlaceholder: "Cari nama, kategori, atau detail…",
    filterLabel: "Saring berdasarkan kategori",
    allCategories: "Semua",
    results: "{count} karya",
    emptyTitle: "Tidak ada karya yang cocok.",
    emptyText: "Coba kata kunci lain atau tampilkan seluruh kategori.",
    emptyAction: "Tampilkan semua karya"
  },

  order: {
    eyebrow: "Cara Pesan",
    title: "Empat langkah menuju milik Anda.",
    description:
      "Tanpa formulir berlapis. Pemesanan berlangsung sederhana, personal, dan tercatat melalui WhatsApp.",
    steps: [
      {
        numeral: "I",
        title: "Pilih karya",
        text: "Telusuri katalog, lalu buka karya yang menarik perhatian Anda."
      },
      {
        numeral: "II",
        title: "Tentukan ukuran",
        text: "Pilih ukuran dan jumlah. Bila ragu, tanyakan panduan ukuran kepada kami."
      },
      {
        numeral: "III",
        title: "Kirim pesanan",
        text: "Pesan langsung dari halaman produk atau melalui keranjang, dengan catatan bila perlu."
      },
      {
        numeral: "IV",
        title: "Konfirmasi",
        text: "Kami akan memastikan ketersediaan, harga, pembayaran, dan pengiriman melalui WhatsApp."
      }
    ],
    note: "Belum menemukan yang tepat? Sampaikan kebutuhan Anda melalui formulir kontak.",
    ctaLabel: "Hubungi kami"
  },

  faq: {
    eyebrow: "FAQ",
    title: "Hal-hal yang sering ditanyakan.",
    description:
      "Bila jawaban di bawah belum cukup, percakapan melalui WhatsApp selalu terbuka.",
    items: [
      {
        question: "Bagaimana cara memesan?",
        answer:
          "Pilih karya di katalog, tentukan ukuran dan jumlah, lalu gunakan tombol “Pesan via WhatsApp” atau “Keranjang”. Pesan akan tersusun otomatis dan Anda hanya perlu mengirimkannya melalui WhatsApp."
      },
      {
        question: "Mengapa harga tidak selalu tercantum?",
        answer:
          "Sebagian karya dikonfirmasi satu per satu karena ketersediaan dan detailnya dapat berbeda. Jika harga belum ditampilkan, gunakan tombol “Tanya harga” — kami akan mengirimkan informasinya melalui WhatsApp."
      },
      {
        question: "Bagaimana cara menentukan ukuran?",
        answer:
          "Bila Anda ragu di antara dua ukuran, hubungi kami sebelum memesan. Tim Vide Industries dapat membantu membandingkan ukuran dan menyesuaikannya dengan preferensi potongan Anda."
      },
      {
        question: "Apakah bisa melakukan pesanan khusus?",
        answer:
          "Sampaikan ide, referensi, dan kebutuhan Anda melalui halaman kontak atau WhatsApp. Ketersediaan pesanan khusus akan dikonfirmasi terlebih dahulu sebelum proses dimulai."
      },
      {
        question: "Bagaimana pembayaran dan pengiriman dilakukan?",
        answer:
          "Detail pembayaran, biaya pengiriman, dan estimasi waktu akan dijelaskan saat konfirmasi pesanan melalui WhatsApp. Tidak ada biaya yang ditagihkan sebelum Anda menyetujuinya."
      },
      {
        question: "Apakah pesanan yang sudah dibayar dapat dikembalikan?",
        answer:
          "Setiap pesanan dibahas secara terpisah. Sampaikan kondisi Anda melalui WhatsApp agar kami dapat menjelaskan ketentuan yang berlaku untuk pesanan tersebut."
      }
    ]
  },

  contactSection: {
    eyebrow: "Kontak",
    title: "Mari berbicara.",
    description:
      "Untuk pertanyaan ukuran, ketersediaan, kerja sama, atau pesanan khusus, hubungi kami. Percakapan berlanjut melalui WhatsApp.",
    infoTitle: "Butik & kanal",
    formTitle: "Tulis pesan",
    formDescription:
      "Lengkapi kolom di bawah. Pesan akan dibuka di WhatsApp dalam keadaan sudah terisi.",
    labels: {
      address: "Alamat",
      hours: "Jam buka",
      instagram: "Instagram",
      email: "Email",
      whatsapp: "WhatsApp"
    },
    placeholders: {
      address: "Alamat butik akan segera diumumkan.",
      hours: "Jam buka akan segera diumumkan.",
      instagram: "Instagram akan segera diumumkan.",
      email: "Email akan segera diumumkan.",
      maps: "Tautan Google Maps belum tersedia."
    },
    map: {
      title: "Lokasi",
      embedTitle: "Peta lokasi Vide Industries",
      openLabel: "Buka di Google Maps",
      placeholderTitle: "Peta segera hadir",
      placeholderText:
        "Tautan lokasi belum ditambahkan. Sementara itu, hubungi kami melalui WhatsApp untuk informasi alamat."
    },
    form: {
      nameLabel: "Nama",
      namePlaceholder: "Nama Anda",
      phoneLabel: "Nomor WhatsApp",
      phonePlaceholder: "08xx xxxx xxxx",
      messageLabel: "Pesan",
      messagePlaceholder: "Tulis pertanyaan atau kebutuhan Anda…",
      submit: "Lanjutkan ke WhatsApp",
      hint: "Tidak ada data yang dikirim ke server. Pesan hanya dibuka di WhatsApp Anda."
    },
    validation: {
      name: "Mohon isi nama Anda.",
      phone: "Masukkan nomor WhatsApp yang valid.",
      message: "Mohon tulis pesan Anda."
    }
  },

  cart: {
    eyebrow: "Pesanan Anda",
    title: "Keranjang",
    emptyTitle: "Keranjang masih sunyi.",
    emptyText: "Pilih karya dari katalog untuk memulai sebuah pesanan.",
    emptyAction: "Jelajahi katalog",
    noteLabel: "Catatan pesanan",
    notePlaceholder: "Ukuran khusus, preferensi warna, atau pertanyaan…",
    noteHint: "Catatan akan disertakan pada pesan WhatsApp.",
    totalLabel: "Perkiraan total",
    totalUnknown: "Total dan ketersediaan dikonfirmasi via WhatsApp.",
    send: "Kirim Pesanan via WhatsApp",
    clear: "Kosongkan keranjang",
    clearConfirm: "Kosongkan seluruh isi keranjang?",
    removeLabel: "Hapus {name} ukuran {size}",
    quantityLabel: "Jumlah untuk {name} ukuran {size}",
    decrease: "Kurangi jumlah",
    increase: "Tambah jumlah",
    itemCount: "{count} item"
  },

  footer: {
    blurb:
      "Gothic apparel untuk mereka yang berjalan di antara cahaya dan bayangan.",
    navTitle: "Jelajahi",
    contactTitle: "Terhubung",
    instagramLabel: "Instagram",
    copyright: "© {year} Vide Industries.",
    note: "Dibuat dengan tangan di Indonesia."
  },

  ui: {
    skip: "Lewati ke konten utama",
    menuOpen: "Buka menu navigasi",
    menuClose: "Tutup menu navigasi",
    cartOpen: "Buka keranjang",
    cartOpenCount: "Buka keranjang, {count} item",
    cartCountEmpty: "Keranjang kosong",
    close: "Tutup",
    closeCart: "Tutup keranjang",
    closeModal: "Tutup detail produk",
    navLabel: "Navigasi utama",
    mobileNavLabel: "Navigasi seluler",
    footerNavLabel: "Navigasi footer",
    cartLabel: "Keranjang belanja",
    modalLabel: "Detail produk {name}",
    viewProduct: "Lihat detail {name}",
    productImageAlt: "{name} — kategori {category}",
    askPrice: "Tanya harga",
    stockLabel: "Ketersediaan",
    stockAvailable: "Tersedia",
    stockRemaining: "Tersisa {count}",
    stockOut: "Habis",
    stockAsk: "Dikonfirmasi via WhatsApp",
    oneSize: "Satu ukuran",
    sizeLabel: "Ukuran",
    sizeLegend: "Pilih ukuran",
    quantityLegend: "Jumlah",
    descriptionHeading: "Deskripsi",
    galleryLabel: "Galeri foto {name}",
    galleryPrevious: "Foto sebelumnya",
    galleryNext: "Foto berikutnya",
    galleryThumb: "Tampilkan foto {count}",
    galleryAlt: "{name} — foto {count}",
    orderVia: "Pesan via WhatsApp",
    addToCart: "Tambah ke keranjang",
    addedToast: "{name} ditambahkan ke keranjang.",
    removedToast: "{name} dihapus dari keranjang.",
    clearedToast: "Keranjang dikosongkan.",
    cartUpdated: "Jumlah diperbarui.",
    backToTop: "Kembali ke atas",
    whatsappFloat: "Hubungi Vide Industries via WhatsApp",
    scrollProgress: "Progres halaman",
    contactWhatsapp: "Chat via WhatsApp",
    openingWhatsapp: "Membuka WhatsApp…",
    availability: "Ketersediaan",
    priceLabel: "Harga",
    newWindow: "terbuka di tab baru",
    required: "wajib diisi",
    resultsLive: "{count} karya ditampilkan."
  },

  messages: {
    product:
      "Halo Vide Industries, saya tertarik dengan karya berikut:\n\n{product}\nUkuran: {size}\nJumlah: {quantity}\nHarga: {price}\n\nApakah masih tersedia? Mohon informasi harga dan cara pemesanannya.",
    contact:
      "Halo Vide Industries,\n\nNama: {name}\nWhatsApp: {phone}\n\n{message}",
    orderHeader: "Halo Vide Industries, saya ingin memesan:",
    orderItem:
      "{index}. {name}\n   Ukuran: {size} · Jumlah: {quantity}\n   Harga: {price}",
    orderNote: "Catatan: {note}",
    orderFooter:
      "Mohon konfirmasi ketersediaan, harga, dan total pembayaran. Terima kasih.",
    general: "Halo Vide Industries, saya ingin bertanya.",
    priceOnRequest: "Tanya harga"
  }
};
