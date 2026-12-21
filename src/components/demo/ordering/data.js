// Sample store used by the Ordering demo. Nothing here is real.

export const rupiah = (n) => `Rp ${n.toLocaleString('id-ID')}`;

export const store = {
  name: 'Kopi Senja',
  tagline: { id: 'Kopi & makanan ringan', en: 'Coffee & light bites' },
  address: 'Jl. Melati No. 12, Jakarta',
  hours: '08.00 – 22.00',
  rating: 4.8,
  tables: 12,
};

export const categories = [
  { id: 'coffee', label: { id: 'Kopi', en: 'Coffee' } },
  { id: 'noncoffee', label: { id: 'Non kopi', en: 'Non coffee' } },
  { id: 'food', label: { id: 'Makanan', en: 'Food' } },
  { id: 'snack', label: { id: 'Camilan', en: 'Snacks' } },
];

// `tone` colours the placeholder photo tile
export const initialMenu = [
  { id: 'm1', cat: 'coffee', emoji: '☕', tone: '#F5E6D3', price: 28000, best: true, available: true, name: { id: 'Kopi Susu Senja', en: 'Senja Iced Latte' }, desc: { id: 'Espresso, susu segar, gula aren', en: 'Espresso, fresh milk, palm sugar' } },
  { id: 'm2', cat: 'coffee', emoji: '🥃', tone: '#EADBC8', price: 22000, available: true, name: { id: 'Americano', en: 'Americano' }, desc: { id: 'Double shot, panas atau dingin', en: 'Double shot, hot or iced' } },
  { id: 'm3', cat: 'coffee', emoji: '🥛', tone: '#F3EDE4', price: 32000, available: true, name: { id: 'Cappuccino', en: 'Cappuccino' }, desc: { id: 'Foam lembut, latte art', en: 'Silky foam, latte art' } },
  { id: 'm4', cat: 'noncoffee', emoji: '🍵', tone: '#DCEFD9', price: 30000, best: true, available: true, name: { id: 'Matcha Latte', en: 'Matcha Latte' }, desc: { id: 'Matcha Jepang, susu oat', en: 'Japanese matcha, oat milk' } },
  { id: 'm5', cat: 'noncoffee', emoji: '🍫', tone: '#E8D9CF', price: 27000, available: true, name: { id: 'Coklat Dingin', en: 'Iced Chocolate' }, desc: { id: 'Coklat Belgia, krim', en: 'Belgian chocolate, cream' } },
  { id: 'm6', cat: 'noncoffee', emoji: '🍋', tone: '#FDF3C7', price: 20000, available: false, name: { id: 'Lemon Tea', en: 'Lemon Tea' }, desc: { id: 'Teh melati, lemon segar', en: 'Jasmine tea, fresh lemon' } },
  { id: 'm7', cat: 'food', emoji: '🍛', tone: '#FCE4CC', price: 38000, best: true, available: true, name: { id: 'Nasi Goreng Senja', en: 'Senja Fried Rice' }, desc: { id: 'Telur, ayam suwir, kerupuk', en: 'Egg, shredded chicken, crackers' } },
  { id: 'm8', cat: 'food', emoji: '🥪', tone: '#F6E7C1', price: 35000, available: true, name: { id: 'Sandwich Ayam', en: 'Chicken Sandwich' }, desc: { id: 'Roti sourdough, ayam panggang', en: 'Sourdough, grilled chicken' } },
  { id: 'm9', cat: 'snack', emoji: '🥐', tone: '#F8E5C6', price: 24000, available: true, name: { id: 'Croissant Butter', en: 'Butter Croissant' }, desc: { id: 'Dipanggang setiap pagi', en: 'Baked fresh every morning' } },
  { id: 'm10', cat: 'snack', emoji: '🍟', tone: '#FFF0C2', price: 22000, available: true, name: { id: 'Kentang Goreng', en: 'French Fries' }, desc: { id: 'Dengan saus truffle', en: 'With truffle mayo' } },
];

