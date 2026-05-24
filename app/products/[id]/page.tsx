'use client';
import { use, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Star, ShoppingCart, ChevronRight, Shield, Truck, RefreshCw, Package, Minus, Plus } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { products, reviews, formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore(s => s.addItem);

  const product = products.find(p => p.id === id);
  const productReviews = reviews.filter(r => r.productId === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  if (!product) {
    return (
      <div className="page-layout">
        <Navbar />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 16px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24 }}>Produk tidak ditemukan</h2>
          <Link href="/products" style={{ color: 'var(--blue)', marginTop: 16, display: 'inline-block' }}>Kembali ke katalog</Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/cart');
  };

  return (
    <div className="page-layout">
      <Navbar />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '20px 16px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          <Link href="/" style={{ color: 'var(--blue)' }}>Beranda</Link>
          <ChevronRight size={14} />
          <Link href="/products" style={{ color: 'var(--blue)' }}>Produk</Link>
          <ChevronRight size={14} />
          <span style={{ color: 'var(--text)' }}>{product.name}</span>
        </div>

        {/* Product Main */}
        <div className="responsive-grid-2" style={{ marginBottom: 40 }}>
          {/* Images */}
          <div>
            <div style={{ borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)', marginBottom: 10, background: 'white' }}>
              <img src={product.images[activeImg] || product.image} alt={product.name}
                style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }} />
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[product.image, ...product.images.slice(1)].map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  style={{ border: `2px solid ${activeImg === i ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 6, overflow: 'hidden', cursor: 'pointer', padding: 0 }}>
                  <img src={img} alt="" style={{ width: 72, height: 72, objectFit: 'cover', display: 'block' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            {product.badge && (
              <div style={{ display: 'inline-block', background: 'var(--orange)', color: 'white', fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 4, marginBottom: 10 }}>{product.badge}</div>
            )}
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 12, lineHeight: 1.3 }}>{product.name}</h1>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', gap: 2 }}>
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={16} fill={s <= Math.floor(product.rating) ? 'var(--yellow)' : 'none'} color="var(--yellow)" />
                ))}
              </div>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{product.rating}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>({product.reviewCount} ulasan)</span>
              <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{product.sold} terjual</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 32, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(product.price)}</span>
                {discount > 0 && <span style={{ background: 'var(--orange)', color: 'white', fontSize: 12, fontWeight: 700, padding: '3px 8px', borderRadius: 4 }}>-{discount}%</span>}
              </div>
              {product.originalPrice && (
                <span style={{ fontSize: 14, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            {/* Stock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20, fontSize: 13 }}>
              <Package size={14} color="var(--text-muted)" />
              <span>Stok: <strong style={{ color: product.stock > 10 ? 'var(--success)' : product.stock > 0 ? 'var(--warning)' : 'var(--error)' }}>{product.stock > 0 ? `${product.stock} tersedia` : 'Habis'}</strong></span>
            </div>

            {/* Qty */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Jumlah:</span>
              <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: '8px 12px', background: 'var(--bg)', border: 'none', cursor: 'pointer', transition: 'background 0.15s' }}><Minus size={14} /></button>
                <span style={{ padding: '8px 16px', fontWeight: 600, fontSize: 15, minWidth: 48, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ padding: '8px 12px', background: 'var(--bg)', border: 'none', cursor: 'pointer', transition: 'background 0.15s' }}><Plus size={14} /></button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
              <button onClick={handleAddToCart}
                style={{ flex: 1, padding: '13px', border: '2px solid var(--blue)', borderRadius: 6, background: added ? 'var(--blue-light)' : 'white', color: 'var(--blue)', fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'all 0.15s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                <ShoppingCart size={18} /> {added ? 'Ditambahkan!' : '+ Keranjang'}
              </button>
              <button onClick={handleBuyNow}
                style={{ flex: 1, padding: '13px', border: 'none', borderRadius: 6, background: 'var(--orange)', color: 'white', fontWeight: 700, fontSize: 14, cursor: 'pointer', transition: 'opacity 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                Beli Sekarang
              </button>
            </div>

            {/* Trust */}
            <div style={{ background: 'var(--bg)', borderRadius: 8, padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { icon: <Shield size={14} color="var(--blue)" />, text: 'Transaksi Dilindungi OneShope' },
                { icon: <Truck size={14} color="var(--blue)" />, text: 'Pengiriman ke seluruh Indonesia' },
                { icon: <RefreshCw size={14} color="var(--blue)" />, text: 'Garansi produk 7 hari' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 12, color: 'var(--text)' }}>
                  {item.icon}<span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description + Reviews */}
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 24, marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16, paddingBottom: 12, borderBottom: '2px solid var(--blue)' }}>Deskripsi Produk</h2>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--text)' }}>{product.description}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 20 }}>
            {[['Berat', `${product.weight}g`], ['Kategori', product.category], ['Stok', `${product.stock} unit`], ['Terjual', `${product.sold}+`]].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', gap: 8, fontSize: 13 }}>
                <span style={{ color: 'var(--text-muted)', minWidth: 80 }}>{k}</span>
                <span style={{ fontWeight: 600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 24, marginBottom: 32 }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Ulasan Pembeli ({product.reviewCount})</h2>
          <div style={{ display: 'flex', gap: 24, marginBottom: 24, padding: 16, background: 'var(--bg)', borderRadius: 8, alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 52, fontWeight: 800, color: 'var(--blue)', lineHeight: 1 }}>{product.rating}</div>
              <div style={{ display: 'flex', gap: 2, justifyContent: 'center', margin: '6px 0' }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={16} fill={s <= Math.floor(product.rating) ? 'var(--yellow)' : 'none'} color="var(--yellow)" />)}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{product.reviewCount} ulasan</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {productReviews.length > 0 ? productReviews.map(r => (
              <div key={r.id} style={{ borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                  <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                    {r.userName[0]}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{r.userName}</div>
                    <div style={{ display: 'flex', gap: 2 }}>
                      {[1,2,3,4,5].map(s => <Star key={s} size={12} fill={s <= r.rating ? 'var(--yellow)' : 'none'} color="var(--yellow)" />)}
                    </div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', marginLeft: 'auto' }}>{r.date}</span>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text)', lineHeight: 1.6 }}>{r.comment}</p>
              </div>
            )) : (
              <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>Belum ada ulasan untuk produk ini.</p>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Produk Terkait</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 14 }}>
              {relatedProducts.map(p => (
                <Link key={p.id} href={`/products/${p.id}`}
                  style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', transition: 'border-color 0.2s', display: 'block' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--blue)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                  <img src={p.image} alt={p.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />
                  <div style={{ padding: 10 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                    <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, color: 'var(--blue)' }}>{formatPrice(p.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

