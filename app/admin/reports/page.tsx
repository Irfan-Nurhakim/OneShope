'use client';
import { TrendingUp, Package, ShoppingBag } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { products, orders, salesData, formatPrice } from '@/lib/data';

export default function AdminReportsPage() {
  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const totalOrders = orders.length;
  const avgOrder = totalOrders ? totalRevenue / totalOrders : 0;

  const categoryRevenue = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + p.sold * p.price;
    return acc;
  }, {} as Record<string, number>);

  const catData = Object.entries(categoryRevenue).map(([name, revenue]) => ({ name, revenue })).sort((a, b) => b.revenue - a.revenue);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Laporan & Analitik</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Data penjualan dan performa toko</p>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 24 }}>
        {[
          { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'var(--success)' },
          { label: 'Total Pesanan', value: totalOrders, icon: ShoppingBag, color: 'var(--blue)' },
          { label: 'Rata-rata Pesanan', value: formatPrice(avgOrder), icon: Package, color: 'var(--orange)' },
          { label: 'Total Produk', value: products.length, icon: Package, color: 'var(--blue-mid)' },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <div key={i} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${kpi.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={18} color={kpi.color} />
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600 }}>{kpi.label}</p>
              </div>
              <p style={{ fontSize: 18, fontWeight: 800, color: 'var(--text)' }}>{kpi.value}</p>
            </div>
          );
        })}
      </div>

      {/* Revenue Chart */}
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20, marginBottom: 20 }}>
        <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Tren Revenue (7 Bulan)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={salesData} style={{ fontFamily: "'Work Sans', sans-serif" }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`} />
            <Tooltip formatter={(v: number) => [formatPrice(v), 'Revenue']} />
            <Line type="monotone" dataKey="revenue" stroke="var(--blue)" strokeWidth={2} dot={{ r: 4, fill: 'var(--blue)' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Category chart */}
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
        <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Revenue per Kategori</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={catData} style={{ fontFamily: "'Work Sans', sans-serif" }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`} />
            <Tooltip formatter={(v: number) => [formatPrice(v), 'Revenue']} />
            <Bar dataKey="revenue" fill="var(--blue)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

function AreaChart(props: React.ComponentProps<typeof LineChart>) {
  return <LineChart {...props} />;
}

