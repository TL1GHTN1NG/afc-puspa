export const WA_NUMBER = "6281321875395";
export const waLink = (text) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

export const WA_DEFAULT = waLink(
  "Halo Bu Puspa, saya ingin konsultasi produk AFC."
);

export const CLIENT_NAME = "Puspa Fiskiawati";
export const BRAND_TITLE = "AFC Official Partner";

export const navLinks = [
  { label: "Beranda", href: "#beranda", testid: "nav-link-beranda" },
  { label: "Produk", href: "#produk", testid: "nav-link-produk" },
  { label: "Keaslian", href: "#keaslian", testid: "nav-link-keaslian" },
  { label: "Cara Order", href: "#cara-order", testid: "nav-link-cara-order" },
  { label: "Tentang Saya", href: "#tentang-saya", testid: "nav-link-tentang-saya" },
  { label: "FAQ", href: "#faq", testid: "nav-link-faq" },
];

export const trustChips = [
  "BPOM ML Terverifikasi",
  "Halal BPJPH",
  "GMP Jepang",
  "Sejak 1969",
  "Bursa Efek Tokyo · 2927",
  "100% Made in Japan",
];

export const products = [
  {
    id: "sop-subarashi",
    testid: "product-card-sop-subarashi",
    name: "SOP Subarashi Gold",
    tier: "Lini Tertinggi",
    spec: "28 Sachet · Formula 6 Peptida",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras nec sapien tempus, luctus magna vitae, viverra.",
    price: "Rp2.000.000",
    unit: "Harga resmi / box",
    bpom: "BPOM RI ML 243135000300302",
    image:
      "/sop-subarashi.webp",
  },
  {
    id: "utsukushhii",
    testid: "product-card-utsukushhii",
    name: "Utsukushhii Gold",
    tier: "Best Seller",
    spec: "28 Sachet · Minuman Serbuk Rasa Anggur",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras nec sapien tempus, luctus magna vitae, viverra.",
    price: "Rp1.850.000",
    unit: "Harga resmi / box",
    bpom: "BPOM RI ML 273182000100302",
    image:
      "/utsukushhii.webp",
  },
  {
    id: "hikari",
    testid: "product-card-hikari",
    name: "Hikari",
    tier: "Vegan Friendly",
    spec: "30 Sachet · Vegan",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras nec sapien tempus, luctus magna vitae, viverra.",
    price: "Rp1.800.000",
    unit: "Harga resmi / box",
    bpom: "BPOM RI ML 867031012482",
    image:
      "/hikari.webp",
  },
  {
    id: "sensei-suru",
    testid: "product-card-sensei-suru",
    name: "Sensei Suru",
    tier: "Perawatan Luar",
    spec: "Serum Oles · 50 ml",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras nec sapien tempus, luctus magna vitae, viverra.",
    price: "Rp3.500.000",
    unit: "Harga resmi / botol",
    bpom: "BPOM RI NA22252000005",
    image:
      "/sensei-suru.webp",
  },
];

export const whyItems = [
  {
    icon: "ShieldCheck",
    title: "Produk 100% Asli",
    text: "Barang resmi dari jalur distributor — segel utuh, tidak pernah repacked, disertai nota pembelian.",
  },
  {
    icon: "BadgeCheck",
    title: "Harga Resmi Nasional",
    text: "Pricelist resmi yang sama di seluruh Indonesia. Member resmi dilarang menjual di bawah harga resmi.",
  },
  {
    icon: "HeartHandshake",
    title: "Konsultasi Personal",
    text: "Ceritakan kebutuhan Anda — saya bantu memilihkan produk dan cara konsumsi yang sesuai.",
  },
  {
    icon: "PackageCheck",
    title: "Pengiriman Aman",
    text: "Packing berlapis pelindung, nomor resi dikirim di hari yang sama, ke seluruh Indonesia.",
  },
  {
    icon: "MessagesSquare",
    title: "Pendampingan After Sales",
    text: "Saya dampingi perjalanan konsumsi Anda — bukan sekadar jualan, tapi relasi jangka panjang.",
  },
];

