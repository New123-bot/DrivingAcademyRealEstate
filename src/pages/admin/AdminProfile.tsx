import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Check, ShieldAlert, Loader2, Key, UserCheck, Image } from 'lucide-react';

export default function AdminProfile() {
  const { user, updateProfile, updatePassword } = useAuth();
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Profile forms
  const [name, setName] = useState(user?.name || 'Rajiv Chandra');
  const [email, setEmail] = useState(user?.email || 'admin@apex.com');
  const [imagePreviewUrl, setImagePreviewUrl] = useState(user?.photoURL || '');

  // Password forms
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg(null);
    try {
      await updateProfile(name, email, imagePreviewUrl);
      setSuccessMsg('Administrative Profile credentials revised successfully.');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      alert(err || 'Failed to revise details.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    if (password !== confirmPassword) {
      alert('Passwords do not match.');
      return;
    }

    setLoading(true);
    setSuccessMsg(null);
    try {
      await updatePassword(password);
      setPassword('');
      setConfirmPassword('');
      setSuccessMsg('Administrative security Password hardened successfully.');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      alert(err || 'Failed to update credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-slate-850 pb-5">
        <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
          <UserCheck className="w-5.5 h-5.5 text-amber-500" /> Admin Profile Coordinates
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase">
          Revise administrative identities, upload profiles files, and harden account security passwords.
        </p>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex gap-2 items-center">
          <Check className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* EDIT PROFILE DETAILS */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
          <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider border-b border-slate-850 pb-3 flex items-center gap-2">
            <UserCheck className="w-4.5 h-4.5 text-amber-500" /> Identity coordinates
          </h3>

          <form onSubmit={handleProfileUpdate} className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-6 items-center bg-slate-950 p-4 rounded-xl border border-slate-850">
              <img 
                src={imagePreviewUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                alt="Profile Avatar"
                className="w-16 h-16 rounded-full object-cover border-2 border-amber-500 shadow-md"
                referrerPolicy="no-referrer"
              />
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Upload Profile Photo</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="text-xs text-slate-400 file:mr-3 file:py-1 file:px-2 file:border-0 file:text-[9px] file:font-semibold file:uppercase file:bg-slate-800 file:text-slate-300 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Administrative Name</label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Official email</label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 disabled:bg-slate-800 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm"
              >
                Save Identity Changes
              </button>
            </div>
          </form>
        </div>

        {/* SECURITY PASSWORD HARDENING */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-850 p-6 rounded-2xl h-fit space-y-4">
          <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider border-b border-slate-850 pb-3 flex items-center gap-2">
            <Key className="w-4.5 h-4.5 text-emerald-500" /> Password Security
          </h3>

          <form onSubmit={handlePasswordUpdate} className="space-y-4">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">New Password Key</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Confirm New Password</label>
              <input 
                type="password" 
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={loading || !password}
                className="w-full sm:w-auto px-6 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-805 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-sm"
              >
                Commit Security Pass
              </button>
            </div>
          </form>

          <div className="p-3.5 bg-slate-950 border border-slate-850 rounded-xl text-[10.5px] text-slate-500 leading-relaxed font-light">
            🔒 <strong className="text-slate-400">Security Warning:</strong> Passwords must maintain at least 6 characters. Do not share credentials.
          </div>
        </div>

      </div>

    </div>
  );
}
