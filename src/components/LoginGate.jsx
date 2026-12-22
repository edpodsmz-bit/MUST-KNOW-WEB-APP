import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export function LoginGate() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
    } catch (err) {
      const code = err?.code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        setError('Invalid email or password. Please check your login details from ED PODS.');
      } else if (code === 'auth/user-disabled') {
        setError('This subscriber account has been disabled. Contact ED PODS to renew access.');
      } else if (code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait a minute and try again.');
      } else {
        setError('Unable to sign in right now. Please check your internet connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060E1E] text-white flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-3xl bg-[#0F1E36] border border-[#1E3354] p-6 space-y-4 shadow-2xl"
      >
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-red-500 flex items-center justify-center font-black text-white text-lg mx-auto shadow-lg">
            EP
          </div>
          <h1 className="text-lg font-black tracking-wide mt-3">
            ED PODS{' '}
            <span className="px-1.5 py-0.5 rounded bg-red-500 text-[10px] font-extrabold uppercase">
              MUST KNOW
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Subscriber login • Progress syncs across all your devices
          </p>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Email</label>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError('');
            }}
            placeholder="subscriber@email.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#060E1E] border border-[#1E3354] focus:border-cyan-400 text-sm text-white focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1">Password</label>
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError('');
            }}
            placeholder="Enter password"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#060E1E] border border-[#1E3354] focus:border-cyan-400 text-sm text-white focus:outline-none"
          />
        </div>

        {error && (
          <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-red-500 hover:opacity-90 disabled:opacity-50 text-white font-bold text-sm shadow-lg active:scale-95 transition-all"
        >
          {loading ? 'Signing in...' : 'Sign In to ED PODS'}
        </button>
      </form>
    </div>
  );
}
