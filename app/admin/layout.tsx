'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { LayoutDashboard, Package, ShoppingBag, Users, BarChart3, ChevronRight, Tag, Menu, X, LogOut, ShieldCheck, Settings } from 'lucide-react';
import Navbar from '@/components/navbar';
import { useAdminAuthStore } from '@/lib/admin-auth-store';

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/products', icon: Package, label: 'Produk' },
  { href: '/admin/categories', icon: Tag, label: 'Kategori' },
  { href: '/admin/orders', icon: ShoppingBag, label: 'Pesanan' },
  { href: '/admin/users', icon: Users, label: 'Pengguna' },
  { href: '/admin/reports', icon: BarChart3, label: 'Laporan' },
  { href: '/admin/settings', icon: Settings, label: 'Pengaturan' },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, isAdminLoggedIn, adminLogout } = useAdminAuthStore();

  // Redirect to login if not authenticated (skip for the login page itself)
  useEffect(() => {
    if (!isAdminLoggedIn && pathname !== '/admin/login') {
      router.replace('/admin/login');
    }
  }, [isAdminLoggedIn, pathname, router]);

  // Show nothing while redirecting
  if (!isAdminLoggedIn && pathname !== '/admin/login') return null;

  // Let the login page render without the admin layout
  if (pathname === '/admin/login') return <>{children}</>;

  const handleLogout = () => {
    adminLogout();
    router.push('/admin/login');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', fontFamily: "'Work Sans', sans-serif" }}>
      <Navbar />

      {/* Mobile sidebar toggle */}
      <div className="responsive-show-mobile" style={{ padding: '12px 16px', background: 'white', borderBottom: '1px solid var(--border)', display: 'none' }}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 6, padding: '8px 14px', fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif" }}>
          {sidebarOpen ? <X size={15} /> : <Menu size={15} />}
          Menu Admin
        </button>
      </div>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <div className="responsive-show-mobile" style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '8px 0', display: 'none' }}>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}
                onClick={() => setSidebarOpen(false)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', color: isActive ? 'var(--blue)' : 'var(--text)', background: isActive ? 'var(--blue-light)' : 'transparent', fontWeight: isActive ? 700 : 400, fontSize: 14, borderLeft: `3px solid ${isActive ? 'var(--blue)' : 'transparent'}` }}>
                <Icon size={16} />{item.label}
              </Link>
            );
          })}
          <button onClick={handleLogout}
            style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 20px', color: 'var(--error)', background: 'none', border: 'none', width: '100%', fontSize: 14, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", borderTop: '1px solid var(--border)', marginTop: 4 }}>
            <LogOut size={16} /> Keluar Admin
          </button>
        </div>
      )}

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '24px 16px' }} className="responsive-admin-layout">
        {/* Sidebar desktop */}
        <div className="responsive-sidebar responsive-hide-mobile" style={{ width: 220, flexShrink: 0 }}>
          <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden', position: 'sticky', top: 80 }}>
            {/* Admin header */}
            <div style={{ padding: '14px 16px', background: 'var(--blue)', color: 'white' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                <ShieldCheck size={14} color="rgba(255,255,255,0.8)" />
                <span style={{ fontSize: 11, opacity: 0.8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{admin?.role}</span>
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: 15, fontWeight: 700 }}>{admin?.name}</div>
              <div style={{ fontSize: 11, opacity: 0.7, marginTop: 1 }}>{admin?.email}</div>
            </div>

            {/* Nav items */}
            <nav style={{ padding: '8px 0' }}>
              {navItems.map(item => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 16px', color: isActive ? 'var(--blue)' : 'var(--text)', background: isActive ? 'var(--blue-light)' : 'transparent', fontWeight: isActive ? 700 : 400, fontSize: 14, borderLeft: `3px solid ${isActive ? 'var(--blue)' : 'transparent'}`, transition: 'all 0.15s' }}
                    onMouseEnter={e => !isActive && (e.currentTarget.style.background = 'var(--bg)')}
                    onMouseLeave={e => !isActive && (e.currentTarget.style.background = 'transparent')}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Icon size={16} />
                      {item.label}
                    </div>
                    {isActive && <ChevronRight size={14} />}
                  </Link>
                );
              })}
            </nav>

            {/* Logout */}
            <div style={{ padding: '8px 0', borderTop: '1px solid var(--border)' }}>
              <button onClick={handleLogout}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', color: 'var(--error)', background: 'none', border: 'none', width: '100%', fontSize: 14, cursor: 'pointer', fontFamily: "'Work Sans', sans-serif", transition: 'background 0.15s' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--error-light)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                <LogOut size={15} /> Keluar Admin
              </button>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, minWidth: 0 }}>{children}</div>
      </div>
    </div>
  );
}



