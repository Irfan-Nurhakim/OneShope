'use client';
import { TrendingUp, ShoppingBag, Package, Users, AlertTriangle, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { orders, products, users, salesData, formatPrice, getStatusLabel, getStatusColor } from '@/lib/data';

export default function AdminDashboardPage() {
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const newOrders = orders.filter(o => o.status === 'pending' || o.status === 'paid').length;
  const lowStock = products.filter(p => p.stock < 10).length;

  const statCards = [
    { label: 'Total Pendapatan', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'var(--blue)', bg: 'var(--blue-light)', change: '+12.5%', up: true },
    { label: 'Pesanan Baru', value: newOrders.toString(), icon: ShoppingBag, color: 'var(--orange)', bg: 'var(--orange-light)', change: '+8.2%', up: true },
    { label: 'Total Produk', value: products.length.toString(), icon: Package, color: '#8B5CF6', bg: '#F5F3FF', change: '+2', up: true },
    { label: 'Total Pengguna', value: users.length.toString(), icon: Users, color: 'var(--success)', bg: 'var(--success-light)', change: '+3.1%', up: true },
  ];

  const recentOrders = orders.slice(0, 5);
  const topProducts = [...products].sort((a, b) => b.sold - a.sold).slice(0, 5);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Selamat datang! Berikut ringkasan toko Anda hari ini.</p>
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', background: 'white', padding: '8px 14px', borderRadius: 6, border: '1px solid var(--border)' }}>
          {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 24 }}>
        {statCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div key={i} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} color={card.color} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: card.up ? 'var(--success)' : 'var(--error)' }}>
                  {card.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />}{card.change}
                </div>
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 4 }}>{card.value}</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{card.label}</div>
            </div>
          );
        })}
      </div>

      {/* Low stock alert */}
      {lowStock > 0 && (
        <div style={{ background: '#FEF3C7', border: '1px solid #F59E0B', borderRadius: 8, padding: '12px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
          <AlertTriangle size={18} color="#D97706" />
          <span style={{ fontSize: 13, color: '#92400E', fontWeight: 600 }}>{lowStock} produk memiliki stok menipis (kurang dari 10 unit)</span>
          <Link href="/admin/products" style={{ marginLeft: 'auto', fontSize: 13, color: 'var(--blue)', fontWeight: 700 }}>Kelola Produk</Link>
        </div>
      )}

      {/* Charts */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
          <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Pendapatan 7 Bulan Terakhir</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(v) => `${(v/1000000).toFixed(0)}Jt`} />
              <Tooltip formatter={(v: number) => [`Rp ${(v/1000000).toFixed(1)}Jt`, 'Pendapatan']} />
              <Bar dataKey="revenue" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
          <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 16 }}>Jumlah Pesanan</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip />
              <Line type="monotone" dataKey="orders" stroke="#F97316" strokeWidth={2} dot={{ fill: '#F97316', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: 16 }}>
        {/* Recent orders */}
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700 }}>Pesanan Terbaru</h3>
            <Link href="/admin/orders" style={{ fontSize: 12, color: 'var(--blue)', fontWeight: 600 }}>Lihat semua</Link>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)' }}>
                {['No. Pesanan', 'Pembeli', 'Total', 'Status'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', textAlign: 'left', borderBottom: '1px solid var(--border)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                  <td style={{ padding: '10px 14px', fontSize: 12, fontFamily: 'monospace', color: 'var(--blue)', fontWeight: 700 }}>{o.id}</td>
                  <td style={{ padding: '10px 14px', fontSize: 13 }}>{o.userName}</td>
                  <td style={{ padding: '10px 14px', fontSize: 13, fontWeight: 600 }}>{formatPrice(o.total)}</td>
                  <td style={{ padding: '10px 14px' }}>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 8px', borderRadius: 20, background: getStatusColor(o.status) + '20', color: getStatusColor(o.status) }}>{getStatusLabel(o.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Top products */}
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700 }}>Produk Terlaris</h3>
            <Link href="/admin/reports" style={{ fontSize: 12, color: 'var(--blue)', fontWeight: 600 }}>Laporan</Link>
          </div>
          <div style={{ padding: '8px 0' }}>
            {topProducts.map((p, i) => (
              <div key={p.id} style={{ display: 'flex', gap: 10, padding: '8px 14px', alignItems: 'center', borderBottom: i < topProducts.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: i === 0 ? 'var(--yellow)' : i === 1 ? 'var(--blue-light)' : 'var(--bg)', color: i === 0 ? '#7B5200' : 'var(--text-muted)', fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{i + 1}</span>
                <img src={p.image} alt={p.name} style={{ width: 38, height: 38, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--border)' }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</p>
                  <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p.sold} terjual</p>
                </div>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--blue)', flexShrink: 0 }}>{formatPrice(p.price)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

