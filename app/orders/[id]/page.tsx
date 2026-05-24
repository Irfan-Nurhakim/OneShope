'use client';
import { use } from 'react';
import Link from 'next/link';
import { ChevronLeft, Package, MapPin, Truck, CheckCircle, Clock, Copy } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { orders, formatPrice, getStatusLabel, getStatusColor } from '@/lib/data';

const statusSteps = [
  { key: 'pending', label: 'Menunggu Pembayaran', icon: Clock },
  { key: 'paid', label: 'Pembayaran Dikonfirmasi', icon: CheckCircle },
  { key: 'processing', label: 'Sedang Dikemas', icon: Package },
  { key: 'shipped', label: 'Dalam Pengiriman', icon: Truck },
  { key: 'delivered', label: 'Pesanan Diterima', icon: CheckCircle },
];

const statusOrder = ['pending', 'paid', 'processing', 'shipped', 'delivered'];

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const order = orders.find(o => o.id === decodeURIComponent(id));

  if (!order) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
        <Navbar />
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 16px', textAlign: 'center' }}>
          <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24 }}>Pesanan tidak ditemukan</h2>
          <Link href="/orders" style={{ color: 'var(--blue)', marginTop: 16, display: 'inline-block' }}>Kembali ke pesanan</Link>
        </div>
      </div>
    );
  }

  const currentStep = statusOrder.indexOf(order.status);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '24px 16px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
          <Link href="/orders" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--blue)', fontSize: 14, fontWeight: 600 }}>
            <ChevronLeft size={18} /> Pesanan Saya
          </Link>
          <span style={{ color: 'var(--text-muted)' }}>/</span>
          <span style={{ fontSize: 14, fontFamily: 'monospace', fontWeight: 700 }}>{order.id}</span>
        </div>

        {/* Status Banner */}
        <div style={{ background: getStatusColor(order.status), borderRadius: 8, padding: '16px 20px', marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4 }}>Status Pesanan</p>
            <p style={{ color: 'white', fontSize: 18, fontWeight: 700, fontFamily: "'Outfit', sans-serif" }}>{getStatusLabel(order.status)}</p>
          </div>
          {order.trackingNumber && (
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, marginBottom: 4 }}>No. Resi</p>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <p style={{ color: 'white', fontSize: 16, fontWeight: 700, fontFamily: 'monospace' }}>{order.trackingNumber}</p>
                <button onClick={() => navigator.clipboard.writeText(order.trackingNumber!)} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer', color: 'white', display: 'flex', alignItems: 'center' }}>
                  <Copy size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Timeline */}
        {order.status !== 'cancelled' && (
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20, marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, marginBottom: 20 }}>Status Pengiriman</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', position: 'relative' }}>
              {/* Progress line */}
              <div style={{ position: 'absolute', top: 16, left: '10%', right: '10%', height: 3, background: 'var(--border)', zIndex: 0 }} />
              <div style={{ position: 'absolute', top: 16, left: '10%', width: `${Math.min(currentStep / (statusSteps.length - 1) * 80, 80)}%`, height: 3, background: 'var(--blue)', zIndex: 1, transition: 'width 0.5s' }} />
              {statusSteps.map((step, i) => {
                const Icon = step.icon;
                const done = i <= currentStep;
                return (
                  <div key={step.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2, width: '20%' }}>
                    <div style={{ width: 34, height: 34, borderRadius: '50%', background: done ? 'var(--blue)' : 'white', border: `3px solid ${done ? 'var(--blue)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}>
                      <Icon size={16} color={done ? 'white' : 'var(--text-muted)'} />
                    </div>
                    <span style={{ fontSize: 11, textAlign: 'center', color: done ? 'var(--blue)' : 'var(--text-muted)', fontWeight: done ? 600 : 400, lineHeight: 1.4 }}>{step.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
          {/* Order items */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg)' }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700 }}>Produk Dipesan</h3>
              </div>
              <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {order.items.map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <img src={item.image} alt={item.productName} style={{ width: 72, height: 72, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{item.productName}</p>
                      <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Qty: {item.qty}</p>
                      <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: 'var(--blue)', marginTop: 4 }}>{formatPrice(item.price)}</p>
                    </div>
                    <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700 }}>{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shipping address */}
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 10, display: 'flex', gap: 8, alignItems: 'center' }}>
                <MapPin size={15} color="var(--blue)" /> Alamat Pengiriman
              </h3>
              <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{order.userName}</p>
              <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6 }}>{order.shippingAddress}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 10, fontSize: 13 }}>
                <Truck size={14} color="var(--text-muted)" />
                <span style={{ color: 'var(--text-muted)' }}>Kurir: <strong style={{ color: 'var(--text)' }}>{order.shippingMethod}</strong></span>
              </div>
            </div>
          </div>

          {/* Payment summary */}
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 16, height: 'fit-content' }}>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 14 }}>Ringkasan Pembayaran</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14, paddingBottom: 14, borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Subtotal produk</span>
                <span style={{ fontWeight: 600 }}>{formatPrice(order.total - order.shippingCost)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Ongkos kirim</span>
                <span style={{ fontWeight: 600 }}>{formatPrice(order.shippingCost)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>Metode bayar</span>
                <span style={{ fontWeight: 600 }}>{order.paymentMethod}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700 }}>Total</span>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 18, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(order.total)}</span>
            </div>
            {order.status === 'delivered' && (
              <button style={{ width: '100%', marginTop: 16, background: 'var(--yellow)', color: 'var(--text)', border: 'none', borderRadius: 6, padding: '10px', fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'opacity 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
                Beri Ulasan Produk
              </button>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}



