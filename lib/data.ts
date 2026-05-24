export type Category = {
  id: string;
  name: string;
  icon: string;
  count: number;
  color: string;
  description?: string;
};

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  sold: number;
  rating: number;
  reviewCount: number;
  category: string;
  image: string;
  images: string[];
  badge?: string;
  weight: number;
};

export type Review = {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinDate: string;
  totalOrders: number;
  totalSpent: number;
  avatar: string;
};

export type OrderItem = {
  productId: string;
  productName: string;
  price: number;
  qty: number;
  image: string;
};

export type Order = {
  id: string;
  userId: string;
  userName: string;
  items: OrderItem[];
  total: number;
  shippingCost: number;
  shippingMethod: string;
  status: 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  paymentMethod: string;
  trackingNumber?: string;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
};

export const categories: Category[] = [
  { id: 'elektronik', name: 'Elektronik', icon: 'Cpu', count: 8, color: '#2563EB', description: 'Gadget, smartphone, laptop, dan perangkat elektronik lainnya' },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', count: 6, color: '#8B5CF6', description: 'Pakaian, sepatu, aksesori, dan fashion terkini' },
  { id: 'rumah-dapur', name: 'Rumah & Dapur', icon: 'Home', count: 4, color: '#16A34A', description: 'Peralatan rumah tangga dan perlengkapan dapur' },
  { id: 'olahraga', name: 'Olahraga', icon: 'Dumbbell', count: 3, color: '#F97316', description: 'Peralatan olahraga, fitness, dan outdoor' },
  { id: 'kecantikan', name: 'Kecantikan', icon: 'Sparkles', count: 2, color: '#EC4899', description: 'Skincare, makeup, dan produk kecantikan' },
  { id: 'mainan', name: 'Mainan', icon: 'Gamepad2', count: 1, color: '#F5B800', description: 'Mainan anak, edukatif, dan koleksi' },
];

