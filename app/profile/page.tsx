'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Edit2, Save, X, Package, Settings, ShieldCheck, Phone, MapPin, Mail, LogOut, Camera } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { useAuthStore } from '@/lib/auth-store';
import { orders, formatPrice, getStatusLabel, getStatusColor } from '@/lib/data';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoggedIn, logout, updateProfile } = useAuthStore();
  const [activeTab, setActiveTab] = useState('info');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/auth/login');
    }
  }, [isLoggedIn, router]);

  if (!isLoggedIn || !user) return null;

  const handleSave = () => {
    updateProfile({ name: form.name, phone: form.phone, address: form.address });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 8,
    padding: '10px 12px', fontSize: 14, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)'
  };

  const tabs = [
    { id: 'info', label: 'Informasi Akun', icon: User },
    { id: 'orders', label: 'Riwayat Pesanan', icon: Package },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '24px 16px' }}>

        {/* Profile header */}
        <div style={{ background: 'linear-gradient(135deg, var(--blue-dark), var(--blue))', borderRadius: 12, padding: '28px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          {/* Avatar */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--yellow)', color: 'var(--blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontSize: 28, fontWeight: 800, border: '3px solid rgba(255,255,255,0.3)' }}>
              {user.avatar}
            </div>
            <button style={{ position: 'absolute', bottom: 0, right: 0, width: 24, height: 24, borderRadius: '50%', background: 'white', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--blue)' }}>
              <Camera size={12} />
            </button>
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, color: 'white', marginBottom: 4 }}>{user.name}</h1>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.75)', marginBottom: 2 }}>{user.email}</p>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)' }}>Bergabung sejak {new Date(user.joinDate).toLocaleDateString('id-ID', { year: 'numeric', month: 'long' })}</p>
          </div>
          <button onClick={() => { logout(); router.push('/'); }}
            style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none', borderRadius: 8, padding: '8px 14px', fontSize: 13, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", flexShrink: 0 }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.25)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.15)')}>
            <LogOut size={14} /> Keluar
          </button>
        </div>

        <div className="responsive-grid-2" style={{ gap: 20 }}>
          {/* Tabs sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0, background: 'white', border: '1px solid var(--border)', borderRadius: 10, overflow: 'hidden', alignSelf: 'flex-start' }}>
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 18px', color: activeTab === tab.id ? 'var(--blue)' : 'var(--text)', background: activeTab === tab.id ? 'var(--blue-light)' : 'white', fontWeight: activeTab === tab.id ? 700 : 400, fontSize: 14, cursor: 'pointer', border: 'none', fontFamily: "'Work Sans', sans-serif", borderLeft: `3px solid ${activeTab === tab.id ? 'var(--blue)' : 'transparent'}`, transition: 'all 0.15s', textAlign: 'left', width: '100%' }}
                  onMouseEnter={e => activeTab !== tab.id && (e.currentTarget.style.background = 'var(--bg)')}
                  onMouseLeave={e => activeTab !== tab.id && (e.currentTarget.style.background = 'white')}>
                  <Icon size={16} /> {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div style={{ minWidth: 0 }}>
            {/* Info Tab */}
            {activeTab === 'info' && (
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: 20 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700 }}>Informasi Akun</h2>
                  {!editing ? (
                    <button onClick={() => {
                      setForm({ name: user.name, phone: user.phone || '', address: user.address || '' });
                      setEditing(true);
                    }}
                      style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--blue-light)', color: 'var(--blue)', border: 'none', borderRadius: 6, padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
                      <Edit2 size={13} /> Edit Profil
                    </button>
                  ) : (
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button onClick={() => { setEditing(false); setForm({ name: user.name, phone: user.phone || '', address: user.address || '' }); }}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'white', color: 'var(--text-muted)', border: '1px solid var(--border)', borderRadius: 6, padding: '7px 12px', fontSize: 13, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
                        <X size={13} /> Batal
                      </button>
                      <button onClick={handleSave}
                        style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'var(--success)', color: 'white', border: 'none', borderRadius: 6, padding: '7px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
                        <Save size={13} /> Simpan
                      </button>
                    </div>
                  )}
                </div>

                {saved && (
                  <div style={{ background: 'var(--success-light)', border: '1px solid var(--success)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <ShieldCheck size={15} /> Profil berhasil diperbarui!
                  </div>
                )}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Name */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><User size={16} color="var(--blue)" /></div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>Nama Lengkap</p>
                      {editing ? (
                        <input style={inputStyle} value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
                      ) : (
                        <p style={{ fontSize: 15, fontWeight: 600 }}>{user.name}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Mail size={16} color="var(--blue)" /></div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>Email</p>
                      <p style={{ fontSize: 15, fontWeight: 600 }}>{user.email}</p>
                      <p style={{ fontSize: 11, color: 'var(--text-light)', marginTop: 2 }}>Email tidak dapat diubah</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, paddingBottom: 16, borderBottom: '1px solid var(--border)' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><Phone size={16} color="var(--blue)" /></div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>Nomor HP</p>
                      {editing ? (
                        <input style={inputStyle} placeholder="08xxxxxxxxxx" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
                      ) : (
                        <p style={{ fontSize: 15, fontWeight: 600, color: user.phone ? 'var(--text)' : 'var(--text-muted)' }}>{user.phone || 'Belum ditambahkan'}</p>
                      )}
                    </div>
                  </div>

                  {/* Address */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><MapPin size={16} color="var(--blue)" /></div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4, fontWeight: 600 }}>Alamat</p>
                      {editing ? (
                        <textarea style={{ ...inputStyle, height: 72, resize: 'vertical' }} placeholder="Masukkan alamat lengkap" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
                      ) : (
                        <p style={{ fontSize: 15, fontWeight: 600, color: user.address ? 'var(--text)' : 'var(--text-muted)', lineHeight: 1.5 }}>{user.address || 'Belum ditambahkan'}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: 20 }}>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Riwayat Pesanan</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {orders.slice(0, 5).map(order => (
                    <Link key={order.id} href={`/orders/${order.id}`}
                      style={{ display: 'block', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px', transition: 'all 0.15s' }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--blue)')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{order.id}</span>
                        <span style={{ fontSize: 11, background: `${getStatusColor(order.status)}15`, color: getStatusColor(order.status), padding: '2px 10px', borderRadius: 20, fontWeight: 700 }}>{getStatusLabel(order.status)}</span>
                      </div>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{order.items.length} produk &bull; {new Date(order.createdAt).toLocaleDateString('id-ID')}</p>
                      <p style={{ fontSize: 14, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(order.total)}</p>
                    </Link>
                  ))}
                </div>
                <Link href="/orders" style={{ display: 'block', textAlign: 'center', marginTop: 14, color: 'var(--blue)', fontSize: 13, fontWeight: 600 }}>Lihat semua pesanan &rarr;</Link>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 10, padding: 20 }}>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 16 }}>Pengaturan</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0, border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
                  {[
                    { label: 'Notifikasi Email', desc: 'Terima email promo dan update pesanan', checked: true },
                    { label: 'Notifikasi Push', desc: 'Notifikasi di browser', checked: false },
                    { label: 'Newsletter', desc: 'Tips belanja dan penawaran eksklusif', checked: true },
                  ].map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 16px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
                      <div>
                        <p style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
                      </div>
                      <div style={{ width: 44, height: 24, borderRadius: 12, background: item.checked ? 'var(--blue)' : 'var(--border)', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
                        <div style={{ position: 'absolute', top: 3, left: item.checked ? 23 : 3, width: 18, height: 18, borderRadius: '50%', background: 'white', transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => { logout(); router.push('/'); }}
                  style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--error-light)', color: 'var(--error)', border: '1px solid var(--error)', borderRadius: 8, padding: '10px 16px', fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", marginTop: 20 }}>
                  <LogOut size={15} /> Keluar dari Akun
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

