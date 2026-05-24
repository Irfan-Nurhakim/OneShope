'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useAdminAuthStore } from '@/lib/admin-auth-store';

export default function AdminLoginPage() {
  const router = useRouter();
  const { adminLogin } = useAdminAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = adminLogin(form.email, form.password);
    setLoading(false);
    if (result.success) {
      router.push('/admin');
    } else {
      setError(result.message);
    }
  };

  const inputStyle = {
    width: '100%',
    border: '1px solid rgba(255,255,255,0.2)',
    borderRadius: 8,
    padding: '12px 14px',
    fontSize: 14,
    fontFamily: "'Work Sans', sans-serif",
    outline: 'none',
    background: 'rgba(255,255,255,0.08)',
    color: 'white',
    transition: 'border-color 0.2s',
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
      fontFamily: "'Work Sans', sans-serif",
      position: 'relative',
    }}>
      {/* Background pattern */}
      <div style={{
        position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none',
        backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(37,99,235,0.15) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(245,184,0,0.08) 0%, transparent 50%)',
      }} />

      {/* Back link */}
      <Link href="/" style={{
        position: 'absolute', top: 20, left: 20,
        display: 'flex', alignItems: 'center', gap: 6,
        color: 'rgba(255,255,255,0.5)', fontSize: 13, transition: 'color 0.15s',
      }}
        onMouseEnter={e => (e.currentTarget.style.color = 'white')}
        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
        <ArrowLeft size={14} /> Kembali ke Toko
      </Link>

      <div style={{
        background: 'rgba(255,255,255,0.05)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.12)',
        borderRadius: 16,
        padding: 36,
        width: '100%',
        maxWidth: 400,
        boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
      }}>
        {/* Logo + Shield */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 14,
            background: 'linear-gradient(135deg, var(--blue), var(--blue-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px', boxShadow: '0 8px 24px rgba(37,99,235,0.4)',
          }}>
            <ShieldCheck size={28} color="white" />
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 800, color: 'white', marginBottom: 4 }}>Admin Panel</h1>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>Masuk sebagai administrator</p>
        </div>

        {/* Credentials hint */}
        <div style={{
          background: 'rgba(37,99,235,0.15)',
          border: '1px solid rgba(37,99,235,0.3)',
          borderRadius: 8, padding: '10px 14px', marginBottom: 20,
          fontSize: 12, color: 'rgba(255,255,255,0.7)', lineHeight: 1.6,
        }}>
          <strong style={{ color: 'rgba(255,255,255,0.9)' }}>Demo Admin:</strong><br />
          Email: <code style={{ color: '#93C5FD' }}>admin@oneshope.id</code> &nbsp;|&nbsp;
          Password: <code style={{ color: '#93C5FD' }}>admin123</code>
        </div>

        {error && (
          <div style={{
            background: 'rgba(220,38,38,0.15)',
            border: '1px solid rgba(220,38,38,0.4)',
            borderRadius: 8, padding: '10px 14px', marginBottom: 16,
            fontSize: 13, color: '#FCA5A5',
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Email */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: 6 }}>Email Admin</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="rgba(255,255,255,0.4)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  type="email" required
                  style={{ ...inputStyle, paddingLeft: 38 }}
                  placeholder="admin@oneshope.id"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={e => (e.target.style.borderColor = 'rgba(37,99,235,0.7)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.2)')}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="rgba(255,255,255,0.4)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input
                  type={showPass ? 'text' : 'password'} required
                  style={{ ...inputStyle, paddingLeft: 38, paddingRight: 42 }}
                  placeholder="Password admin"
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  onFocus={e => (e.target.style.borderColor = 'rgba(37,99,235,0.7)')}
                  onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.2)')}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} style={{
                  position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'rgba(255,255,255,0.4)', padding: 2,
                }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              style={{
                background: loading ? 'rgba(37,99,235,0.5)' : 'var(--blue)',
                color: 'white', border: 'none', borderRadius: 8,
                padding: '13px', fontSize: 15, fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Work Sans', sans-serif",
                transition: 'opacity 0.2s', marginTop: 4,
                boxShadow: loading ? 'none' : '0 4px 16px rgba(37,99,235,0.4)',
              }}
              onMouseEnter={e => !loading && (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              {loading ? 'Memverifikasi...' : 'Masuk ke Panel Admin'}
            </button>
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>
          Akses terbatas untuk administrator OneShope
        </p>
      </div>
    </div>
  );
}

