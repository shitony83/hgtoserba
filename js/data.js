/* =====================================================
   HGTOSERBA — DATA PRODUK
   CATATAN: Ini data CONTOH (placeholder) untuk demo tampilan.
   Setelah Toshi kirim file ekspor Shopee, file ini diganti
   dengan data asli via script konversi.
   Format tiap produk:
   {
     id: "uniq-id",
     name: "Nama Produk",
     category: "hampers",            // lihat CATEGORIES di bawah
     price: 185000,                  // harga jual (Rp)
     was: 250000,                    // harga coret (opsional, null)
     rating: 4.9,                    // rating shopee (opsional)
     reviews: 120,                   // jumlah ulasan (opsional)
     img: "",                        // URL foto produk (kosong = placeholder)
     badge: "Best Seller",           // opsional
     desc: "Deskripsi singkat produk."
   }
===================================================== */

const CATEGORIES = {
  hampers:     { name: "Hampers",     emoji: "🎁", desc: "Hampers premium untuk momen spesial" },
  action:      { name: "Action Figure", emoji: "🦸", desc: "Figur koleksi & karakter favorit" },
  blindbox:    { name: "Blind Box",   emoji: "🎀", desc: "Kejutan seru yang menggemaskan" },
  luckycat:    { name: "Lucky Cat",   emoji: "🐱", desc: "Maneki neko & ornamen keberuntungan" },
  kaligrafi:   { name: "Kaligrafi",   emoji: "🕌", desc: "Seni kaligrafi bermakna" },
  ornamen:     { name: "Ornamen",     emoji: "✨", desc: "Pajangan fengshui & dekorasi" },
};

/* 10 produk contoh — akan diganti data asli */
const PRODUCTS = [
  {
    id: "contoh-1",
    name: "Hampers Premium Spesial — Isi Snack & Minuman Pilihan",
    category: "hampers",
    price: 285000, was: 350000,
    rating: 4.9, reviews: 86,
    badge: "Best Seller",
    img: "",
    desc: "Paket hampers premium berisi snack pilihan, minuman, dan aksesori kecil — dikemas cantik dengan pita emas, siap dijadikan hadiah untuk keluarga, rekan bisnis, atau orang tersayang.",
  },
  {
    id: "contoh-2",
    name: "Hampers Korporat — Bingkisan Kantor & Client",
    category: "hampers",
    price: 185000, was: null,
    rating: 4.8, reviews: 42,
    badge: "Korporat",
    img: "",
    desc: "Bingkisan korporat hemat & berkesan untuk client dan karyawan. Bisa custom isi sesuai budget dan jumlah pesanan.",
  },
  {
    id: "contoh-3",
    name: "Action Figure Dragon Ball — Goku Super Saiyan",
    category: "action",
    price: 245000, was: 299000,
    rating: 5.0, reviews: 31,
    img: "",
    desc: "Figur action Dragon Ball dengan detail tinggi, pose ikonik Goku. Material awet, cocok untuk koleksi dan pajangan.",
  },
  {
    id: "contoh-4",
    name: "Action Figure Comic Hero — Koleksi Seri Terbaru",
    category: "action",
    price: 320000, was: null,
    rating: 4.9, reviews: 18,
    img: "",
    desc: "Figur pahlawan komik edisi koleksi. Kemasan premium dan cocok untuk hadiah para penggemar.",
  },
  {
    id: "contoh-5",
    name: "Blind Box Baby Three — Seri Journey to the West",
    category: "blindbox",
    price: 155000, was: 175000,
    rating: 4.9, reviews: 120,
    badge: "Trending",
    img: "",
    desc: "Blind box seri Journey to the West (Sun Wukong & kawan-kawan). Kejutan karakter acak, gemas dan seru untuk dikoleksi.",
  },
  {
    id: "contoh-6",
    name: "Blind Box Mystery — Mini Figure Cute Series",
    category: "blindbox",
    price: 98000, was: null,
    rating: 4.8, reviews: 64,
    img: "",
    desc: "Blind box mini figure imut dengan karakter misteri. Cocok untuk hadiah kecil yang seru.",
  },
  {
    id: "contoh-7",
    name: "Lucky Cat / Maneki Neko — Gold Fortune 20cm",
    category: "luckycat",
    price: 175000, was: 210000,
    rating: 4.9, reviews: 95,
    badge: "Best Seller",
    img: "",
    desc: "Kucing keberuntungan khas Jepang, warna emas melambangkan rezeki. Cocok untuk toko, kantor, dan rumah.",
  },
  {
    id: "contoh-8",
    name: "Lucky Cat Set — Emas & Hitam (Keberuntungan & Perlindungan)",
    category: "luckycat",
    price: 260000, was: null,
    rating: 4.9, reviews: 27,
    img: "",
    desc: "Set lengkap lucky cat emas dan hitam — rezeki dan perlindungan dalam satu paket. Pajangan penuh makna.",
  },
  {
    id: "contoh-9",
    name: "Kaligrafi Premium — Ayat Pilihan, Bingkai Kayu",
    category: "kaligrafi",
    price: 350000, was: 425000,
    rating: 5.0, reviews: 23,
    img: "",
    desc: "Kaligrafi ayat pilihan dalam bingkai kayu elegan. Hadiah bermakna untuk rumah, kantor, atau acara religi.",
  },
  {
    id: "contoh-10",
    name: "Labu Fengshui / Ornamen Keberuntungan",
    category: "ornamen",
    price: 89000, was: 110000,
    rating: 4.8, reviews: 51,
    img: "",
    desc: "Ornamen labu fengshui — simbol kesehatan dan keberuntungan. Pajangan kecil yang elegan untuk meja atau rak.",
  },
];
