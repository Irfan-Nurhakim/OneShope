'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Mail, Lock, User, CheckCircle } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuthStore();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const passwordStrength = (pw: string) => {
    if (pw.length === 0) return { level: 0, label: '', color: '' };
    if (pw.length < 6) return { level: 1, label: 'Lemah', color: 'var(--error)' };
    if (pw.length < 10) return { level: 2, label: 'Sedang', color: 'var(--yellow)' };
    return { level: 3, label: 'Kuat', color: 'var(--success)' };
  };

  const strength = passwordStrength(form.password);

  const validate = () => {
    if (!form.name.trim() || form.name.trim().length < 2) return 'Nama minimal 2 karakter';
    if (!form.email.includes('@')) return 'Email tidak valid';
    if (form.password.length < 6) return 'Password minimal 6 karakter';
    if (form.password !== form.confirmPassword) return 'Password tidak cocok';
    return '';
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { setError(err); return; }
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = register(form.name.trim(), form.email, form.password);
    setLoading(false);
    if (result.success) {
      router.push('/profile');
    } else {
      setError(result.message);
    }
  };

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 8,
    padding: '12px 14px', fontSize: 14, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)',
    transition: 'border-color 0.2s'
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--blue-dark) 0%, var(--blue) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16, fontFamily: "'Work Sans', sans-serif" }}>
      <div style={{ background: 'white', borderRadius: 16, padding: 36, width: '100%', maxWidth: 440, boxShadow: '0 24px 64px rgba(0,0,0,0.2)' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 0, marginBottom: 8 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 26, color: 'var(--text)' }}>One</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 26, background: 'var(--yellow)', color: 'var(--blue-dark)', padding: '2px 7px', borderRadius: 5 }}>Sho</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 26, background: 'var(--orange)', color: 'white', padding: '2px 7px', borderRadius: 5 }}>pe</span>
          </Link>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 4, marginTop: 8 }}>Buat Akun Baru</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Daftar gratis dan mulai belanja!</p>
        </div>

        {error && (
          <div style={{ background: 'var(--error-light)', border: '1px solid var(--error)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--error)' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Name */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Nama Lengkap</label>
              <div style={{ position: 'relative' }}>
                <User size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input type="text" required style={{ ...inputStyle, paddingLeft: 38 }}
                  placeholder="Nama lengkapmu" value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
              </div>
            </div>

            {/* Email */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Email</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input type="email" required style={{ ...inputStyle, paddingLeft: 38 }}
                  placeholder="email@contoh.com" value={form.email}
                  onChange={e => setForm({...form, email: e.target.value})}
                  onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
              </div>
            </div>

            {/* Password */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input type={showPass ? 'text' : 'password'} required style={{ ...inputStyle, paddingLeft: 38, paddingRight: 42 }}
                  placeholder="Min. 6 karakter" value={form.password}
                  onChange={e => setForm({...form, password: e.target.value})}
                  onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {form.password && (
                <div style={{ marginTop: 6 }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: 4 }}>
                    {[1,2,3].map(i => (
                      <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= strength.level ? strength.color || 'var(--border)' : 'var(--border)', transition: 'background 0.2s' }} />
                    ))}
                  </div>
                  <p style={{ fontSize: 11, color: strength.color || 'var(--text-muted)' }}>Kekuatan: {strength.label}</p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Konfirmasi Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input type={showConfirm ? 'text' : 'password'} required style={{ ...inputStyle, paddingLeft: 38, paddingRight: 42, borderColor: form.confirmPassword && form.password !== form.confirmPassword ? 'var(--error)' : undefined }}
                  placeholder="Ulangi password" value={form.confirmPassword}
                  onChange={e => setForm({...form, confirmPassword: e.target.value})}
                  onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                  onBlur={e => (e.target.style.borderColor = form.confirmPassword && form.password !== form.confirmPassword ? 'var(--error)' : 'var(--border)')} />
                <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                  style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', padding: 2 }}>
                  {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                {form.confirmPassword && form.password === form.confirmPassword && (
                  <CheckCircle size={16} color="var(--success)" style={{ position: 'absolute', right: 38, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                )}
              </div>
            </div>

            <button type="submit" disabled={loading}
              style={{ background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8, padding: '13px', fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'Work Sans', sans-serif", opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s', marginTop: 4 }}>
              {loading ? 'Membuat Akun...' : 'Daftar Sekarang'}
            </button>
          </div>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--text-muted)' }}>
          Sudah punya akun?{' '}
          <Link href="/auth/login" style={{ color: 'var(--blue)', fontWeight: 700 }}>Masuk</Link>
        </p>
        <p style={{ textAlign: 'center', marginTop: 8, fontSize: 11, color: 'var(--text-light)', lineHeight: 1.5 }}>
          Dengan mendaftar, kamu setuju dengan{' '}
          <a href="#" style={{ color: 'var(--blue)' }}>Syarat & Ketentuan</a>{' '}dan{' '}
          <a href="#" style={{ color: 'var(--blue)' }}>Kebijakan Privasi</a> kami.
        </p>
      </div>
    </div>
  );
}