export const products: Product[] = [
  {
    id: 'p001', name: 'iPhone 15 Pro 256GB', description: 'Smartphone flagship Apple terbaru dengan chip A17 Pro, kamera 48MP, layar Super Retina XDR 6.1 inci. Dilengkapi tombol aksi dan port USB-C untuk kemudahan transfer data.',
    price: 18999000, originalPrice: 21000000, stock: 15, sold: 234, rating: 4.9, reviewCount: 89,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&h=600&fit=crop'],
    badge: 'Best Seller', weight: 500
  },
  {
    id: 'p002', name: 'Samsung Galaxy S24 Ultra', description: 'Flagship Samsung dengan kamera 200MP, S Pen terintegrasi, layar Dynamic AMOLED 6.8 inci, dan baterai 5000mAh.',
    price: 21499000, originalPrice: 23000000, stock: 8, sold: 156, rating: 4.8, reviewCount: 67,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop'],
    badge: 'Hot', weight: 600
  },
  {
    id: 'p003', name: 'MacBook Air M3 13"', description: 'Laptop tipis dengan chip Apple M3 terbaru. Performa luar biasa, baterai tahan 18 jam, dan layar Liquid Retina 13.6 inci.',
    price: 19999000, originalPrice: 22000000, stock: 5, sold: 98, rating: 4.9, reviewCount: 45,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&h=600&fit=crop'],
    badge: 'New', weight: 1290
  },
  {
    id: 'p004', name: 'Sony WH-1000XM5 Headphone', description: 'Headphone wireless terbaik dengan noise cancelling industri-terkemuka, suara Hi-Res Audio, dan baterai 30 jam.',
    price: 4299000, originalPrice: 4999000, stock: 20, sold: 312, rating: 4.7, reviewCount: 134,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=600&fit=crop'],
    badge: 'Best Seller', weight: 250
  },
  {
    id: 'p005', name: 'iPad Pro 12.9" M4', description: 'Tablet profesional dengan chip M4, layar Ultra Retina XDR, Apple Pencil Pro, dan desain tipis super ringan.',
    price: 16999000, stock: 12, sold: 78, rating: 4.8, reviewCount: 32,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&h=600&fit=crop'],
    badge: 'New', weight: 682
  },
  {
    id: 'p006', name: 'DJI Mavic 3 Pro Drone', description: 'Drone profesional dengan sistem kamera triple 4/3 CMOS Hasselblad, jangkauan 15km, dan waktu terbang 43 menit.',
    price: 29999000, originalPrice: 32000000, stock: 3, sold: 45, rating: 4.9, reviewCount: 28,
    category: 'elektronik', image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&h=600&fit=crop'],
    weight: 958
  },
  {
    id: 'p007', name: 'Kaos Oversize Premium Cotton', description: 'Kaos oversize bahan cotton 240gsm yang lembut dan nyaman. Tersedia dalam berbagai warna, cocok untuk tampilan kasual sehari-hari.',
    price: 129000, originalPrice: 180000, stock: 150, sold: 892, rating: 4.6, reviewCount: 445,
    category: 'fashion', image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&h=600&fit=crop'],
    badge: 'Best Seller', weight: 200
  },
  {
    id: 'p008', name: 'Celana Chino Slim Fit', description: 'Celana chino modern dengan bahan stretch untuk kenyamanan maksimal. Cocok untuk formal maupun kasual.',
    price: 259000, originalPrice: 350000, stock: 80, sold: 567, rating: 4.5, reviewCount: 234,
    category: 'fashion', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&h=600&fit=crop'],
    weight: 400
  },
  {
    id: 'p009', name: 'Sepatu Sneakers Casual', description: 'Sneakers trendy dengan sol tebal untuk kenyamanan berjalan seharian. Material kulit sintetis premium dan outsole karet.',
    price: 389000, originalPrice: 499000, stock: 45, sold: 334, rating: 4.4, reviewCount: 178,
    category: 'fashion', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=600&fit=crop'],
    badge: 'Diskon', weight: 700
  },
  {
    id: 'p010', name: 'Jaket Hoodie Fleece Tebal', description: 'Hoodie fleece premium anti dingin dengan bahan tebal berkualitas. Ada kantong besar dan ritsleting double.',
    price: 299000, originalPrice: 420000, stock: 60, sold: 445, rating: 4.7, reviewCount: 289,
    category: 'fashion', image: 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&h=600&fit=crop'],
    badge: 'Hot', weight: 600
  },
  {
    id: 'p011', name: 'Blender Portable 6 Pisau', description: 'Blender portable USB dengan 6 pisau stainless steel, kapasitas 500ml. Bisa dibawa kemana saja untuk smoothie sehat.',
    price: 89000, originalPrice: 150000, stock: 200, sold: 1234, rating: 4.3, reviewCount: 567,
    category: 'rumah-dapur', image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=600&h=600&fit=crop'],
    badge: 'Terlaris', weight: 350
  },
  {
    id: 'p012', name: 'Set Peralatan Masak 5 Pcs', description: 'Set peralatan masak lengkap dengan spatula, sendok sayur, penjepit, dan ladle. Bahan stainless steel food grade.',
    price: 199000, originalPrice: 280000, stock: 75, sold: 445, rating: 4.6, reviewCount: 223,
    category: 'rumah-dapur', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=600&fit=crop'],
    weight: 800
  },
  {
    id: 'p013', name: 'Air Fryer Digital 4L', description: 'Air fryer digital dengan kapasitas 4 liter, 8 preset masakan, layar digital touchscreen. Masak sehat tanpa minyak.',
    price: 699000, originalPrice: 899000, stock: 30, sold: 289, rating: 4.7, reviewCount: 156,
    category: 'rumah-dapur', image: 'https://images.unsplash.com/photo-1648503554778-d0dd03bc5c89?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1648503554778-d0dd03bc5c89?w=600&h=600&fit=crop'],
    badge: 'Best Seller', weight: 3500
  },
  {
    id: 'p014', name: 'Yoga Mat Premium 6mm', description: 'Matras yoga tebal 6mm anti slip, bahan TPE ramah lingkungan, mudah dibersihkan, dengan tas bawaan.',
    price: 259000, originalPrice: 350000, stock: 45, sold: 334, rating: 4.8, reviewCount: 189,
    category: 'olahraga', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop'],
    badge: 'Hot', weight: 1500
  },
  {
    id: 'p015', name: 'Dumbbell Set Adjustable 20kg', description: 'Set dumbbell adjustable 2x10kg dengan dudukan besi. Bahan cast iron anti karat, grip nyaman untuk latihan di rumah.',
    price: 799000, originalPrice: 1200000, stock: 25, sold: 178, rating: 4.6, reviewCount: 89,
    category: 'olahraga', image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&h=600&fit=crop'],
    weight: 20000
  },
  {
    id: 'p016', name: 'Serum Vitamin C 30ml', description: 'Serum wajah vitamin C 20% dengan niacinamide untuk mencerahkan kulit, meratakan warna, dan mengurangi kerutan.',
    price: 189000, originalPrice: 250000, stock: 100, sold: 678, rating: 4.7, reviewCount: 345,
    category: 'kecantikan', image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1617897903246-719242758050?w=600&h=600&fit=crop'],
    badge: 'Best Seller', weight: 100
  },
  {
    id: 'p017', name: 'Mainan LEGO City 500 Pcs', description: 'Set LEGO City lengkap dengan 500 pieces, termasuk figur polisi, pemadam kebakaran, dan kendaraan. Untuk usia 6+.',
    price: 899000, originalPrice: 1200000, stock: 18, sold: 123, rating: 4.9, reviewCount: 67,
    category: 'mainan', image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
    images: ['https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=600&h=600&fit=crop'],
    badge: 'Hot', weight: 800
  },
];