export const orderTypes = [
  { id: 'dinein', label: { id: 'Makan di tempat', en: 'Dine in' } },
  { id: 'takeaway', label: { id: 'Bawa pulang', en: 'Take away' } },
];

export const payments = [
  { id: 'qris', label: 'QRIS' },
  { id: 'transfer', label: { id: 'Transfer bank', en: 'Bank transfer' } },
  { id: 'cash', label: { id: 'Bayar di kasir', en: 'Pay at counter' } },
];

// Order flow, in order
export const statuses = ['new', 'preparing', 'ready', 'done'];

const minsAgo = (m) => Date.now() - m * 60000;

export const initialOrders = [
  { id: 'KS-1042', customer: 'Rina', phone: '0812 3344 5566', type: 'takeaway', payment: 'qris', paid: true, status: 'preparing', at: minsAgo(6), items: [{ id: 'm1', qty: 2 }, { id: 'm9', qty: 1 }], note: '' },
  { id: 'KS-1041', customer: 'Budi', phone: '0857 1122 3344', type: 'dinein', table: '4', payment: 'cash', paid: false, status: 'new', at: minsAgo(2), items: [{ id: 'm7', qty: 1 }, { id: 'm4', qty: 1 }], note: 'Tidak pedas' },
  { id: 'KS-1040', customer: 'Sari', phone: '0813 9988 7766', type: 'dinein', table: '2', payment: 'transfer', paid: true, status: 'ready', at: minsAgo(14), items: [{ id: 'm3', qty: 1 }, { id: 'm8', qty: 1 }], note: '' },
  { id: 'KS-1039', customer: 'Andi', phone: '0821 5566 7788', type: 'takeaway', payment: 'qris', paid: true, status: 'done', at: minsAgo(35), items: [{ id: 'm2', qty: 2 }], note: '' },
  { id: 'KS-1038', customer: 'Dewi', phone: '0819 2233 4455', type: 'dinein', table: '6', payment: 'qris', paid: true, status: 'done', at: minsAgo(58), items: [{ id: 'm5', qty: 1 }, { id: 'm10', qty: 2 }], note: '' },
];

