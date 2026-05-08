import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { NextSeo } from 'next-seo';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaTelegram } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function Login() {
  const router = useRouter();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      toast.success(`Welcome back, ${data.user.username}!`);
      router.push(router.query.redirect || '/');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <NextSeo title="Login" />
      <div className="auth-container" style={{ background: 'var(--bg-primary)', backgroundImage: 'radial-gradient(ellipse at 20% 50%, rgba(230,57,70,0.08) 0%, transparent 60%)' }}>
        <div className="auth-card animate-fadeIn">
          
          {/* Logo */}
          <Link href="/" style={{ display: 'block', marginBottom: 32, textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.5rem', letterSpacing: '0.05em', background: 'linear-gradient(135deg, var(--accent), #ff6b6b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              KNR
            </span>
          </Link>

          <h1 className="auth-title">Welcome Back</h1>
          <p className="auth-subtitle">Sign in to continue watching</p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email</label>
              <div style={{ position: 'relative' }}>
                <FiMail style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="form-input" type="email" placeholder="you@example.com"
                  style={{ paddingLeft: 40 }}
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <label className="form-label" style={{ margin: 0 }}>Password</label>
                <Link href="/forgot-password" style={{ fontSize: '0.8rem', color: 'var(--accent)' }}>Forgot password?</Link>
              </div>
              <div style={{ position: 'relative' }}>
                <FiLock style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  className="form-input" type={showPwd ? 'text' : 'password'} placeholder="••••••••"
                  style={{ paddingLeft: 40, paddingRight: 40 }}
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})}
                  required
                />
                <button type="button" style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }} onClick={() => setShowPwd(!showPwd)}>
                  {showPwd ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }} disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div style={{ textAlign: 'center', margin: '20px 0', color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            OR
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
          </div>

          {/* Telegram Login */}
          {process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME && (
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <a
                href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_NAME}?start=login`}
                className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', color: '#229ED9' }}
              >
                <FaTelegram size={18} /> Continue with Telegram
              </a>
            </div>
          )}

          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: 24 }}>
            Don't have an account?{' '}
            <Link href="/register" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign Up</Link>
          </p>
        </div>
      </div>
    </>
  );
}
