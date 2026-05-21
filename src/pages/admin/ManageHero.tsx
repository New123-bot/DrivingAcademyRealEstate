import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { DBService } from '../../services/db';
import { ToggleLeft, ToggleRight, Check, Loader2, Sparkles, HelpCircle } from 'lucide-react';

export default function ManageHero() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [bannerActive, setBannerActive] = useState(true);

  // Forms values
  const [hero, setHero] = useState({
    drivingTitle: '',
    drivingSubtitle: '',
    drivingBtnText: '',
    drivingImage: '',
    realtyTitle: '',
    realtySubtitle: '',
    realtyBtnText: '',
    realtyImage: ''
  });

  useEffect(() => {
    async function loadHero() {
      setLoading(true);
      try {
        const data = await DBService.getHeroSettings();
        if (data) {
          setHero(data);
        }
        setBannerActive(JSON.parse(localStorage.getItem('apex_banner_active') || 'true'));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadHero();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setHero(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await DBService.updateHeroSettings(hero);
      localStorage.setItem('apex_banner_active', JSON.stringify(bannerActive));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (field: 'drivingImage' | 'realtyImage', e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setHero(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading && hero.drivingTitle === '') {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* 1. Header */}
      <div className="border-b border-slate-850 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-amber-500" /> Hero Section configuration
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase">
            Customize headers, sub-text slogans, dynamic background files, and CTA targets.
          </p>
        </div>
        
        {/* Toggle featured landing banners */}
        <div className="flex items-center gap-2 bg-slate-900 border border-slate-850 p-2.5 rounded-xl text-xs uppercase font-extrabold">
          <span className="text-slate-400">Featured spotlight Banner:</span>
          <button 
            type="button"
            onClick={() => setBannerActive(!bannerActive)}
            className="text-amber-500 transition-colors"
          >
            {bannerActive ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-slate-600" />}
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex gap-2 items-center">
          <Check className="w-4 h-4" />
          <span>Hero Settings deployed and compiled beautifully. Launching public storefront updates...</span>
        </div>
      )}

      {/* 2. Side-By-Side Twin Form Editor */}
      <form onSubmit={handleSave} className="space-y-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* DRIVING ACADEMY SPLIT PORTION */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
            <div className="border-b border-slate-850 pb-3 flex justify-between items-center">
              <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider">🏎 Academy Split Landing Screen</h3>
              <span className="w-2.5 h-2.5 bg-amber-500 rounded-full" />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Academy Primary Caption Title</label>
                <textarea 
                  name="drivingTitle"
                  rows={2}
                  value={hero.drivingTitle}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Slogan narrative Segment</label>
                <textarea 
                  name="drivingSubtitle"
                  rows={3}
                  value={hero.drivingSubtitle}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 leading-relaxed font-light"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Primary Call-to-action Button Label</label>
                <input 
                  type="text" 
                  name="drivingBtnText"
                  value={hero.drivingBtnText || 'Book Lessones'}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Background media file */}
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                <span className="text-[9px] font-bold text-slate-450 uppercase tracking-widest block">Background Media Texture</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleFileChange('drivingImage', e)}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[9px] file:font-semibold file:uppercase file:bg-slate-800 file:text-slate-300"
                />
                {hero.drivingImage && (
                  <img 
                    src={hero.drivingImage} 
                    alt="Academy background preview" 
                    className="w-full h-32 object-cover rounded-lg border border-slate-805"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
            </div>
          </div>

          {/* LUXURY REAL ESTATE LANDING SPLIT */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
            <div className="border-b border-slate-850 pb-3 flex justify-between items-center">
              <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider">🏢 Realty Split Landing Screen</h3>
              <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Realty Primary Caption Title</label>
                <textarea 
                  name="realtyTitle"
                  rows={2}
                  value={hero.realtyTitle}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Slogan narrative Segment</label>
                <textarea 
                  name="realtySubtitle"
                  rows={3}
                  value={hero.realtySubtitle}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-205 text-xs rounded-lg focus:outline-none focus:border-amber-500 leading-relaxed font-light"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5 font-mono">Primary Call-to-action Button Label</label>
                <input 
                  type="text" 
                  name="realtyBtnText"
                  value={hero.realtyBtnText || 'Browse MLS listings'}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              {/* Background media file */}
              <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                <span className="text-[9px] font-bold text-slate-450 uppercase tracking-widest block">Background Media Texture</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={(e) => handleFileChange('realtyImage', e)}
                  className="w-full text-xs text-slate-505 file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[9px] file:font-semibold file:uppercase file:bg-slate-800 file:text-slate-300"
                />
                {hero.realtyImage && (
                  <img 
                    src={hero.realtyImage} 
                    alt="Realty background preview" 
                    className="w-full h-32 object-cover rounded-lg border border-slate-810"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
            </div>
          </div>

        </div>

        {/* Global Save Controls */}
        <div className="flex justify-end pt-4 border-t border-slate-850">
          <button
            type="submit"
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs uppercase tracking-widest text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2 cursor-pointer"
          >
            Deploy Splits Configuration 🚀
          </button>
        </div>

      </form>

    </div>
  );
}
