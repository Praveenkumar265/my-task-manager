import React, { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  CheckSquare, User, Mail, Lock, Eye, EyeOff, ArrowRight,
  Sparkles, Upload, RefreshCw, Camera, Check, Shield, Zap, BarChart3
} from 'lucide-react';

/* ─── DiceBear animated avatar presets ─── */
const AVATAR_STYLES = [
  { id: 'adventurer', label: 'Adventurer', emoji: '🧙' },
  { id: 'bottts',     label: 'Robot',      emoji: '🤖' },
  { id: 'pixel-art',  label: 'Pixel',      emoji: '🎮' },
  { id: 'fun-emoji',  label: 'Emoji',      emoji: '😄' },
];

const SEEDS = ['Lila', 'Milo', 'Zara', 'Rex', 'Nova', 'Finn', 'Aria', 'Echo'];

const getDicebearUrl = (style, seed) =>
  `https://api.dicebear.com/9.x/${style}/svg?seed=${encodeURIComponent(seed)}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc&radius=50`;

export const RegisterPage = ({ onNavigate }) => {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  // Avatar selection state
  const [avatarMode, setAvatarMode] = useState('preset'); // 'preset' | 'upload'
  const [selectedStyle, setSelectedStyle] = useState('adventurer');
  const [selectedSeed, setSelectedSeed] = useState('Lila');
  const [uploadedAvatar, setUploadedAvatar] = useState(null);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);

  // Current active avatar URL
  const currentAvatarUrl = avatarMode === 'upload' && uploadedAvatar
    ? uploadedAvatar
    : getDicebearUrl(selectedStyle, selectedSeed);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please upload an image file (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image file must be smaller than 5MB.');
      return;
    }
    setError('');
    const reader = new FileReader();
    reader.onload = (ev) => {
      setUploadedAvatar(ev.target.result);
      setAvatarMode('upload');
    };
    reader.readAsDataURL(file);
  };

  const handleRandomSeed = () => {
    const randomSeed = Math.random().toString(36).substring(2, 9);
    setSelectedSeed(randomSeed);
    setAvatarMode('preset');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) { setError('Please enter your full name.'); return; }
    if (!email.trim()) { setError('Please enter a valid email address.'); return; }
    if (password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    try {
      await register(name.trim(), email.trim(), password, currentAvatarUrl, role);
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={pageContainerStyle}>
      {/* Background ambient glowing elements */}
      <div style={bgBlobTopLeft} />
      <div style={bgBlobBottomRight} />

      <div style={authWrapperStyle}>

        {/* ── Left Showcase Panel (Desktop) ── */}
        <div style={leftShowcaseStyle} className="auth-left-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={logoIconStyle}>
              <CheckSquare size={24} color="#fff" />
            </div>
            <div>
              <div style={logoTextStyle}>TaskFlow</div>
              <div style={logoSubtitleStyle}>SMART WORKSPACE</div>
            </div>
          </div>

          <div>
            <h1 style={heroHeadingStyle}>
              Create your workspace in <span style={gradientTextStyle}>seconds.</span>
            </h1>
            <p style={heroSubtextStyle}>
              Join TaskFlow to manage tasks, collaborate in real time, and analyze productivity across desktop and mobile.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {[
              { icon: Zap, title: 'Real-time WebSocket Sync', desc: 'Instant updates across all devices.' },
              { icon: Shield, title: 'Secure & Private', desc: 'Protected JWT authentication.' },
              { icon: BarChart3, title: 'Smart Productivity Views', desc: 'Kanban, List, Calendar & Analytics.' }
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} style={featureCardStyle}>
                <div style={featureIconContainer}>
                  <Icon size={18} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>{title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right Card: Compact Registration Form ── */}
        <div style={rightFormWrapperStyle}>
          <div style={cardStyle}>

            {/* Mobile Header Logo */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }} className="mobile-only">
              <div style={logoIconStyle}>
                <CheckSquare size={20} color="#fff" />
              </div>
              <div style={logoTextStyle}>TaskFlow</div>
            </div>

            <div style={{ marginBottom: '18px' }}>
              <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '4px' }}>
                Create Account ✨
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Set up your profile and avatar to get started.
              </p>
            </div>

            {error && (
              <div style={errorStyle}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

              {/* Avatar Selector Header */}
              <div style={avatarSectionStyle}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <img
                    src={currentAvatarUrl}
                    alt="Selected Avatar"
                    style={avatarPreviewImgStyle}
                  />
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    style={uploadCameraBadgeStyle}
                    title="Upload custom photo"
                  >
                    <Camera size={12} color="#fff" />
                  </button>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    Profile Photo / Avatar
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                      style={smallOptionBtnStyle}
                    >
                      <Sparkles size={12} /> {showAvatarPicker ? 'Hide Avatars' : 'Choose Avatar'}
                    </button>
                    <button
                      type="button"
                      onClick={handleRandomSeed}
                      style={smallOptionBtnStyle}
                    >
                      <RefreshCw size={12} /> Shuffle
                    </button>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      style={smallOptionBtnStyle}
                    >
                      <Upload size={12} /> Upload Photo
                    </button>
                  </div>
                </div>

                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
              </div>

              {/* Expandable Avatar Picker Drawer */}
              {showAvatarPicker && (
                <div style={avatarPickerDrawerStyle}>
                  {/* Style Tabs */}
                  <div style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}>
                    {AVATAR_STYLES.map(st => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => { setSelectedStyle(st.id); setAvatarMode('preset'); }}
                        style={{
                          ...styleTabStyle,
                          background: selectedStyle === st.id && avatarMode === 'preset' ? '#6366f1' : 'rgba(255,255,255,0.06)',
                          color: selectedStyle === st.id && avatarMode === 'preset' ? '#fff' : 'var(--text-secondary)',
                          borderColor: selectedStyle === st.id && avatarMode === 'preset' ? '#6366f1' : 'var(--border-color)'
                        }}
                      >
                        {st.emoji} {st.label}
                      </button>
                    ))}
                  </div>

                  {/* Seed Grids */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                    {SEEDS.map(sd => {
                      const url = getDicebearUrl(selectedStyle, sd);
                      const isSel = avatarMode === 'preset' && selectedSeed === sd;
                      return (
                        <button
                          key={sd}
                          type="button"
                          onClick={() => { setSelectedSeed(sd); setAvatarMode('preset'); }}
                          style={{
                            ...seedCardStyle,
                            borderColor: isSel ? '#6366f1' : 'var(--border-color)',
                            boxShadow: isSel ? '0 0 14px rgba(99,102,241,0.4)' : 'none'
                          }}
                        >
                          <img src={url} alt={sd} style={{ width: '40px', height: '40px', display: 'block', margin: '0 auto' }} />
                          {isSel && (
                            <div style={checkOverlayStyle}>
                              <Check size={10} color="#fff" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Name */}
              <div>
                <label style={labelStyle}>FULL NAME</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={inputIconStyle} />
                  <input
                    id="register-name"
                    type="text"
                    required
                    placeholder="e.g. Alex Morgan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label style={labelStyle}>EMAIL ADDRESS</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={inputIconStyle} />
                  <input
                    id="register-email"
                    type="email"
                    required
                    placeholder="you@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label style={labelStyle}>PASSWORD</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={16} style={inputIconStyle} />
                  <input
                    id="register-password"
                    type={showPwd ? 'text' : 'password'}
                    required
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: '40px' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(!showPwd)}
                    style={eyeBtnStyle}
                  >
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Role (Optional) */}
              <div>
                <label style={labelStyle}>ROLE <span style={{ color: 'var(--text-muted)', fontWeight: '400' }}>(optional)</span></label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  style={{ ...inputStyle, paddingLeft: '14px' }}
                >
                  <option value="">Select role...</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                id="register-submit"
                type="submit"
                disabled={loading}
                className="btn-primary"
                style={submitBtnStyle}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            {/* Switch to Login */}
            <div style={footerSwitchStyle}>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => onNavigate('login')}
                style={switchBtnStyle}
              >
                Sign In →
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

/* ─── Styles ─────────────────────────────────────────── */
const pageContainerStyle = {
  minHeight: '100vh',
  background: 'transparent',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  position: 'relative',
  overflow: 'hidden'
};

const bgBlobTopLeft = {
  position: 'fixed',
  top: '-10%',
  left: '-6%',
  width: '600px',
  height: '540px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(0,212,200,0.38) 0%, transparent 65%)',
  filter: 'blur(76px)',
  pointerEvents: 'none',
  zIndex: 0,
  mixBlendMode: 'screen',
  animation: 'blobFloat 14s ease-in-out infinite'
};

const bgBlobBottomRight = {
  position: 'fixed',
  bottom: '-14%',
  right: '-8%',
  width: '660px',
  height: '600px',
  borderRadius: '50%',
  background: 'radial-gradient(circle, rgba(220,40,200,0.38) 0%, transparent 65%)',
  filter: 'blur(80px)',
  pointerEvents: 'none',
  zIndex: 0,
  mixBlendMode: 'screen',
  animation: 'blobFloat 17s ease-in-out infinite reverse'
};

const authWrapperStyle = {
  display: 'flex',
  width: '100%',
  maxWidth: '1060px',
  minHeight: '100vh',
  alignItems: 'center',
  gap: '40px',
  padding: '24px 16px',
  zIndex: 1,
  position: 'relative'
};

const leftShowcaseStyle = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '28px'
};

const rightFormWrapperStyle = {
  flex: 1,
  display: 'flex',
  justify: 'center',
  alignItems: 'center',
  width: '100%'
};

const cardStyle = {
  background: 'rgba(8,14,26,0.68)',
  backdropFilter: 'blur(24px) saturate(1.5)',
  WebkitBackdropFilter: 'blur(24px) saturate(1.5)',
  border: '1px solid rgba(255,255,255,0.11)',
  borderRadius: '20px',
  boxShadow: '0 24px 64px rgba(0,0,0,0.60), inset 0 1px 0 rgba(255,255,255,0.07)',
  padding: '32px 28px',
  width: '100%',
  maxWidth: '440px',
  position: 'relative',
  zIndex: 1
};

const logoIconStyle = {
  width: '40px',
  height: '40px',
  borderRadius: '12px',
  background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  boxShadow: '0 4px 18px rgba(99,102,241,0.45)'
};

const logoTextStyle = {
  fontSize: '22px',
  fontWeight: '900',
  background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const logoSubtitleStyle = {
  fontSize: '10px',
  color: 'var(--text-muted)',
  fontWeight: '700',
  letterSpacing: '1px'
};

const heroHeadingStyle = {
  fontSize: '36px',
  fontWeight: '900',
  lineHeight: '1.15',
  color: 'var(--text-primary)',
  marginBottom: '12px'
};

const gradientTextStyle = {
  background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
};

const heroSubtextStyle = {
  fontSize: '14px',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
  maxWidth: '380px'
};

const featureCardStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px 14px',
  borderRadius: '12px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.07)'
};

const featureIconContainer = {
  width: '34px',
  height: '34px',
  borderRadius: '9px',
  background: 'linear-gradient(135deg,#6366f1,#06b6d4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexShrink: 0
};

const errorStyle = {
  padding: '10px 14px',
  borderRadius: '10px',
  background: 'rgba(239,68,68,0.12)',
  border: '1px solid rgba(239,68,68,0.3)',
  color: '#ef4444',
  fontSize: '13px',
  fontWeight: '600',
  marginBottom: '14px'
};

const avatarSectionStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '14px',
  padding: '10px 12px',
  borderRadius: '14px',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)'
};

const avatarPreviewImgStyle = {
  width: '52px',
  height: '52px',
  borderRadius: '50%',
  border: '2px solid #6366f1',
  objectFit: 'cover',
  display: 'block'
};

const uploadCameraBadgeStyle = {
  position: 'absolute',
  bottom: '-2px',
  right: '-2px',
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  background: '#6366f1',
  border: '2px solid var(--bg-primary)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer'
};

const smallOptionBtnStyle = {
  padding: '4px 8px',
  borderRadius: '6px',
  background: 'rgba(255,255,255,0.08)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-secondary)',
  fontSize: '11px',
  fontWeight: '600',
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '4px',
  fontFamily: 'inherit'
};

const avatarPickerDrawerStyle = {
  padding: '12px',
  borderRadius: '14px',
  background: 'rgba(0,0,0,0.3)',
  border: '1px solid var(--border-color)'
};

const styleTabStyle = {
  padding: '4px 10px',
  borderRadius: '999px',
  border: '1px solid',
  fontSize: '11px',
  fontWeight: '700',
  cursor: 'pointer',
  fontFamily: 'inherit'
};

const seedCardStyle = {
  border: '2px solid',
  borderRadius: '10px',
  background: 'rgba(255,255,255,0.05)',
  padding: '4px',
  cursor: 'pointer',
  position: 'relative'
};

const checkOverlayStyle = {
  position: 'absolute',
  top: '2px',
  right: '2px',
  width: '14px',
  height: '14px',
  borderRadius: '50%',
  background: '#6366f1',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

const labelStyle = {
  fontSize: '11px',
  fontWeight: '700',
  color: 'var(--text-muted)',
  letterSpacing: '0.8px',
  display: 'block',
  marginBottom: '5px'
};

const inputStyle = {
  width: '100%',
  padding: '10px 14px 10px 40px',
  borderRadius: '10px',
  background: 'var(--bg-input)',
  border: '1px solid var(--border-color)',
  color: 'var(--text-primary)',
  fontSize: '13px',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box'
};

const inputIconStyle = {
  position: 'absolute',
  left: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  color: 'var(--text-muted)'
};

const eyeBtnStyle = {
  position: 'absolute',
  right: '12px',
  top: '50%',
  transform: 'translateY(-50%)',
  background: 'none',
  border: 'none',
  color: 'var(--text-muted)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center'
};

const submitBtnStyle = {
  width: '100%',
  justifyContent: 'center',
  padding: '12px',
  fontSize: '14px',
  marginTop: '6px'
};

const footerSwitchStyle = {
  marginTop: '18px',
  textAlign: 'center',
  fontSize: '13px',
  color: 'var(--text-muted)'
};

const switchBtnStyle = {
  background: 'transparent',
  border: 'none',
  color: 'var(--accent-primary)',
  fontWeight: '700',
  cursor: 'pointer',
  fontSize: '13px'
};

export default RegisterPage;
