import React, { useState, useEffect } from 'react';
import { DBService } from '../../services/db';
import { Check, Loader2, PhoneCall, HelpCircle, MapPin, Globe } from 'lucide-react';

export default function ManageContact() {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);

  const [contact, setContact] = useState({
    phone: '',
    whatsapp: '',
    email: '',
    address: '',
    hoursWeekdays: '',
    hoursSaturdays: '',
    hoursSundays: '',
    gmapsEmbedUrl: '',
    facebookUrl: '',
    instagramUrl: '',
    linkedinUrl: ''
  });

  useEffect(() => {
    async function fetchContact() {
      setLoading(true);
      try {
        const data = await DBService.getContactSettings();
        if (data) {
          setContact(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchContact();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setContact(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await DBService.updateContactSettings(contact);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading && contact.phone === '') {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="border-b border-slate-850 pb-5">
        <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
          <PhoneCall className="w-5.5 h-5.5 text-amber-500" /> Contact Settings Registry
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase">
          Administer phone registries, social handles, Map coordinates, and peak operation hours.
        </p>
      </div>

      {success && (
        <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 text-xs flex gap-2 items-center">
          <Check className="w-4 h-4" />
          <span>Contact Coordinates successfully compiled. Public contact directories updated.</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* SEC 1: PRINCIPAL COMMUNICATION DIRECTORIES */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl h-fit space-y-4">
            <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-3">
              <PhoneCall className="w-4 h-4 text-amber-500" /> Comm Channels
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Direct Landline</label>
                <input 
                  type="text" 
                  name="phone"
                  required
                  value={contact.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">WhatsApp Hotline</label>
                <input 
                  type="text" 
                  name="whatsapp"
                  value={contact.whatsapp}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Business Support Email</label>
                <input 
                  type="email" 
                  name="email"
                  required
                  value={contact.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </div>
          </div>

          {/* SEC 2: GEOLOCATION AND HOURS */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl h-fit space-y-4">
            <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-3">
              <MapPin className="w-4 h-4 text-emerald-500" /> Geolocation & Hours
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Headquarters physical address</label>
                <textarea 
                  name="address"
                  required
                  rows={2}
                  value={contact.address}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">Monday – Friday</label>
                  <input 
                    type="text" 
                    name="hoursWeekdays"
                    value={contact.hoursWeekdays}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-[11px] rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>
                <div>
                  <label className="block text-[9px] text-slate-400 font-bold uppercase tracking-wider mb-1">Saturday Hours</label>
                  <input 
                    type="text" 
                    name="hoursSaturdays"
                    value={contact.hoursSaturdays}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-[11px] rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Google Maps embed HTML URL link</label>
                <input 
                  type="text" 
                  name="gmapsEmbedUrl"
                  value={contact.gmapsEmbedUrl}
                  onChange={handleChange}
                  placeholder="https://maps.google.com/..."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

          {/* SEC 3: SOCIAL MEDIA SHAPES */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl h-fit space-y-4">
            <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider flex items-center gap-1.5 border-b border-slate-850 pb-3">
              <Globe className="w-4 h-4 text-indigo-500" /> Social Integrations
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Facebook Brand Profile</label>
                <input 
                  type="text" 
                  name="facebookUrl"
                  value={contact.facebookUrl}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Instagram Media handle</label>
                <input 
                  type="text" 
                  name="instagramUrl"
                  value={contact.instagramUrl}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">LinkedIn Corporate registry</label>
                <input 
                  type="text" 
                  name="linkedinUrl"
                  value={contact.linkedinUrl}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-205 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Global Save Trigger */}
        <div className="flex justify-end pt-4 border-t border-slate-850">
          <button
            type="submit"
            className="px-8 py-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs uppercase tracking-widest text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2 cursor-pointer"
          >
            Deploy Coordinates registry 🚀
          </button>
        </div>

      </form>

    </div>
  );
}
