'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CreditCard, Wallet, Building2, CheckCircle, ChevronRight, Lock, Shield } from 'lucide-react';
import Navbar from '@/components/navbar';
import { formatPrice, paymentMethods } from '@/lib/data';
import { useCartStore } from '@/lib/store';

export default function PaymentPage() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCartStore();
  
  // State untuk data checkout, default null untuk mencegah hydration error
  const [checkoutData, setCheckoutData] = useState<{ 
    courierName: string; 
    shippingCost: number; 
    total: number; 
  } | null>(null);

  // Ambil data sessionStorage secara aman HANYA di sisi client (browser)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const data = sessionStorage.getItem('checkout');
      if (data) {
        try {
          setCheckoutData(JSON.parse(data));
        } catch (error) {
          console.error("Gagal membaca data checkout:", error);
        }
      }
    }
  }, []);

  // Kalkulasi harga secara reaktif
  const subtotal = totalPrice();
  const shippingCost = checkoutData?.shippingCost || 20000; // default 20rb jika data belum termuat
  const total = subtotal + shippingCost;

  // Inisialisasi state metode pembayaran secara aman
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0]?.id || '');
  const [processing, setProcessing] = useState(false);
  const [cardNum, setCardNum] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Menemukan data objek metode pembayaran terpilih (Aman dari properti undefined)
  const method = paymentMethods.find(m => m.id === selectedMethod);
  
  // Pengelompokan metode pembayaran
  const methodsByType: Record<string, typeof paymentMethods> = {
    transfer: paymentMethods.filter(m => m.type === 'transfer'),
    ewallet: paymentMethods.filter(m => m.type === 'ewallet'),
    card: paymentMethods.filter(m => m.type === 'card'),
  };

  const handlePay = async () => {
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2500)); // Simulasi proses pembayaran
    clearCart();
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('checkout');
    }
    router.push('/payment/success');
  };

  const iconFor = (type: string) => {
    if (type === 'transfer') return <Building2 size={18} />;
    if (type === 'ewallet') return <Wallet size={18} />;
    return <CreditCard size={18} />;
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />
      
      {/* Progress Steps */}
      <div style={{ background: 'white', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
          {['Keranjang', 'Checkout', 'Pembayaran', 'Selesai'].map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: '50%', background: i === 2 ? 'var(--blue)' : i < 2 ? 'var(--success)' : 'var(--border)', color: i <= 2 ? 'white' : 'var(--text-muted)', fontSize: 11, fontWeight: 700 }}>
                {i < 2 ? <CheckCircle size={14} /> : i + 1}
              </span>
              <span style={{ fontWeight: i === 2 ? 700 : 400, color: i === 2 ? 'var(--blue)' : i < 2 ? 'var(--success)' : 'var(--text-muted)' }}>
                {step}
              </span>
              {i < 3 && <ChevronRight size={14} color="var(--text-muted)" />}
            </div>
          ))}
        </div>
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }}>
        <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 20 }}>Pilih Metode Pembayaran</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 20 }}>
          
          {/* Sisi Kiri: Opsi Metode Pembayaran */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {Object.entries({ transfer: 'Transfer Bank', ewallet: 'E-Wallet', card: 'Kartu Kredit / Debit' }).map(([type, label]) => (
              <div key={type} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20 }}>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 14, fontWeight: 700, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-muted)' }}>
                  {iconFor(type)} {label}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {methodsByType[type]?.map(m => (
                    <label key={m.id}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 14px', border: `2px solid ${selectedMethod === m.id ? 'var(--blue)' : 'var(--border)'}`, borderRadius: 8, cursor: 'pointer', background: selectedMethod === m.id ? 'var(--blue-light)' : 'white', transition: 'all 0.15s' }}>
                      <input type="radio" name="payment" value={m.id} checked={selectedMethod === m.id} onChange={() => setSelectedMethod(m.id)} style={{ accentColor: 'var(--blue)' }} />
                      <span style={{ fontSize: 14, fontWeight: selectedMethod === m.id ? 700 : 500 }}>{m.name}</span>
                    </label>
                  ))}
                </div>

                {/* Form Kartu Kredit */}
                {type === 'card' && selectedMethod === 'visa' && (
                  <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 5 }}>Nomor Kartu</label>
                      <input value={cardNum} onChange={e => setCardNum(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())} maxLength={19}
                        placeholder="0000 0000 0000 0000" style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 12px', fontSize: 14, fontFamily: "'Work Sans', sans-serif", outline: 'none' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 5 }}>Masa Berlaku</label>
                      <input value={cardExp} onChange={e => setCardExp(e.target.value)} maxLength={5} placeholder="MM/YY"
                        style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 12px', fontSize: 14, fontFamily: "'Work Sans', sans-serif", outline: 'none' }} />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 12, fontWeight: 500, marginBottom: 5 }}>CVV</label>
                      <input value={cardCvv} onChange={e => setCardCvv(e.target.value)} maxLength={3} placeholder="000" type="password"
                        style={{ width: '100%', border: '1px solid var(--border)', borderRadius: 6, padding: '10px 12px', fontSize: 14, fontFamily: "'Work Sans', sans-serif", outline: 'none' }} />
                    </div>
                  </div>
                )}

                {/* Detail Rekening Bank */}
                {type === 'transfer' && (selectedMethod === 'bca' || selectedMethod === 'mandiri') && (
                  <div style={{ marginTop: 14, background: 'var(--blue-light)', border: '1px solid var(--blue)', borderRadius: 8, padding: 14 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--blue)', marginBottom: 6 }}>Rekening Transfer:</p>
                    <p style={{ fontSize: 14, fontWeight: 700 }}>{selectedMethod === 'bca' ? 'BCA' : 'Mandiri'}: <span style={{ fontFamily: 'monospace', fontSize: 16 }}>{selectedMethod === 'bca' ? '1234 5678 90' : '0987 6543 21'}</span></p>
                    <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 4 }}>a.n. PT OneShope Indonesia</p>
                    <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>Pesanan akan dikonfirmasi otomatis setelah pembayaran diterima.</p>
                  </div>
                )}
              </div>
            ))}

            {/* Badges */}
            <div style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 8, padding: 14, display: 'flex', gap: 20, justifyContent: 'center' }}>
              {[<><Lock size={14} /> SSL Secured</>, <><Shield size={14} /> 3D Secure</>, <><CheckCircle size={14} /> Guaranteed Safe</>].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text-muted)' }}>{item}</div>
              ))}
            </div>
          </div>

          {/* Sisi Kanan: Ringkasan & Total Tagihan */}
          <div>
            <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, padding: 20, position: 'sticky', top: 80 }}>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 16, fontWeight: 700, marginBottom: 16 }}>Detail Pembayaran</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 16 }}>
                {items.map(item => (
                  <div key={item.productId} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <img src={item.image} alt={item.name} style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: 4, border: '1px solid var(--border)' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.name} x{item.qty}</p>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>{formatPrice(item.price * item.qty)}</span>
                  </div>
                ))}
              </div>
              
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Subtotal</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
                  <span style={{ color: 'var(--text-muted)' }}>Ongkos kirim</span>
                  <span style={{ fontWeight: 600 }}>{formatPrice(shippingCost)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, paddingTop: 8, borderTop: '2px solid var(--border)' }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700 }}>Total Bayar</span>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 800, color: 'var(--blue)' }}>{formatPrice(total)}</span>
                </div>
              </div>
              
              <div style={{ marginTop: 16, padding: 12, background: 'var(--bg)', borderRadius: 6, marginBottom: 16 }}>
                <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>Metode: <strong style={{ color: 'var(--text)' }}>{method?.name || 'Belum dipilih'}</strong></p>
              </div>
              
              <button onClick={handlePay} disabled={processing}
                style={{ width: '100%', background: processing ? 'var(--text-muted)' : 'var(--orange)', color: 'white', border: 'none', borderRadius: 8, padding: '14px', fontSize: 15, fontWeight: 700, cursor: processing ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                {processing ? (
                  <><span style={{ width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)', borderTop: '2px solid white', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} /> Memproses...</>
                ) : (
                  <><Lock size={16} /> Bayar Sekarang {formatPrice(total)}</>
                )}
              </button>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
