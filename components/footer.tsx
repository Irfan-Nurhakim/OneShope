import Link from 'next/link';
import { MapPin, Phone, Mail, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    /* Menggunakan 'mt-auto' memastikan footer didorong ke bawah oleh flex-layout */
    <footer style={{ 
      background: 'var(--text)', 
      color: 'rgba(255,255,255,0.8)', 
      fontFamily: "'Work Sans', sans-serif",
      marginTop: 'auto' 
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '48px 16px 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 32, marginBottom: 40 }}>
          
          {/* Brand & Socials */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 0, marginBottom: 12 }}>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 20, color: 'white' }}>One</span>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 20, background: 'var(--yellow)', color: '#1E293B', padding: '1px 5px', borderRadius: 3 }}>Sho</span>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 20, background: 'var(--orange)', color: 'white', padding: '1px 5px', borderRadius: 3 }}>pe</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, marginBottom: 16, opacity: 0.7 }}>Marketplace terpercaya Indonesia. Belanja mudah, cepat, dan aman dari ribuan penjual terpercaya.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[Instagram, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 34, height: 34, borderRadius: 6, background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'var(--blue)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}>
                  <Icon size={16} color="white" />
                </a>
              ))}
            </div>
          </div>

          {/* Bantuan */}
          <div style={{ textAlign: 'center' }}>
            <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: 'white', marginBottom: 14 }}>Bantuan</h4>
            {['Cara Berbelanja', 'Cara Pembayaran', 'Cara Pengiriman', 'Syarat & Ketentuan', 'Kebijakan Privasi', 'FAQ'].map(item => (
              <a key={item} href="#" style={{ display: 'block', fontSize: 13, marginBottom: 8, opacity: 0.7, transition: 'opacity 0.15s', cursor: 'pointer' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.7')}>
                {item}
              </a>
            ))}
          </div>

          {/* Kontak Kami */}
          <div>
            <h4 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700, color: 'white', marginBottom: 14 }}>Kontak Kami</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { Icon: MapPin, text: 'Jl. Sudirman No. 100, Jakarta 10220' },
                { Icon: Phone, text: '+62 800-ONESHOPE' },
                { Icon: Mail, text: 'support@oneshope.id' },
              ].map(({ Icon, text }, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <Icon size={15} color="var(--yellow)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={{ fontSize: 13, opacity: 0.7, lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
