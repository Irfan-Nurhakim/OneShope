'use client';
import { useState } from 'react';
import { Search, Eye, X, Truck, CheckCircle } from 'lucide-react';
import { orders as initialOrders, formatPrice, getStatusLabel, getStatusColor, type Order } from '@/lib/data';

const statusOptions = ['Semua', 'pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];
const statusLabels: Record<string, string> = { 'Semua': 'Semua', pending: 'Menunggu', paid: 'Dibayar', processing: 'Dikemas', shipped: 'Dikirim', delivered: 'Diterima', cancelled: 'Dibatalkan' };

export default function AdminOrdersPage() {
  const [orderList, setOrderList] = useState(initialOrders);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [selected, setSelected] = useState<Order | null>(null);

  const filtered = orderList.filter(o => {
    if (statusFilter !== 'Semua' && o.status !== statusFilter) return false;
    if (search && !o.id.toLowerCase().includes(search.toLowerCase()) && !o.userName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const updateStatus = (id: string, status: Order['status']) => {
    setOrderList(list => list.map(o => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Manajemen Pesanan</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{orderList.length} total pesanan</p>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 200, display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden' }}>
          <Search size={15} color="var(--text-muted)" style={{ marginLeft: 12, flexShrink: 0 }} />
          <input placeholder="Cari order ID atau nama..." value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, border: 'none', outline: 'none', padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif" }} />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif", outline: 'none', background: 'white' }}>
          {statusOptions.map(s => <option key={s} value={s}>{statusLabels[s]}</option>)}
        </select>
      </div>

      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                {['Order ID', 'Pelanggan', 'Produk', 'Total', 'Status', 'Tanggal', 'Aksi'].map(h => (
                  <th key={h} style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(order => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700 }}>{order.id}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{order.userName}</td>
                  <td style={{ padding: '12px 14px', fontSize: 12, color: 'var(--text-muted)' }}>{order.items.length} produk</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700 }}>{formatPrice(order.total)}</td>
                  <td style={{ padding: '12px 14px' }}>
                    <span style={{ fontSize: 11, background: `${getStatusColor(order.status)}18`, color: getStatusColor(order.status), padding: '3px 10px', borderRadius: 20, fontWeight: 700, whiteSpace: 'nowrap' }}>
                      {getStatusLabel(order.status)}
                    </span>
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {new Date(order.createdAt).toLocaleDateString('id-ID')}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => setSelected(order)}
                        style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--blue-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)' }}>
                        <Eye size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 520, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700 }}>{selected.id}</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ background: 'var(--bg)', borderRadius: 8, padding: 12 }}>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Pelanggan: <strong>{selected.userName}</strong></p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Pengiriman: {selected.shippingAddress}</p>
              </div>
              {selected.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <img src={item.image} alt={item.productName} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 600 }}>{item.productName}</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.qty}x {formatPrice(item.price)}</p>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 700 }}>{formatPrice(item.price * item.qty)}</p>
                </div>
              ))}
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15, fontWeight: 800, color: 'var(--blue)' }}>
                  <span>Total</span><span>{formatPrice(selected.total)}</span>
                </div>
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 8 }}>Update Status:</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(['paid', 'processing', 'shipped', 'delivered'] as Order['status'][]).map(s => (
                    <button key={s} onClick={() => updateStatus(selected.id, s)}
                      style={{ display: 'flex', alignItems: 'center', gap: 4, background: selected.status === s ? getStatusColor(s) : 'white', color: selected.status === s ? 'white' : 'var(--text-muted)', border: `1px solid ${getStatusColor(s)}`, borderRadius: 6, padding: '6px 12px', fontSize: 12, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", fontWeight: 600 }}>
                      {s === 'shipped' && <Truck size={12} />}
                      {s === 'delivered' && <CheckCircle size={12} />}
                      {statusLabels[s]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