export const reviews: Review[] = [
  { id: 'r001', productId: 'p001', userId: 'u002', userName: 'Budi Santoso', rating: 5, comment: 'Produk original, pengiriman cepat, kondisi mulus banget. Sangat puas!', date: '2025-01-15' },
  { id: 'r002', productId: 'p001', userId: 'u003', userName: 'Siti Rahayu', rating: 5, comment: 'iPhone 15 Pro mantap, kameranya keren banget. Harga terbaik di sini!', date: '2025-01-10' },
  { id: 'r003', productId: 'p001', userId: 'u004', userName: 'Ahmad Fauzi', rating: 4, comment: 'Barang oke, sesuai deskripsi. Packaging sangat aman.', date: '2025-01-05' },
  { id: 'r004', productId: 'p007', userId: 'u001', userName: 'Rina Wulandari', rating: 5, comment: 'Bahan kaosnya bagus banget, adem dan nyaman dipakai seharian!', date: '2025-01-20' },
  { id: 'r005', productId: 'p011', userId: 'u005', userName: 'Dewi Anggraini', rating: 4, comment: 'Blender kecil tapi powerfull, cocok buat buat smoothie tiap pagi.', date: '2025-01-18' },
];

export const users: User[] = [
  { id: 'u001', name: 'Rina Wulandari', email: 'rina@email.com', phone: '081234567890', address: 'Jl. Sudirman No. 45, Jakarta Pusat 10220', joinDate: '2024-03-15', totalOrders: 12, totalSpent: 2450000, avatar: 'RW' },
  { id: 'u002', name: 'Budi Santoso', email: 'budi@email.com', phone: '082345678901', address: 'Jl. Gatot Subroto No. 12, Bandung 40191', joinDate: '2024-05-20', totalOrders: 8, totalSpent: 15600000, avatar: 'BS' },
  { id: 'u003', name: 'Siti Rahayu', email: 'siti@email.com', phone: '083456789012', address: 'Jl. Malioboro No. 67, Yogyakarta 55271', joinDate: '2024-07-10', totalOrders: 5, totalSpent: 890000, avatar: 'SR' },
  { id: 'u004', name: 'Ahmad Fauzi', email: 'ahmad@email.com', phone: '084567890123', address: 'Jl. Pemuda No. 89, Surabaya 60271', joinDate: '2024-09-01', totalOrders: 15, totalSpent: 4200000, avatar: 'AF' },
  { id: 'u005', name: 'Dewi Anggraini', email: 'dewi@email.com', phone: '085678901234', address: 'Jl. Diponegoro No. 23, Medan 20152', joinDate: '2024-11-15', totalOrders: 3, totalSpent: 560000, avatar: 'DA' },
];

