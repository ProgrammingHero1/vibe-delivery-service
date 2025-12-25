import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login, offlineLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('demo@vibe.delivery');
  const [password, setPassword] = useState('password');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [networkDown, setNetworkDown] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setNetworkDown(false);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      if (err.message === 'NetworkError') {
        setNetworkDown(true);
        setError('Server unreachable. You can use offline demo mode (demo@vibe.delivery / password).');
      } else {
        setError(err.message || 'Login failed');
      }
    } finally {
      setLoading(false);
    }
  }

  async function useOffline() {
    try {
      setLoading(true);
      await offlineLogin(email, password);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Offline login failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12">
      <motion.div initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="card shadow-lg">
        <div className="card-body">
          <h2 className="card-title">Sign in</h2>
          <form onSubmit={onSubmit} className="grid gap-3">
            <input
              type="email"
              className="input input-bordered"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              className="input input-bordered"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && <div className="text-error text-sm">{error}</div>}
            <div className="flex justify-end items-center gap-3">
              <button className="btn btn-primary" disabled={loading}>
                {loading ? 'Signing in…' : 'Sign in'}
              </button>
              {networkDown && (
                <button type="button" onClick={useOffline} className="btn btn-ghost">
                  Use offline demo
                </button>
              )}
            </div>
            <div className="text-xs text-muted">Demo: demo@vibe.delivery / password</div>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
