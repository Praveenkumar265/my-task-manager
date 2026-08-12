import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  CheckSquare, Mail, Lock, Eye, EyeOff,
  ArrowRight, Radio, KanbanSquare, ListTodo, BarChart3
} from 'lucide-react';

const highlights = [
  { icon: KanbanSquare, label: 'Kanban Drag-and-Drop Board' },
  { icon: ListTodo,     label: 'List, Calendar & Analytics Views' },
  { icon: BarChart3,   label: 'Real-Time WebSocket Collaboration' },
  { icon: Radio,       label: 'Responsive Desktop & Mobile Design' },
];

export const LoginPage = ({ onNavigate }) => {
  const { login } = useAuth();

  const [email,       setEmail]     = useState('');
  const [password,    setPassword]  = useState('');
  const [showPwd,     setShowPwd]   = useState(false);
  const [error,       setError]     = useState('');
  const [loading,     setLoading]   = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email.trim(), password);
      // AppRouter will automatically switch to 'app' via AuthContext page state
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageStyles}>
      {/* Aurora overlay blobs */}
      <div style={blobOrange} />
      <div style={blobTeal} />

      <div style={{
        display: 'flex',
        width: '100%',
        maxWidth: '1060px',
        minHeight: '100vh',
        alignItems: 'center',
        gap: '60px',
        padding: '40px 24px',
        zIndex: 1,
        position: 'relative'
      }}>

        {/* ── Left: Login Card ── */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ ...glassCard, width: '100%', maxWidth: '440px', padding: '40px 36px' }}>

            {/* Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px',
                background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 18px rgba(99,102,241,0.45)'
              }}>
                <CheckSquare size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: '22px', fontWeight: '900', background: 'linear-gradient(135deg,#6366f1,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                  TaskFlow
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '1px' }}>
                  SMART WORKSPACE
                </div>
              </div>
            </div>

            <h2 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' }}>
              Welcome back 👋
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '28px' }}>
              Sign in to your workspace to continue.
            </p>

            {/* Error */}
            {error && (
              <div style={{
                padding: '11px 14px', borderRadius: '10px',
                background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.3)',
                color: '#ef4444', fontSize: '13px', fontWeight: '600', marginBottom: '18px'
              }}>
                {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Email */}
              <div>
                <label style={labelStyle}>EMAIL ADDRESS</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={17} style={iconStyle} />
                  <input
                    id="login-email"
                    type="email"
                    required
                    autoFocus
                    placeholder="you@company.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={labelStyle}>PASSWORD</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={iconStyle} />
                  <input
                    id="login-password"
                    type={showPwd ? 'text' : 'password'}
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: '44px' }}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)} style={eyeBtn}>
                    {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '15px', marginTop: '4px', opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}
              >
                {loading ? 'Signing In…' : 'Sign In'}
                {!loading && <ArrowRight size={19} />}
              </button>
            </form>

            {/* Register link */}
            <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
              Don't have an account?{' '}
              <button
                id="go-to-register"
                type="button"
                onClick={() => onNavigate('register')}
                style={{ background: 'transparent', border: 'none', color: 'var(--accent-primary)', fontWeight: '700', cursor: 'pointer', fontSize: '14px' }}
              >
                Create one free →
              </button>
            </div>
          </div>
        </div>

        {/* ── Right: App showcase ── */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '28px' }} className="auth-left-panel">
          <div>
            <h2 style={{ fontSize: '38px', fontWeight: '900', lineHeight: '1.15', color: 'var(--text-primary)', marginBottom: '14px' }}>
              Your team's{' '}
              <span style={{ background: 'linear-gradient(135deg,#6366f1,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                command center
              </span>
              {' '}for tasks.
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.7', maxWidth: '400px' }}>
              Plan, execute, and deliver your projects with beautiful real-time tools built for desktop and mobile.
            </p>
          </div>

          {/* Feature list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {highlights.map(({ icon: Icon, label }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '9px', flexShrink: 0,
                  background: 'rgba(99,102,241,0.14)', border: '1px solid rgba(99,102,241,0.22)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Icon size={18} style={{ color: '#818cf8' }} />
                </div>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Stats grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginTop: '6px' }}>
            {[
              { value: '4 Views',   label: 'Kanban · List · Calendar · Analytics' },
              { value: 'Live Sync', label: 'WebSocket real-time updates' },
              { value: 'Secure',    label: 'JWT auth & session management' },
              { value: 'Mobile',    label: 'Fully responsive on any device' },
            ].map(s => (
              <div key={s.value} style={{
                padding: '14px 16px', borderRadius: '12px',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)'
              }}>
                <div style={{ fontSize: '20px', fontWeight: '900', background: 'linear-gradient(135deg,#6366f1,#06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '3px' }}>
                  {s.value}
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Styles ─────────────────────────────────────────── */
const pageStyles = {
  minHeight: '100vh', background: 'transparent',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  position: 'relative', overflow: 'hidden'
};

const blobOrange = {
  position: 'fixed', top: '-10%', right: '-6%',
  width: '600px', height: '540px', borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(255,110,30,0.38) 0%, transparent 65%)',
  filter: 'blur(76px)', pointerEvents: 'none', zIndex: 0,
  mixBlendMode: 'screen', animation: 'blobFloat 13s ease-in-out infinite'
};

const blobTeal = {
  position: 'fixed', bottom: '-14%', left: '-8%',
  width: '660px', height: '600px', borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(0,212,200,0.40) 0%, transparent 65%)',
  filter: 'blur(80px)', pointerEvents: 'none', zIndex: 0,
  mixBlendMode: 'screen', animation: 'blobFloat 17s ease-in-out infinite reverse'
};

const glassCard = {
  background: 'rgba(8,14,26,0.60)', backdropFilter: 'blur(24px) saturate(1.5)',
  WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
  border: '1px solid rgba(255,255,255,0.11)', borderRadius: '20px',
  boxShadow: '0 24px 64px rgba(0,0,0,0.60), inset 0 1px 0 rgba(255,255,255,0.07)',
  position: 'relative', zIndex: 1
};

const labelStyle = {
  fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)',
  letterSpacing: '0.8px', display: 'block', marginBottom: '6px'
};

const inputStyle = {
  width: '100%', padding: '12px 14px 12px 42px', borderRadius: '10px',
  background: 'var(--bg-input)', border: '1px solid var(--border-color)',
  color: 'var(--text-primary)', fontSize: '14px', outline: 'none',
  transition: 'border-color 0.2s', boxSizing: 'border-box'
};

const iconStyle = {
  position: 'absolute', left: '13px', top: '50%',
  transform: 'translateY(-50%)', color: 'var(--text-muted)'
};

const eyeBtn = {
  position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)',
  background: 'none', border: 'none', color: 'var(--text-muted)',
  cursor: 'pointer', display: 'flex', alignItems: 'center'
};

export default LoginPage;
