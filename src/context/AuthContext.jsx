import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user,    setUser]    = useState(null);
  const [token,   setToken]   = useState(localStorage.getItem('taskflow_token') || null);
  const [loading, setLoading] = useState(true);
  const [page,    setPage]    = useState('login'); // 'login' | 'register' | 'app'

  // On mount, verify stored token against the server
  useEffect(() => {
    if (token) {
      fetch('/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.ok ? res.json() : Promise.reject())
        .then(data => {
          setUser(data.user);
          setPage('app');
        })
        .catch(() => {
          // Token invalid — clear everything and show login
          localStorage.removeItem('taskflow_token');
          setToken(null);
          setUser(null);
          setPage('login');
        })
        .finally(() => setLoading(false));
    } else {
      // No token — user must log in or register
      setUser(null);
      setPage('login');
      setLoading(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const res  = await fetch('/api/auth/login', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Invalid email or password.');

    localStorage.setItem('taskflow_token', data.token);
    setToken(data.token);
    setUser(data.user);
    setPage('app');
    return data.user;
  };

  const register = async (name, email, password, avatar = '', role = '') => {
    const res  = await fetch('/api/auth/register', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, password, avatar, role })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed.');

    localStorage.setItem('taskflow_token', data.token);
    setToken(data.token);
    setUser(data.user);
    setPage('app'); // Navigate directly to workspace on registration!
    return data.user;
  };

  const logout = () => {
    localStorage.removeItem('taskflow_token');
    setToken(null);
    setUser(null);
    setPage('login');
  };

  return (
    <AuthContext.Provider value={{
      user, token, loading,
      page, setPage,
      login, register, logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
