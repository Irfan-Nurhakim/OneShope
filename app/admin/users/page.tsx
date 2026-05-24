'use client';
import { useState } from 'react';
import { Search, Eye, Users, ShoppingBag, TrendingUp, X } from 'lucide-react';
import { users, orders, formatPrice } from '@/lib/data';

export default function AdminUsersPage() {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<typeof users[0] | null>(null);

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Manajemen Pengguna</h1>
        <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{users.length} pengguna terdaftar</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12, marginBottom: 20 }}>
        {[
          { label: 'Total Pengguna', value: users.length, icon: Users, color: 'var(--blue)' },
          { label: 'Total Pesanan', value: orders.length, icon: ShoppingBag, color: 'var(--orange)' },
          { label: 'Total Revenue', value: formatPrice(orders.reduce((s, o) => s + o.total, 0)), icon: TrendingUp, color: 'var(--success)' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 8, background: `${stat.color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={18} color={stat.color} />
              </div>
              <div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 2 }}>{stat.label}</p>
                <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)' }}>{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search */}
      <div style={{ display: 'flex', alignItems: 'center', background: 'white', border: '1px solid var(--border)', borderRadius: 6, overflow: 'hidden', marginBottom: 16 }}>
        <Search size={15} color="var(--text-muted)" style={{ marginLeft: 12, flexShrink: 0 }} />
        <input placeholder="Cari nama atau email..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, border: 'none', outline: 'none', padding: '9px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif" }} />
      </div>

      {/* Table */}
      <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
                {['Pengguna', 'Email', 'Pesanan', 'Total Belanja', 'Bergabung', 'Aksi'].map(h => (
                  <th key={h} style={{ padding: '12px 14px', fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textAlign: 'left', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.1s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                  <td style={{ padding: '12px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                        {user.avatar}
                      </div>
                      <p style={{ fontSize: 13, fontWeight: 600 }}>{user.name}</p>
                    </div>
                  </td>
                  <td style={{ padding: '12px 14px', fontSize: 13, color: 'var(--text-muted)' }}>{user.email}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13 }}>{user.totalOrders}</td>
                  <td style={{ padding: '12px 14px', fontSize: 13, fontWeight: 700 }}>{formatPrice(user.totalSpent)}</td>
                  <td style={{ padding: '12px 14px', fontSize: 12, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    {new Date(user.joinDate).toLocaleDateString('id-ID')}
                  </td>
                  <td style={{ padding: '12px 14px' }}>
                    <button onClick={() => setSelected(user)}
                      style={{ width: 30, height: 30, borderRadius: 6, background: 'var(--blue-light)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)' }}>
                      <Eye size={13} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail modal */}
      {selected && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 16 }}>
          <div style={{ background: 'white', borderRadius: 12, padding: 24, width: '100%', maxWidth: 460, maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 20px 60px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700 }}>Detail Pengguna</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 20, flexShrink: 0 }}>{selected.avatar}</div>
              <div>
                <p style={{ fontSize: 16, fontWeight: 700 }}>{selected.name}</p>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{selected.email}</p>
                <p style={{ fontSize: 12, color: 'var(--text-light)' }}>{selected.phone}</p>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 16 }}>
              <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '12px 14px', textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Total Pesanan</p>
                <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{selected.totalOrders}</p>
              </div>
              <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '12px 14px', textAlign: 'center' }}>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 4 }}>Total Belanja</p>
                <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--success)' }}>{formatPrice(selected.totalSpent)}</p>
              </div>
            </div>
            <div style={{ background: 'var(--bg)', borderRadius: 8, padding: '12px 14px' }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', marginBottom: 4 }}>Alamat</p>
              <p style={{ fontSize: 13 }}>{selected.address}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