export const orders: Order[] = [
  {
    id: 'ORD-2025-001', userId: 'u001', userName: 'Rina Wulandari',
    items: [{ productId: 'p007', productName: 'Kaos Oversize Premium Cotton', price: 129000, qty: 2, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=100&h=100&fit=crop' }],
    total: 278000, shippingCost: 20000, shippingMethod: 'JNE REG', status: 'delivered',
    paymentMethod: 'Transfer Bank BCA', trackingNumber: 'JNE123456789',
    shippingAddress: 'Jl. Sudirman No. 45, Jakarta Pusat 10220',
    createdAt: '2025-01-18T10:00:00', updatedAt: '2025-01-22T15:30:00'
  },
  {
    id: 'ORD-2025-002', userId: 'u002', userName: 'Budi Santoso',
    items: [{ productId: 'p001', productName: 'iPhone 15 Pro 256GB', price: 18999000, qty: 1, image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=100&h=100&fit=crop' }],
    total: 19029000, shippingCost: 30000, shippingMethod: 'JNE YES', status: 'shipped',
    paymentMethod: 'GoPay', trackingNumber: 'JNE987654321',
    shippingAddress: 'Jl. Gatot Subroto No. 12, Bandung 40191',
    createdAt: '2025-01-20T14:00:00', updatedAt: '2025-01-21T09:00:00'
  },
  {
    id: 'ORD-2025-003', userId: 'u003', userName: 'Siti Rahayu',
    items: [
      { productId: 'p011', productName: 'Blender Portable 6 Pisau', price: 89000, qty: 1, image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=100&h=100&fit=crop' },
      { productId: 'p016', productName: 'Serum Vitamin C 30ml', price: 189000, qty: 2, image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=100&h=100&fit=crop' }
    ],
    total: 497000, shippingCost: 20000, shippingMethod: 'J&T Express', status: 'processing',
    paymentMethod: 'OVO',
    shippingAddress: 'Jl. Malioboro No. 67, Yogyakarta 55271',
    createdAt: '2025-01-22T08:00:00', updatedAt: '2025-01-22T10:00:00'
  },
  {
    id: 'ORD-2025-004', userId: 'u004', userName: 'Ahmad Fauzi',
    items: [{ productId: 'p013', productName: 'Air Fryer Digital 4L', price: 699000, qty: 1, image: 'https://images.unsplash.com/photo-1648503554778-d0dd03bc5c89?w=100&h=100&fit=crop' }],
    total: 729000, shippingCost: 30000, shippingMethod: 'SiCepat REG', status: 'paid',
    paymentMethod: 'Visa',
    shippingAddress: 'Jl. Pemuda No. 89, Surabaya 60271',
    createdAt: '2025-01-23T16:00:00', updatedAt: '2025-01-23T16:30:00'
  },
  {
    id: 'ORD-2025-005', userId: 'u005', userName: 'Dewi Anggraini',
    items: [{ productId: 'p014', productName: 'Yoga Mat Premium 6mm', price: 259000, qty: 1, image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop' }],
    total: 284000, shippingCost: 25000, shippingMethod: 'AnterAja', status: 'pending',
    paymentMethod: 'Transfer Bank Mandiri',
    shippingAddress: 'Jl. Diponegoro No. 23, Medan 20152',
    createdAt: '2025-01-24T11:00:00', updatedAt: '2025-01-24T11:00:00'
  },
];

export const salesData = [
  { month: 'Jul', revenue: 12400000, orders: 45 },
  { month: 'Agu', revenue: 18600000, orders: 67 },
  { month: 'Sep', revenue: 15200000, orders: 58 },
  { month: 'Okt', revenue: 22800000, orders: 89 },
  { month: 'Nov', revenue: 31500000, orders: 124 },
  { month: 'Des', revenue: 45200000, orders: 189 },
  { month: 'Jan', revenue: 28700000, orders: 113 },
];

export const couriers = [
  { id: 'jne-reg', name: 'JNE REG', logo: 'JNE', price: 20000, days: '2-3 hari' },
  { id: 'jne-yes', name: 'JNE YES', logo: 'JNE', price: 35000, days: '1 hari' },
  { id: 'jt-reg', name: 'J&T Express', logo: 'J&T', price: 18000, days: '2-4 hari' },
  { id: 'sicepat', name: 'SiCepat REG', logo: 'SiCepat', price: 17000, days: '2-3 hari' },
  { id: 'anteraja', name: 'AnterAja', logo: 'AnterAja', price: 22000, days: '2-3 hari' },
];

export const paymentMethods = [
  { id: 'bca', name: 'Transfer Bank BCA', type: 'transfer', icon: 'Building2' },
  { id: 'mandiri', name: 'Transfer Bank Mandiri', type: 'transfer', icon: 'Building2' },
  { id: 'gopay', name: 'GoPay', type: 'ewallet', icon: 'Wallet' },
  { id: 'ovo', name: 'OVO', type: 'ewallet', icon: 'Wallet' },
  { id: 'dana', name: 'DANA', type: 'ewallet', icon: 'Wallet' },
  { id: 'visa', name: 'Kartu Kredit / Debit', type: 'card', icon: 'CreditCard' },
];

export function formatPrice(price: number): string {
  return `Rp ${price
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function getStatusLabel(status: Order['status']): string {
  const labels: Record<Order['status'], string> = {
    pending: 'Menunggu Pembayaran',
    paid: 'Pembayaran Dikonfirmasi',
    processing: 'Sedang Dikemas',
    shipped: 'Dalam Pengiriman',
    delivered: 'Pesanan Diterima',
    cancelled: 'Dibatalkan',
  };
  return labels[status];
}

export function getStatusColor(status: Order['status']): string {
  const colors: Record<Order['status'], string> = {
    pending: '#F5B800',
    paid: '#2563EB',
    processing: '#8B5CF6',
    shipped: '#F97316',
    delivered: '#16A34A',
    cancelled: '#DC2626',
  };
  return colors[status];
}

