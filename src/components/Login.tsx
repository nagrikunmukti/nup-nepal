import React, { useState } from 'react';
import { ShieldCheck, Globe, Chrome } from 'lucide-react';
import { motion } from 'motion/react';
import { api } from '../lib/api';
import { useFirebase } from '../context/FirebaseContext';

export const Login = ({ onLoginSuccess, onGoToPublic, t }: { onLoginSuccess: (user: any) => void, onGoToPublic: () => void, t: any }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signInWithGoogle } = useFirebase();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', response.token);
      onLoginSuccess(response.user);
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await signInWithGoogle();
      // After successful Google login, we might need to sync with the backend
      // For now, we'll just let the Firebase context handle the user state
      // In a real app, we'd exchange the Firebase token for a backend JWT
    } catch (err: any) {
      setError(err.message || 'Google login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto">
          <ShieldCheck size={40} />
        </div>
        <div>
          <h1 className="text-3xl font-black text-slate-800">{t('login_title')}</h1>
          <p className="text-slate-500 mt-2">{t('login_subtitle')}</p>
        </div>

        {error && (
          <div className="bg-rose-50 text-rose-600 p-3 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4 text-left">
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" 
              placeholder="admin@nup.org.np"
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Password</label>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500" 
              placeholder="••••••••"
            />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 text-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200 px-4 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-md active:scale-95"
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-slate-500">Or continue with</span>
          </div>
        </div>

        <button 
          type="button"
          onClick={handleGoogleLogin}
          disabled={loading}
          className="w-full py-3 border border-slate-200 hover:bg-slate-50 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Chrome size={20} className="text-red-500" />
          Sign in with Google
        </button>
        
        <div className="pt-4 border-t border-slate-100">
          <button 
            type="button"
            onClick={onGoToPublic}
            className="w-full py-3 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-xl font-medium transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Globe size={18} />
            Go to Public Portal
          </button>
        </div>
        
        <p className="text-xs text-slate-400">Secure Internal Access Only</p>
      </div>
    </div>
  );
};
