'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, Tag } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { formatPrice } from '@/lib/data';
import { useCartStore } from '@/lib/store';

export default function CartPage() {
  const router = useRouter();
  const { items, removeItem, updateQty, clearCart, totalPrice } = useCartStore();

  const subtotal = totalPrice();
  const discount = 0;
  const total = subtotal - discount;

  if (items.length === 0) {
    return (
      <div className="page-layout">
        <Navbar />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 16px', textAlign: 'center' }}>
          <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
            <ShoppingCart size={44} color="var(--blue)" />
          </div>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 8 }}>Keranjang Masih Kosong</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: 28, fontSize: 14 }}>Yuk, mulai belanja dan temukan produk favoritmu!</p>
          <Link href="/products"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', borderRadius: 8, padding: '12px 28px', fontWeight: 700, fontSize: 14, textDecoration: 'none', transition: 'opacity 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
            Mulai Belanja <ArrowRight size={16} />
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="page-layout">
      <Navbar />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700 }}>Keranjang Belanja <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>({items.length} produk)</span></h1>
          <button onClick={() => clearCart()} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 6, padding: '6px 14px', fontSize: 13, color: 'var(--error)', cursor: 'pointer', transition: 'all 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--error-light)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'none')}>
            Kosongkan Keranjang
          </button>
        </div>

        <div className="responsive-cart-layout">
          {/* Items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {items.map(item => (
              <div key={item.productId} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                <Link href={`/products/${item.productId}`}>
                  <img src={item.image} alt={item.name} style={{ width: 96, height: 96, objectFit: 'cover', borderRadius: 6, flexShrink: 0, border: '1px solid var(--border)', display: 'block' }} />
                </Link>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link href={`/products/${item.productId}`}>
                    <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', lineHeight: 1.4 }}>{item.name}</p>
                  </Link>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 17, fontWeight: 700, color: 'var(--blue)', marginBottom: 12 }}>{formatPrice(item.price)}</p>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
                      <button onClick={() => updateQty(item.productId, item.qty - 1)} style={{ padding: '6px 10px', background: 'var(--bg)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Minus size={13} /></button>
                      <span style={{ padding: '6px 14px', fontWeight: 600, fontSize: 14 }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.productId, item.qty + 1)} style={{ padding: '6px 10px', background: 'var(--bg)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><Plus size={13} /></button>
                    </div>
                    <button onClick={() => removeItem(item.productId)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--error)', display: 'flex', alignItems: 'center', gap: 4, fontSize: 13, padding: '6px 0' }}>
                      <Trash2 size={14} /> Hapus
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Subtotal</p>
                  <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, color: 'var(--blue)' }}>{formatPrice(item.price * item.qty)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Voucher */}
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <Tag size={14} color="var(--orange)" />
                <span style={{ fontSize: 14, fontWeight: 600 }}>Kode Voucher</span>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <input type="text" placeholder="Masukkan kode voucher"
                  style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 6, padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif", outline: 'none' }} />
                <button style={{ background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 6, padding: '9px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'opacity 0.15s' }}>Pakai</button>
              </div>
            </div>

            {/* Order Summary */}
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Ringkasan Pesanan</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Total produk ({items.length})</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Ongkos kirim</span>
                  <span style={{ color: 'var(--text-muted)' }}>Dihitung saat checkout</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700 }}>Total</span>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(total)}</span>
              </div>
              <button onClick={() => router.push('/checkout')}
                style={{ width: '100%', background: 'var(--orange)', color: 'white', border: 'none', borderRadius: 8, padding: '14px', fontSize: 15, fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transition: 'opacity 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                Checkout Sekarang <ArrowRight size={18} />
              </button>
              <Link href="/products" style={{ display: 'block', textAlign: 'center', marginTop: 12, fontSize: 13, color: 'var(--blue)', fontWeight: 600 }}>Lanjut Belanja</Link>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}


