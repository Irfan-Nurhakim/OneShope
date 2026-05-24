'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle, Package, Home } from 'lucide-react';
import Navbar from '@/components/navbar';

export default function PaymentSuccessPage() {
  const [orderId] = useState(() => 'ORD-2025-' + Math.floor(Math.random() * 900 + 100));

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      <div style={{ maxWidth: 540, margin: '64px auto', padding: '0 16px', textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--success-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <CheckCircle size={44} color="var(--success)" />
        </div>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Pembayaran Berhasil!</h1>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.6 }}>
          Terima kasih! Pesananmu sedang diproses. Kamu akan mendapat notifikasi pengiriman segera.
        </p>
        <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20, marginBottom: 24 }}>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>Nomor Pesanan</p>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{orderId}</p>
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/orders"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', borderRadius: 8, padding: '12px 24px', fontWeight: 700, fontSize: 14 }}>
            <Package size={16} /> Lihat Pesanan
          </Link>
          <Link href="/"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'white', color: 'var(--text)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 24px', fontWeight: 600, fontSize: 14 }}>
            <Home size={16} /> Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}