export const authSteps = [
  {
    title: "Pastikan Segel Utuh",
    text: "Periksa segel kemasan dan nota pembelian — nota juga menjadi syarat klaim tukar barang.",
  },
  {
    title: "Cocokkan Nomor Izin Edar",
    text: "Cek nomor BPOM yang tercetak di kemasan melalui situs resmi cekbpom.pom.go.id — hasilnya tidak bisa diatur penjual mana pun.",
  },
  {
    title: "Beli dari Jalur Resmi",
    text: "Distributor & reseller resmi menjual sesuai pricelist nasional dan tidak berjualan di marketplace.",
  },
];

export const orderSteps = [
  {
    title: "Konsultasi & Pilih Produk",
    text: "Klik tombol WhatsApp, sebutkan produk dan jumlah yang Anda inginkan. Saya bantu pilihkan sesuai kebutuhan.",
  },
  {
    title: "Konfirmasi Pesanan",
    text: "Saya konfirmasi ketersediaan, total pembayaran, dan alamat pengiriman Anda.",
  },
  {
    title: "Pembayaran & Proses",
    text: "Setelah pembayaran diterima, paket segera diproses — pesanan sebelum jam kirim harian dikirim di hari yang sama.",
  },
  {
    title: "Terima Resi & Dampingan",
    text: "Nomor resi dikirimkan agar paket bisa dilacak, dan saya tetap mendampingi cara konsumsi Anda.",
  },
];

export const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum nec mauris quis est efficitur.",
    name: "Ibu Lorem",
    meta: "Jakarta · Pembeli",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum nec mauris quis est efficitur.",
    name: "Bpk. Ipsum",
    meta: "Surabaya · Pembeli",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum nec mauris quis est efficitur.",
    name: "Ibu Dolor",
    meta: "Bandung · Pembeli",
  },
];

export const faqs = [
  {
    q: "Bagaimana cara memesan?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed iaculis vel nunc dignissim semper. Nunc rutrum fermentum nisl ac varius. Etiam pharetra, nunc sed suscipit mollis, dui nisl ullamcorper libero, et scelerisque nisl libero vel urna.",
  },
  {
    q: "Berapa lama pengirimannya?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed iaculis vel nunc dignissim semper. Nunc rutrum fermentum nisl ac varius. Etiam pharetra, nunc sed suscipit mollis, dui nisl ullamcorper libero, et scelerisque nisl libero vel urna.",
  },
  {
    q: "Bagaimana cara mengecek keaslian produk?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed iaculis vel nunc dignissim semper. Nunc rutrum fermentum nisl ac varius. Etiam pharetra, nunc sed suscipit mollis, dui nisl ullamcorper libero, et scelerisque nisl libero vel urna.",
  },
  {
    q: "Bagaimana cara konsumsinya?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed iaculis vel nunc dignissim semper. Nunc rutrum fermentum nisl ac varius. Etiam pharetra, nunc sed suscipit mollis, dui nisl ullamcorper libero, et scelerisque nisl libero vel urna.",
  },
  {
    q: "Apakah produk ini obat?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed iaculis vel nunc dignissim semper. Nunc rutrum fermentum nisl ac varius. Etiam pharetra, nunc sed suscipit mollis, dui nisl ullamcorper libero, et scelerisque nisl libero vel urna.",
  },
];

export const HERO_PORTRAIT =
  "/bu_puspa.jpg";

export const ABOUT_PORTRAIT =
  "/bu_puspa.jpg";

export const marqueeItems = [
  "AFC Japan · Sejak 1969 Shizuoka",
  "BPOM Certified Resmi",
  "Halal BPJPH",
  "8 Paten Fungsi Jepang",
  "Harga Resmi Nasional",
  "Konsultasi Gratis dengan Puspa",
  "Pengiriman ke Seluruh Indonesia",
  "100% Made in Japan",
];
