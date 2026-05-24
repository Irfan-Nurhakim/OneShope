'use client';
import { useRouter } from 'next/navigation';
import { useState, useMemo } from 'react';
import Link from 'next/link';
// Tambahkan ShoppingCart di baris import ini
import { Filter, Star, X, Search, ShoppingCart } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { products, categories, formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';
import { Suspense } from 'react';

function ProductsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || '';

  // Mengambil data kata kunci pencarian secara langsung dari URL Navbar global
  const search = searchParams.get('search') || '';
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);
  const addItem = useCartStore(s => s.addItem);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (selectedCategory) result = result.filter(p => p.category === selectedCategory);
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === 'sold') result.sort((a, b) => b.sold - a.sold);
    return result;
  }, [search, selectedCategory, sortBy, priceRange]);

  return (
    <div className="page-layout">
      <Navbar />
      <div style={{ maxWidth: 1280, margin: '0 0 0 16px', padding: '24px 16px' }}>
        {/* Page header */}
        <div style={{ marginBottom: 20 }}>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 700, marginBottom: 4 }}>
            {selectedCategory ? categories.find(c => c.id === selectedCategory)?.name || 'Produk' : 'Semua Produk'}
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{filtered.length} produk ditemukan</p>
        </div>

        <div className="responsive-sidebar-layout">
          {/* Sidebar Filter */}
          <div className="responsive-sidebar">
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16, marginBottom: 12 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Filter size={15} /> Kategori
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <button onClick={() => setSelectedCategory('')}
                  style={{ textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: 'none', background: !selectedCategory ? 'var(--blue-light)' : 'transparent', color: !selectedCategory ? 'var(--blue)' : 'var(--text)', fontWeight: !selectedCategory ? 700 : 400, cursor: 'pointer', fontSize: 13, transition: 'all 0.15s' }}>
                  Semua Kategori
                </button>
                {categories.map(cat => (
                  <button key={cat.id} onClick={() => setSelectedCategory(cat.id)}
                    style={{ textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: 'none', background: selectedCategory === cat.id ? 'var(--blue-light)' : 'transparent', color: selectedCategory === cat.id ? 'var(--blue)' : 'var(--text)', fontWeight: selectedCategory === cat.id ? 700 : 400, cursor: 'pointer', fontSize: 13, transition: 'all 0.15s' }}>
                    {cat.name} <span style={{ color: 'var(--text-muted)', fontSize: 11 }}>({cat.count})</span>
                  </button>
                ))}
              </div>
            </div>

            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Rentang Harga</h3>
              {[
                { label: 'Semua', min: 0, max: 50000000 },
                { label: '< Rp100.000', min: 0, max: 100000 },
                { label: 'Rp100.000 - 500.000', min: 100000, max: 500000 },
                { label: 'Rp500.000 - 2.000.000', min: 500000, max: 2000000 },
                { label: '> Rp2.000.000', min: 2000000, max: 50000000 },
              ].map(r => (
                <button key={r.label} onClick={() => setPriceRange([r.min, r.max])}
                  style={{ display: 'block', width: '100%', textAlign: 'left', padding: '7px 10px', borderRadius: 6, border: 'none', background: priceRange[0] === r.min && priceRange[1] === r.max ? 'var(--blue-light)' : 'transparent', color: priceRange[0] === r.min && priceRange[1] === r.max ? 'var(--blue)' : 'var(--text)', fontWeight: priceRange[0] === r.min && priceRange[1] === r.max ? 700 : 400, cursor: 'pointer', fontSize: 12, transition: 'all 0.15s', marginBottom: 2 }}>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Main content */}
          <div style={{ flex: 1 }}>
            {/* Sort bar  */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16, alignItems: 'center' }}>
              <select value={sortBy} onChange={e => setSortBy(e.target.value)}
                style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '10px 12px', fontSize: 13, background: 'white', cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", color: 'var(--text)', outline: 'none' }}>
                <option value="default">Urutkan: Default</option>
                <option value="sold">Paling Laris</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="price-asc">Harga: Terendah</option>
                <option value="price-desc">Harga: Tertinggi</option>
              </select>
            </div>

            {/* Active filters */}
            {(selectedCategory || search) && (
              <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
                {selectedCategory && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--blue-light)', color: 'var(--blue)', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
                    {categories.find(c => c.id === selectedCategory)?.name}
                    <button onClick={() => setSelectedCategory('')} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex' }}><X size={12} /></button>
                  </span>
                )}
                {search && (
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--yellow-light)', color: '#A07800', borderRadius: 20, padding: '4px 12px', fontSize: 12, fontWeight: 600 }}>
                    &quot;{search}&quot;
                    <Link href="/products" style={{ display: 'flex', alignItems: 'center', color: 'inherit', textDecoration: 'none' }}><X size={12} /></Link>
                  </span>
                )}
              </div>
            )}

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 20px' }}>
                <Search size={48} color="var(--text-muted)" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, marginBottom: 8 }}>Produk tidak ditemukan</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Coba kata kunci lain atau ubah filter pencarian</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 14 }}>
                {filtered.map(p => (
                  <div key={p.id} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', transition: 'border-color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--blue)')}
                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                    
                    <Link href={`/products/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <div style={{ position: 'relative' }}>
                        <img src={p.image} alt={p.name} style={{ width: '100%', height: 190, objectFit: 'cover', display: 'block' }} />
                        {p.badge && (
                          <div style={{ position: 'absolute', top: 8, left: 8, background: p.badge === 'Best Seller' ? 'var(--blue)' : p.badge === 'Hot' ? 'var(--orange)' : 'var(--success, #16A34A)', color: 'white', fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 3 }}>{p.badge}</div>
                        )}
                        {p.originalPrice && (
                          <div style={{ position: 'absolute', top: 8, right: 8, background: 'var(--orange)', color: 'white', fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 3 }}>-{Math.round((1 - p.price / p.originalPrice) * 100)}%</div>
                        )}
                      </div>
                    </Link>
                    
                    <div style={{ padding: '10px 12px' }}>
                      <Link href={`/products/${p.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 4, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.4 }}>{p.name}</p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 6 }}>
                          <Star size={12} fill="var(--yellow)" color="var(--yellow)" />
                          <span style={{ fontSize: 12, fontWeight: 600 }}>{p.rating}</span>
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>({p.sold} terjual)</span>
                        </div>
                        <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: 'var(--blue)', marginBottom: 2 }}>{formatPrice(p.price)}</p>
                        {p.originalPrice && <p style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatPrice(p.originalPrice)}</p>}
                      </Link>

                      {/* AREA TOMBOL YANG DIPERBARUI */}
                      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                        {/* Tombol Tambah ke Keranjang (Hanya Ikon) */}
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addItem({ productId: p.id, name: p.name, price: p.price, image: p.image, stock: p.stock });
                          }}
                          style={{ 
                            flex: '0 0 40px', 
                            background: 'var(--blue-light)', 
                            color: 'var(--blue)', 
                            border: 'none', 
                            borderRadius: 5, 
                            padding: '7px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                            transition: 'opacity 0.15s' 
                          }}
                          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                        >
                          <ShoppingCart size={18} />
                        </button>

                        {/* Tombol Beli Langsung (Teks + Routing) */}
                        <button 
                          onClick={(e) => {
                            e.preventDefault();
                            addItem({ productId: p.id, name: p.name, price: p.price, image: p.image, stock: p.stock });
                            router.push('/cart');
                          }}
                          style={{ 
                            flex: 1, 
                            background: 'var(--blue)', 
                            color: 'white', 
                            border: 'none', 
                            borderRadius: 5, 
                            padding: '7px', 
                            fontSize: 13, 
                            fontWeight: 600, 
                            cursor: 'pointer', 
                            transition: 'opacity 0.15s' 
                          }}
                          onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
                          onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
                        >
                          Beli
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default function ProductsPage() {
  return <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Memuat...</div>}><ProductsContent /></Suspense>;
}
