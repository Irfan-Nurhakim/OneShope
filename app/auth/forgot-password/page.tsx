'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, CheckCircle, ArrowLeft, KeyRound } from 'lucide-react';
import { useAuthStore } from '@/lib/auth-store';

type Step = 'email' | 'reset' | 'done';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const { resetPassword } = useAuthStore();
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const inputStyle = {
    width: '100%', border: '1px solid var(--border)', borderRadius: 8,
    padding: '12px 14px', fontSize: 14, fontFamily: "'Work Sans', sans-serif",
    outline: 'none', background: 'white', color: 'var(--text)', transition: 'border-color 0.2s',
  };

  // Step 1: verify email
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) { setError('Masukkan email yang valid.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    setLoading(false);
    setStep('reset');
  };

  // Step 2: set new password
  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) { setError('Password minimal 6 karakter.'); return; }
    if (newPassword !== confirmPassword) { setError('Password tidak cocok.'); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 700));
    const result = resetPassword(email, newPassword);
    setLoading(false);
    if (result.success) {
      setStep('done');
    } else {
      setError(result.message);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, var(--blue-dark) 0%, var(--blue) 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16, fontFamily: "'Work Sans', sans-serif",
    }}>
      <div style={{
        background: 'white', borderRadius: 16, padding: 36,
        width: '100%', maxWidth: 420, boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 0, marginBottom: 12 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: 'var(--text)' }}>One</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, background: 'var(--yellow)', color: 'var(--blue-dark)', padding: '1px 6px', borderRadius: 4 }}>Sho</span>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, background: 'var(--orange)', color: 'white', padding: '1px 6px', borderRadius: 4 }}>pe</span>
          </Link>

          {/* Step indicator */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginBottom: 16 }}>
            {(['email', 'reset', 'done'] as Step[]).map((s, i) => (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: step === s ? 'var(--blue)' : s === 'done' && step === 'done' ? 'var(--success)' : ((['email', 'reset', 'done'].indexOf(step) > i) ? 'var(--success)' : 'var(--border)'),
                  color: (step === s || ['email', 'reset', 'done'].indexOf(step) > i) ? 'white' : 'var(--text-muted)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 12, fontWeight: 700, transition: 'all 0.3s',
                }}>
                  {['email', 'reset', 'done'].indexOf(step) > i ? '✓' : i + 1}
                </div>
                {i < 2 && <div style={{ width: 24, height: 2, background: ['email', 'reset', 'done'].indexOf(step) > i ? 'var(--success)' : 'var(--border)', transition: 'background 0.3s' }} />}
              </div>
            ))}
          </div>

          <div style={{ width: 52, height: 52, borderRadius: 14, background: step === 'done' ? 'var(--success-light)' : 'var(--blue-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
            {step === 'done'
              ? <CheckCircle size={26} color="var(--success)" />
              : step === 'reset'
              ? <KeyRound size={26} color="var(--blue)" />
              : <Mail size={26} color="var(--blue)" />}
          </div>
          <h1 style={{ fontFamily: "'Outfit', sans-serif", fontSize: 20, fontWeight: 700, marginBottom: 4 }}>
            {step === 'done' ? 'Password Direset!' : step === 'reset' ? 'Buat Password Baru' : 'Lupa Password?'}
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            {step === 'done' ? 'Password kamu berhasil diperbarui.' : step === 'reset' ? `Reset password untuk ${email}` : 'Masukkan email terdaftar kamu'}
          </p>
        </div>

        {error && (
          <div style={{ background: 'var(--error-light)', border: '1px solid var(--error)', borderRadius: 8, padding: '10px 14px', marginBottom: 16, fontSize: 13, color: 'var(--error)' }}>
            {error}
          </div>
        )}

        {/* STEP 1: Email */}
        {step === 'email' && (
          <form onSubmit={handleEmailSubmit}>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Email Terdaftar</label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                <input type="email" required style={{ ...inputStyle, paddingLeft: 38 }}
                  placeholder="email@contoh.com" value={email} onChange={e => setEmail(e.target.value)}
                  onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                  onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
              </div>
            </div>
            <button type="submit" disabled={loading} style={{
              width: '100%', background: 'var(--blue)', color: 'white', border: 'none',
              borderRadius: 8, padding: '13px', fontSize: 15, fontWeight: 700,
              cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'Work Sans', sans-serif",
              opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s',
            }}>
              {loading ? 'Memeriksa...' : 'Lanjutkan'}
            </button>
          </form>
        )}

        {/* STEP 2: New Password */}
        {step === 'reset' && (
          <form onSubmit={handleResetSubmit}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Password Baru</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input type={showPass ? 'text' : 'password'} required
                    style={{ ...inputStyle, paddingLeft: 38, paddingRight: 42 }}
                    placeholder="Min. 6 karakter" value={newPassword} onChange={e => setNewPassword(e.target.value)}
                    onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
                  <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)', display: 'block', marginBottom: 6 }}>Konfirmasi Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} color="var(--text-muted)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  <input type={showConfirm ? 'text' : 'password'} required
                    style={{ ...inputStyle, paddingLeft: 38, paddingRight: 42, borderColor: confirmPassword && newPassword !== confirmPassword ? 'var(--error)' : undefined }}
                    placeholder="Ulangi password baru" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                    onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                    onBlur={e => (e.target.style.borderColor = confirmPassword && newPassword !== confirmPassword ? 'var(--error)' : 'var(--border)')} />
                  <button type="button" onClick={() => setShowConfirm(!showConfirm)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} style={{
                background: 'var(--blue)', color: 'white', border: 'none', borderRadius: 8,
                padding: '13px', fontSize: 15, fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer', fontFamily: "'Work Sans', sans-serif",
                opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s',
              }}>
                {loading ? 'Menyimpan...' : 'Reset Password'}
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: Done */}
        {step === 'done' && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ background: 'var(--success-light)', borderRadius: 10, padding: '16px', marginBottom: 20, fontSize: 14, color: 'var(--success)', fontWeight: 600 }}>
              Password baru kamu sudah aktif!
            </div>
            <button onClick={() => router.push('/auth/login')} style={{
              width: '100%', background: 'var(--blue)', color: 'white', border: 'none',
              borderRadius: 8, padding: '13px', fontSize: 15, fontWeight: 700,
              cursor: 'pointer', fontFamily: "'Work Sans', sans-serif",
            }}>
              Masuk dengan Password Baru
            </button>
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
          <Link href="/auth/login" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', transition: 'color 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--blue)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}>
            <ArrowLeft size={13} /> Kembali ke Login
          </Link>
        </div>
      </div>
    </div>
  );
}

