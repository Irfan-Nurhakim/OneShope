'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, Search, User, Menu, X, ChevronDown, LogOut } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useCartStore } from '@/lib/store';
import { useAuthStore } from '@/lib/auth-store';
import { useHomepageStore } from '@/lib/homepage-store'; // Ditambahkan agar content.accentColor terbaca

const categories = [
  { id: 'elektronik', name: 'Elektronik' },
  { id: 'fashion', name: 'Fashion' },
  { id: 'rumah-dapur', name: 'Rumah & Dapur' },
  { id: 'olahraga', name: 'Olahraga' },
  { id: 'kecantikan', name: 'Kecantikan' },
  { id: 'mainan', name: 'Mainan' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const { user, isLoggedIn, logout } = useAuthStore();
  const { content } = useHomepageStore(); // Mengambil data tema warna dinamis (seperti content.accentColor)
  const userMenuRef = useRef<HTMLDivElement>(null);

  const isAdmin = pathname.startsWith('/admin');

  // Close menus on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.push(`/products?search=${encodeURIComponent(search.trim())}`);
    }
  };

  const handleLogout = () => {
    logout();
    setUserMenuOpen(false);
    router.push('/');
  };

  return (
    <nav style={{ background: 'var(--blue)', fontFamily: "'Work Sans', sans-serif" }} className="sticky top-0 z-50">
      {/* Top bar */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 72 }}>

          {/* Mobile menu button */}
          <button
            className="responsive-show-mobile"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: 'none', border: 'none', color: 'white', padding: 4, display: 'none' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 0, flexShrink: 0 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: 'white' }}>One</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, background: 'var(--yellow)', color: 'var(--blue-dark)', padding: '2px 6px', borderRadius: 4 }}>Sho</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, background: 'var(--orange)', color: 'white', padding: '2px 6px', borderRadius: 4 }}>pe</span>
          </Link>

          {/* Search Bar - Latar Putih & Tombol Kontras Dinamis */}
          <form onSubmit={handleSearch} style={{ display: 'flex', alignItems: 'center', background: 'white', borderRadius: 10, overflow: 'hidden', marginLeft: 24, flex: 1, maxWidth: 600 }} className="responsive-hide-mobile">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk favoritmu..."
              style={{ width: '100%', padding: '10px 16px', border: 'none', fontSize: 14, fontFamily: "'Work Sans', sans-serif", outline: 'none', background: 'white', color: '#1E293B' }}
            />
            <button
              type="submit"
              style={{ background: content.accentColor || 'var(--orange)', border: 'none', padding: '0 24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 14, flexShrink: 0, alignSelf: 'stretch' }}
            >
              <Search size={16} style={{ marginRight: 6 }} /> Cari
            </button>
          </form>

          {/* Spacer */}
          {isAdmin && <div style={{ flex: 1 }} />}

          {/* Right side actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginLeft: 'auto' }}>
            {/* Cart */}
            {!isAdmin && (
              <Link href="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', width: 44, height: 44, borderRadius: 10, background: 'rgba(255,255,255,0.15)', color: 'white', flexShrink: 0 }}>
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                  <span style={{ position: 'absolute', top: -4, right: -4, background: 'var(--orange)', color: 'white', borderRadius: '50%', width: 20, height: 20, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </Link>
            )}

            {/* Auth button / user avatar */}
            {isLoggedIn && user ? (
              <div ref={userMenuRef} style={{ position: 'relative' }}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.15)', border: 'none', borderRadius: 10, padding: '8px 14px', color: 'white', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}
                >
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--yellow)', color: 'var(--blue-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 12, flexShrink: 0 }}>
                    {user.avatar}
                  </div>
                  <span className="responsive-hide-mobile">{user.name.split(' ')[0]}</span>
                  <ChevronDown size={16} />
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div style={{ position: 'absolute', top: 'calc(100% + 8px)', right: 0, background: 'white', border: '1px solid var(--border)', borderRadius: 8, minWidth: 200, boxShadow: '0 8px 24px rgba(0,0,0,0.12)', zIndex: 200, overflow: 'hidden' }}>
                    <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'rgba(0,0,0,0.02)' }}>
                      <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)' }}>{user.name}</p>
                      <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{user.email}</p>
                    </div>
                    <Link href="/profile" onClick={() => setUserMenuOpen(false)}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--text)', fontSize: 13 }}>
                      <User size={15} /> Profil Saya
                    </Link>
                    <Link href="/orders" onClick={() => setUserMenuOpen(false)}
                      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--text)', fontSize: 13 }}>
                      <User size={15} /> Pesanan Saya
                    </Link>
                    <div style={{ borderTop: '1px solid var(--border)' }}>
                      <button onClick={handleLogout}
                        style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--error)', fontSize: 13, background: 'none', border: 'none', width: '100%', cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
                        <LogOut size={15} /> Keluar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/auth/login"
                style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'white', color: 'var(--blue)', borderRadius: 10, padding: '8px 18px', fontSize: 14, fontWeight: 700, flexShrink: 0, whiteSpace: 'nowrap' }}>
                <User size={18} /> Masuk
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <div style={{ background: 'var(--blue-dark)', padding: '8px 16px 16px' }}>
          <Link href="/" onClick={() => setMobileOpen(false)} style={{ display: 'block', padding: '10px 0', color: 'white', fontSize: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Beranda</Link>
          <Link href="/products" onClick={() => setMobileOpen(false)} style={{ display: 'block', padding: '10px 0', color: 'white', fontSize: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Semua Produk</Link>
          {categories.map(cat => (
            <Link key={cat.id} href={`/products?category=${cat.id}`} onClick={() => setMobileOpen(false)}
              style={{ display: 'block', padding: '8px 16px', color: 'rgba(255,255,255,0.75)', fontSize: 13, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {cat.name}
            </Link>
          ))}
          <Link href="/orders" onClick={() => setMobileOpen(false)} style={{ display: 'block', padding: '10px 0', color: 'white', fontSize: 14, borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Pesanan Saya</Link>
          {!isLoggedIn && (
            <Link href="/auth/login" onClick={() => setMobileOpen(false)}
              style={{ display: 'block', marginTop: 12, background: 'white', color: 'var(--blue)', borderRadius: 6, padding: '10px 16px', fontSize: 14, fontWeight: 700, textAlign: 'center' }}>
              Masuk / Daftar
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
