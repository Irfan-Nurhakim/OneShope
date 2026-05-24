'use client';
import Link from 'next/link';
import { Shield, Truck, Star, RefreshCw, ChevronRight, Zap, Tag, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { products, categories, formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';
import { useHomepageStore } from '@/lib/homepage-store';

export default function HomePage() {
  const [search, setSearch] = useState('');
  const router = useRouter();
  const { content } = useHomepageStore();
  const addItem = useCartStore((state) => state.addItem);

  const featuredProducts = content.featuredProductIds.length > 0
    ? products.filter(p => content.featuredProductIds.includes(p.id))
    : products.slice(0, 8);
  const flashSaleProducts = products.filter(p => p.originalPrice).slice(0, 6);

  const categoryIcons: Record<string, React.ReactNode> = {
    'Elektronik': <Zap size={28} />,
    'Fashion': <Tag size={28} />,
    'Rumah & Dapur': <Shield size={28} />,
    'Olahraga': <Star size={28} />,
    'Kecantikan': <Star size={28} />,
    'Mainan': <Star size={28} />,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />

      <main style={{ flex: 1 }}>
        {/* Announcement Bar */}
        {content.announcementEnabled && (
          <div style={{ background: content.announcementColor, padding: '8px 16px', textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#1E293B' }}>
            {content.announcementText}
          </div>
        )}

        {/* Hero Section */}
        <div style={{ background: `linear-gradient(135deg, ${content.primaryColor}dd 0%, ${content.primaryColor} 50%, ${content.primaryColor}cc 100%)`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `radial-gradient(circle at 20% 50%, ${content.secondaryColor}25 0%, transparent 50%), radial-gradient(circle at 80% 20%, ${content.accentColor}18 0%, transparent 40%)`, pointerEvents: 'none' }} />
          <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 16px', position: 'relative' }}>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${content.secondaryColor}30`, border: `1px solid ${content.secondaryColor}60`, borderRadius: 20, padding: '6px 16px', marginBottom: 20 }}>
                <Zap size={14} color={content.secondaryColor} fill={content.secondaryColor} />
                <span style={{ fontSize: 13, color: content.secondaryColor, fontWeight: 600 }}>{content.heroBadgeText}</span>
              </div>
              <h1 className="responsive-hero-title" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, color: 'white', marginBottom: 16, lineHeight: 1.1 }}>
                {content.heroTitle}
                <span style={{ color: content.secondaryColor }}> {content.heroTitleHighlight}</span>
                <br />di OneShope
              </h1>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', marginBottom: 32, lineHeight: 1.7 }}>
                {content.heroSubtitle}
              </p>
              
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                {categories.slice(0, 4).map(cat => (
                  <Link key={cat.id} href={`/products?category=${cat.id}`}
                    style={{ background: 'rgba(255,255,255,0.15)', color: 'white', borderRadius: 20, padding: '5px 14px', fontSize: 12, fontWeight: 500, border: '1px solid rgba(255,255,255,0.25)' }}>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* --- DIBUKA: Content Wrapper Utama --- */}
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 16px' }}>

          {/* Categories */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800 }}>Kategori Populer</h2>
              <Link href="/products" style={{ fontSize: 13, color: content.primaryColor, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>Lihat Semua <ChevronRight size={14} /></Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12 }}>
              {categories.map(cat => (
                <Link key={cat.id} href={`/products?category=${cat.id}`}
                  className="product-card"
                  style={{ padding: '20px 12px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: `${cat.color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: cat.color }}>
                    {categoryIcons[cat.name]}
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{cat.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{cat.count} produk</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Flash Sale */}
          {content.flashSaleEnabled && (
            <div style={{ marginBottom: 40 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ background: `linear-gradient(135deg, ${content.accentColor}, #FF4500)`, borderRadius: 8, padding: '6px 14px', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Zap size={16} color="white" fill="white" />
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 800, color: 'white' }}>{content.flashSaleTitle}</span>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text-muted)', fontWeight: 500 }}>Berakhir dalam {content.flashSaleCountdown}</span>
                </div>
                <Link href="/products" style={{ fontSize: 13, color: content.primaryColor, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>Lihat Semua <ChevronRight size={14} /></Link>
              </div>
              
              <div className="responsive-grid-products">
                {flashSaleProducts.map(product => (
                  <div key={product.id} className="product-card">
                    <Link href={`/products/${product.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                      <div style={{ position: 'relative' }}>
                        <img src={product.image} alt={product.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />
                        {product.originalPrice && (
                          <span style={{ position: 'absolute', top: 8, left: 8, background: content.accentColor, color: 'white', fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 4 }}>
                            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                          </span>
                        )}
                      </div>
                      <div style={{ padding: 12 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', height: 36 }}>
                          {product.name}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, marginBottom: 6 }}>
                          <Star size={11} fill={content.secondaryColor} color={content.secondaryColor} />
                          <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{product.rating} ({product.sold} terjual)</span>
                        </div>
                        <p style={{ fontSize: 15, fontWeight: 800, color: content.primaryColor }}>{formatPrice(product.price)}</p>
                        {product.originalPrice && <p style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</p>}
                      </div>
                    </Link>
          
                    <div className="product-card-actions">
                      <button onClick={() => addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock })} className="btn-card-cart">
                        <ShoppingCart size={15} />
                      </button>
                      <button onClick={() => { addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock }); router.push('/cart'); }} className="btn-card-buy">
                        Beli
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div> 
          )}

          {/* Featured Products */}
          <div style={{ marginBottom: 40 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800 }}>{content.featuredSectionTitle}</h2>
              <Link href="/products" style={{ fontSize: 13, color: content.primaryColor, display: 'flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>Lihat Semua <ChevronRight size={14} /></Link>
            </div>
            <div className="responsive-grid-products">
              {featuredProducts.map(product => (
                <div key={product.id} className="product-card">
                  <Link href={`/products/${product.id}`} style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
                    <div style={{ position: 'relative' }}>
                      <img src={product.image} alt={product.name} style={{ width: '100%', height: 160, objectFit: 'cover', display: 'block' }} />
                      {product.badge && (
                        <span style={{ position: 'absolute', top: 8, left: 8, background: product.badge === 'Best Seller' ? content.accentColor : product.badge === 'New' ? 'var(--success)' : content.primaryColor, color: 'white', fontSize: 10, fontWeight: 800, padding: '2px 8px', borderRadius: 4 }}>
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <div style={{ padding: 12 }}>
                      <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6, lineHeight: 1.4, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', height: 36 }}>
                        {product.name}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 6, marginBottom: 6 }}>
                        <Star size={11} fill={content.secondaryColor} color={content.secondaryColor} />
                        <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{product.rating} ({product.sold} terjual)</span>
                      </div>
                      <p style={{ fontSize: 15, fontWeight: 800, color: content.primaryColor }}>{formatPrice(product.price)}</p>
                      {product.originalPrice && <p style={{ fontSize: 11, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{formatPrice(product.originalPrice)}</p>}
                    </div>
                  </Link>
                  
                  <div className="product-card-actions">
                    <button onClick={() => addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock })} className="btn-card-cart">
                      <ShoppingCart size={15} />
                    </button>
                    <button onClick={() => { addItem({ productId: product.id, name: product.name, price: product.price, image: product.image, stock: product.stock }); router.push('/cart'); }} className="btn-card-buy">
                      Beli
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        {/* --- --- */}
        </div>
      </main>
      <Footer />
    </div>
  );
}