export const copy = {
  id: {
    appName: 'Web Pemesanan',
    customerView: 'Tampilan pelanggan',
    ownerView: 'Dashboard pemilik',
    open: 'Buka',
    search: 'Cari menu…',
    best: 'Terlaris',
    soldOut: 'Habis',
    add: 'Tambah',
    viewCart: 'Lihat keranjang',
    items: 'item',
    cart: 'Keranjang',
    emptyCart: 'Keranjang masih kosong',
    subtotal: 'Subtotal',
    total: 'Total',
    checkout: 'Lanjut ke pembayaran',
    yourDetails: 'Data pemesan',
    name: 'Nama',
    phone: 'No. WhatsApp',
    table: 'No. meja',
    note: 'Catatan (opsional)',
    orderType: 'Tipe pesanan',
    payment: 'Pembayaran',
    placeOrder: 'Pesan sekarang',
    orderPlaced: 'Pesanan diterima!',
    orderNo: 'No. pesanan',
    track: 'Status pesanan',
    trackHint: 'Ubah status di dashboard pemilik, lalu lihat di sini.',
    newOrder: 'Pesan lagi',
    waNotice: 'Konfirmasi dikirim ke WhatsApp Anda',
    status: { new: 'Pesanan masuk', preparing: 'Sedang dibuat', ready: 'Siap disajikan / diambil', done: 'Selesai' },
    statusShort: { new: 'Baru', preparing: 'Diproses', ready: 'Siap', done: 'Selesai' },
    next: { new: 'Terima', preparing: 'Tandai siap', ready: 'Selesaikan' },
    // dashboard
    dashTitle: 'Data hari ini',
    dash: {
      nav: { orders: 'Pesanan', menu: 'Menu' },
      salesToday: 'Penjualan hari ini', ordersToday: 'Pesanan hari ini', doneToday: 'Selesai',
      columns: { new: 'Pesanan baru', preparing: 'Sedang dibuat', ready: 'Siap diambil' },
      empty: 'Belum ada', hint: 'Pesanan dari HP masuk ke kolom kiri. Tekan tombol untuk pindah ke kolom berikutnya.' },
    sales: 'Penjualan',
    orders: 'Pesanan',
    avg: 'Rata-rata / pesanan',
    active: 'Sedang berjalan',
    incoming: 'Pesanan',
    all: 'Semua',
    menu: 'Menu',
    menuHint: 'Matikan menu yang habis, langsung hilang dari web.',
    availability: 'Tersedia',
    unpaid: 'Belum bayar',
    paid: 'Lunas',
    markPaid: 'Tandai lunas',
    newBadge: 'Baru masuk',
    noOrders: 'Tidak ada pesanan',
    topItems: 'Menu terlaris',
    chat: 'Chat',
    print: 'Cetak',
    justNow: 'baru saja',
    minAgo: 'mnt lalu',
    sold: 'terjual',
    features: ['Menu online + link & QR meja', 'Pesanan masuk real time', 'QRIS, transfer, bayar di kasir', 'Notifikasi WhatsApp', 'Laporan penjualan harian'],
    featuresTitle: 'Termasuk',
  },
  en: {
    appName: 'Ordering',
    customerView: 'Customer view',
    ownerView: 'Owner dashboard',
    open: 'Open',
    search: 'Search menu…',
    best: 'Best seller',
    soldOut: 'Sold out',
    add: 'Add',
    viewCart: 'View cart',
    items: 'items',
    cart: 'Cart',
    emptyCart: 'Your cart is empty',
    subtotal: 'Subtotal',
    total: 'Total',
    checkout: 'Continue to payment',
    yourDetails: 'Your details',
    name: 'Name',
    phone: 'WhatsApp number',
    table: 'Table no.',
    note: 'Note (optional)',
    orderType: 'Order type',
    payment: 'Payment',
    placeOrder: 'Place order',
    orderPlaced: 'Order received!',
    orderNo: 'Order no.',
    track: 'Order status',
    trackHint: 'Change the status in the owner dashboard and watch it update here.',
    newOrder: 'Order again',
    waNotice: 'Confirmation sent to your WhatsApp',
    status: { new: 'Order received', preparing: 'Being prepared', ready: 'Ready to serve / pick up', done: 'Completed' },
    statusShort: { new: 'New', preparing: 'Preparing', ready: 'Ready', done: 'Done' },
    next: { new: 'Accept', preparing: 'Mark ready', ready: 'Complete' },
    dashTitle: "Today's data",
    dash: {
      nav: { orders: 'Orders', menu: 'Menu' },
      salesToday: 'Sales today', ordersToday: 'Orders today', doneToday: 'Completed',
      columns: { new: 'New orders', preparing: 'Being made', ready: 'Ready' },
      empty: 'Nothing yet', hint: 'Orders from the phone land in the left column. Press the button to move them along.' },
    sales: 'Sales',
    orders: 'Orders',
    avg: 'Avg. per order',
    active: 'In progress',
    incoming: 'Orders',
    all: 'All',
    menu: 'Menu',
    menuHint: 'Switch off sold out items, they disappear from the site instantly.',
    availability: 'Available',
    unpaid: 'Unpaid',
    paid: 'Paid',
    markPaid: 'Mark paid',
    newBadge: 'Just in',
    noOrders: 'No orders',
    topItems: 'Best sellers',
    chat: 'Chat',
    print: 'Print',
    justNow: 'just now',
    minAgo: 'min ago',
    sold: 'sold',
    features: ['Online menu + link & table QR', 'Real time incoming orders', 'QRIS, transfer, pay at counter', 'WhatsApp notifications', 'Daily sales report'],
    featuresTitle: 'Included',
  },
};

// Pick the right language from a { id, en } value or plain string
export const tr = (v, lang) => (typeof v === 'string' ? v : v[lang]);
