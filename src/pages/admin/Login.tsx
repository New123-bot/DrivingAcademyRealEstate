import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'motion/react';
import { Compass, Key, Mail, Lock, AlertTriangle, ArrowRight, Loader2 } from 'lucide-react';

export default function Login() {
  const { login, register, isFirebaseSupported } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  // Read deep route origins for redirection redirection
  const from = location.state?.from?.pathname || '/admin';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Please input valid email and password fields.');
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      if (isRegistering) {
        await register(email, password);
      } else {
        await login(email, password);
      }
      navigate(from, { replace: true });
    } catch (err: any) {
      setErrorMsg(err?.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Decorative vector background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10">
        
        {/* Brand identity */}
        <div className="text-center mb-8 space-y-3">
          <Link to="/" className="inline-flex items-center gap-2 p-3 bg-slate-900 border border-slate-800 rounded-3xl mx-auto hover:border-amber-500/40 transition-all">
            <span className="p-2 bg-amber-500 text-slate-950 rounded-2xl block">
              <Compass className="w-6 h-6 animate-spin-slow" />
            </span>
          </Link>
          <h1 className="text-3xl font-black uppercase tracking-tight text-slate-100">
            Principal Operations
          </h1>
          <p className="text-xs text-slate-400 font-light leading-relaxed max-w-xs mx-auto">
            Administrative registry lock for Rajiv Chandra's premium real-estate & high-precision motor academy assets.
          </p>
        </div>

        {/* Form container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
        >
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-200 uppercase tracking-widest pl-2 border-l border-amber-500">
              {isRegistering ? 'Bootstrap Admin User' : 'Admin Sign In'}
            </h2>
            <p className="text-[10px] text-slate-500">
              {isRegistering 
                ? 'Create a new backend account inside your live Firebase Auth.' 
                : 'Please provide security credentials to inspect controls.'}
            </p>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs flex gap-2 items-start animate-shake">
              <AlertTriangle className="w-4.5 h-4.5 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                Secure Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                  <Mail className="w-4 h-4" />
                </span>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isRegistering ? "rajivchandra8999@gmail.com" : "admin@apex.com"}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-600 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2">
                Security Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-500 pointer-events-none">
                  <Lock className="w-4 h-4" />
                </span>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650 font-mono"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 text-[10px] text-slate-400">
              <span className="font-semibold text-amber-500 bg-amber-500/5 border border-amber-500/10 px-2 py-0.5 rounded-full uppercase">
                {isFirebaseSupported ? '🔥 Firestore Engine: Linked' : '💾 Local Storage Failsafe Core'}
              </span>
              <button 
                type="button"
                onClick={() => {
                  if (isFirebaseSupported) {
                    alert('Firebase is ACTIVE.\nYou can log in with any existing user, OR toggle "Create Admin Account" below to register. \n\nYour bootstrapped admin email is:\nrajivchandra8999@gmail.com\n(Set any password you like during creation!)');
                  } else {
                    alert('Demo Mode is ACTIVE.\nQuick Access Credentials:\nEmail: admin@apex.com\nPassword: admin123');
                  }
                }}
                className="hover:text-slate-200 underline uppercase animate-pulse"
              >
                Access Hint?
              </button>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 mt-4 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 disabled:text-slate-500 font-extrabold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md shadow-amber-500/5 flex items-center justify-center gap-2 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> {isRegistering ? 'Bootstrapping...' : 'Verifying Security...'}
                </>
              ) : (
                <>
                  {isRegistering ? 'Bootstrap Account' : 'Verify Credentials'} <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsRegistering(!isRegistering);
                  setErrorMsg(null);
                }}
                className="text-[10px] text-amber-500 hover:text-amber-400 font-bold uppercase tracking-wider transition-colors"
              >
                {isRegistering ? '← Back to Sign In' : 'Create Admin Account (Firebase Register)'}
              </button>
            </div>
          </form>
        </motion.div>

        {/* Bottom index help */}
        <div className="text-center mt-6">
          <Link to="/" className="text-xs text-slate-500 hover:text-slate-350 tracking-wider font-semibold uppercase">
            ← Return to Public Portfolio
          </Link>
        </div>

      </div>
    </div>
  );
}
