'use client';
import Link from 'next/link';
import { Package, ChevronRight, Search, ShoppingBag } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { orders, formatPrice, getStatusLabel, getStatusColor } from '@/lib/data';
import { useState } from 'react';

const statusTabs = ['Semua', 'Menunggu', 'Dikemas', 'Dikirim', 'Diterima', 'Dibatalkan'];
const statusMap: Record<string, string> = {
  'Menunggu': 'pending',
  'Dikemas': 'processing',
  'Dikirim': 'shipped',
  'Diterima': 'delivered',
  'Dibatalkan': 'cancelled',
};

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState('Semua');
  const [search, setSearch] = useState('');

  const filtered = orders.filter(o => {
    if (activeTab !== 'Semua' && o.status !== statusMap[activeTab]) return false;
    if (search && !o.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px' }}>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Pesanan Saya</h1>

        {/* Status tabs */}
        <div style={{ display: 'flex', gap: 0, background: 'white', border: '1px solid var(--border)', borderRadius: 8, marginBottom: 16, overflow: 'auto' }}>
          {statusTabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ padding: '10px 16px', fontSize: 13, fontWeight: activeTab === tab ? 700 : 400, color: activeTab === tab ? 'var(--blue)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--blue)' : '2px solid transparent', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", whiteSpace: 'nowrap', transition: 'all 0.15s' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 6, padding: '9px 12px', marginBottom: 16, gap: 8 }}>
          <Search size={15} color="var(--text-muted)" />
          <input placeholder="Cari nomor pesanan..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: 13, fontFamily: "'Work Sans', sans-serif" }} />
        </div>

        {/* Orders list */}
        {filtered.length === 0 ? (
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '48px 24px', textAlign: 'center' }}>
            <ShoppingBag size={48} color="var(--border)" style={{ margin: '0 auto 16px' }} />
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 8 }}>Belum ada pesanan</p>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>Yuk belanja sekarang!</p>
            <Link href="/products" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', borderRadius: 8, padding: '10px 20px', fontWeight: 700, fontSize: 14 }}>
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {filtered.map(order => (
              <div key={order.id} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                {/* Header */}
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, background: 'var(--bg)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Package size={14} color="var(--text-muted)" />
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{order.id}</span>
                    <span style={{ fontSize: 11, background: `${getStatusColor(order.status)}18`, color: getStatusColor(order.status), padding: '2px 10px', borderRadius: 20, fontWeight: 700 }}>
                      {getStatusLabel(order.status)}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{new Date(order.createdAt).toLocaleDateString('id-ID')}</span>
                </div>
                {/* Items */}
                <div style={{ padding: '12px 16px' }}>
                  {order.items.slice(0, 2).map((item, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8 }}>
                      <img src={item.image} alt={item.productName} style={{ width: 48, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 13, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.productName}</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.qty}x {formatPrice(item.price)}</p>
                      </div>
                    </div>
                  ))}
                  {order.items.length > 2 && <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>+{order.items.length - 2} produk lainnya</p>}
                </div>
                {/* Footer */}
                <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Total Pesanan: </span>
                    <span style={{ fontSize: 14, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(order.total)}</span>
                  </div>
                  <Link href={`/orders/${order.id}`}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'var(--blue)', color: 'white', borderRadius: 6, padding: '8px 16px', fontSize: 13, fontWeight: 700 }}>
                    Detail <ChevronRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}

