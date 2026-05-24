'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MapPin, Truck, ChevronRight } from 'lucide-react';
import Navbar from '@/components/navbar';
import { formatPrice, couriers } from '@/lib/data';
import { useCartStore } from '@/lib/store';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCartStore();
  const [selectedCourier, setSelectedCourier] = useState(couriers[0].id);
  const [form, setForm] = useState({
    name: '', phone: '', address: '', city: '', province: '', zip: '', notes: ''
  });

  const subtotal = totalPrice();
  const courier = couriers.find(c => c.id === selectedCourier)!;
  const total = subtotal + courier.price;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) return;
    localStorage.setItem('checkoutData', JSON.stringify({ form, courier, subtotal, total }));
    router.push('/payment');
  };

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 6,
    padding: '10px 12px', fontSize: 13, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)'
  };

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          <span style={{ color: 'var(--blue)', cursor: 'pointer' }} onClick={() => router.push('/cart')}>Keranjang</span>
          <ChevronRight size={14} />
          <span style={{ fontWeight: 700 }}>Alamat Pengiriman</span>
          <ChevronRight size={14} />
          <span>Pembayaran</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="responsive-grid-2">
            {/* Left: Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Shipping Address */}
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <MapPin size={16} color="var(--blue)" /> Alamat Pengiriman
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Nama Lengkap *</label>
                    <input style={inputStyle} placeholder="Nama penerima" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>No. HP *</label>
                    <input style={inputStyle} placeholder="08xxxxxxxxxx" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required />
                  </div>
                </div>
                <div style={{ marginBottom: 12 }}>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Alamat Lengkap *</label>
                  <textarea style={{ ...inputStyle, height: 80, resize: 'vertical' }} placeholder="Nama jalan, nomor rumah, RT/RW" value={form.address} onChange={e => setForm({...form, address: e.target.value})} required />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 12 }}>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Kota</label>
                    <input style={inputStyle} placeholder="Jakarta" value={form.city} onChange={e => setForm({...form, city: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Provinsi</label>
                    <input style={inputStyle} placeholder="DKI Jakarta" value={form.province} onChange={e => setForm({...form, province: e.target.value})} />
                  </div>
                  <div>
                    <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Kode Pos</label>
                    <input style={inputStyle} placeholder="10220" value={form.zip} onChange={e => setForm({...form, zip: e.target.value})} />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', display: 'block', marginBottom: 4 }}>Catatan (opsional)</label>
                  <input style={inputStyle} placeholder="Paket jangan dilipat, dll" value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} />
                </div>
              </div>

              {/* Courier */}
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Truck size={16} color="var(--blue)" /> Pilih Kurir
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {couriers.map(c => (
                    <label key={c.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', border: `2px solid ${selectedCourier === c.id ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 8, cursor: 'pointer', background: selectedCourier === c.id ? 'var(--blue-light)' : 'white', transition: 'all 0.15s' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <input type="radio" name="courier" value={c.id} checked={selectedCourier === c.id} onChange={() => setSelectedCourier(c.id)} style={{ display: 'none' }} />
                        <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${selectedCourier === c.id ? 'var(--blue)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          {selectedCourier === c.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--blue)' }} />}
                        </div>
                        <div>
                          <p style={{ fontSize: 14, fontWeight: 600 }}>{c.name}</p>
                          <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Estimasi {c.days}</p>
                        </div>
                      </div>
                      <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--blue)' }}>{formatPrice(c.price)}</p>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20, position: 'sticky', top: 80 }}>
                <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Ringkasan Pesanan</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16, maxHeight: 240, overflowY: 'auto' }}>
                  {items.map(item => (
                    <div key={item.productId} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                      <img src={item.image} alt={item.name} style={{ width: 44, height: 44, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }} />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name}</p>
                        <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{item.qty}x {formatPrice(item.price)}</p>
                      </div>
                      <p style={{ fontSize: 13, fontWeight: 700, flexShrink: 0 }}>{formatPrice(item.price * item.qty)}</p>
                    </div>
                  ))}
                </div>
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-muted)' }}>
                    <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--text-muted)' }}>
                    <span>Ongkir ({courier.name})</span><span>{formatPrice(courier.price)}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, color: 'var(--blue)', borderTop: '1px solid var(--border)', paddingTop: 10, marginTop: 4 }}>
                    <span>Total</span><span>{formatPrice(total)}</span>
                  </div>
                </div>
                <button type="submit"
                  style={{ width: '100%', background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '14px', fontSize: 14, fontWeight: 700, cursor: 'pointer', marginTop: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontFamily: "'Work Sans', sans-serif" }}>
                  Lanjut ke Pembayaran <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

