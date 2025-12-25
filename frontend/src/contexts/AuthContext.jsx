import React, { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'vibe_auth';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw).user : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw).token : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user && token) {
        localStorage.setItem(KEY, JSON.stringify({ user, token }));
      } else {
        localStorage.removeItem(KEY);
      }
    } catch {}
  }, [user, token]);

  async function login(email, password) {
    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Login failed');
      }
      const data = await res.json();
      setUser(data.user);
      setToken(data.token);
      return data;
    } catch (err) {
      // treat network failures specially
      const msg = err.message || '';
      if (msg.includes('Failed to fetch') || msg === 'NetworkError') {
        throw new Error('NetworkError');
      }
      throw err;
    }
  }

  // register (ensure defined)
  async function register(name, email, password) {
    const res = await fetch('/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || 'Registration failed');
    }
    const data = await res.json();
    setUser(data.user);
    setToken(data.token);
    return data;
  }

  // offline demo login fallback
  function offlineLogin(email, password) {
    if (email === 'demo@vibe.delivery' && password === 'password') {
      const offlineUser = { id: 0, name: 'Offline Demo', email, company: 'Vibe Demo' };
      const offlineToken = 'offline-token';
      setUser(offlineUser);
      setToken(offlineToken);
      try { localStorage.setItem(KEY, JSON.stringify({ user: offlineUser, token: offlineToken })); } catch {}
      return { user: offlineUser, token: offlineToken };
    }
    throw new Error('Offline mode supports demo credentials only');
  }

  // logout
  function logout() {
    setUser(null);
    setToken(null);
    try { localStorage.removeItem(KEY); } catch {}
  }

  return (
    <AuthContext.Provider value={{ user, token, login, register, offlineLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
