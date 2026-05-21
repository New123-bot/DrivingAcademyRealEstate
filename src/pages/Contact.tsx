import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, Mail, MapPin, Send, CheckCircle, Clock, 
  MessageSquare, HeartHandshake, HelpCircle, ArrowUpRight 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'general',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.message) {
      alert('Please fill out all required items.');
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      department: 'general',
      message: '',
    });
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* Short Head */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Immediate Response Directory
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            Contact Rajiv\'s Private Registry
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Get in touch immediately. Submit driving class pre-bookings, request exclusive escrow valuations, or schedule customized off-market property site walkthroughs.
          </p>
        </div>
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Details, Hours & Map Mockup */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Quick stats contacts */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-l-2 border-amber-500 pl-3">
                Global Office Touchpoints
              </h3>
              
              <div className="grid grid-cols-1 gap-4">
                <a 
                  href="tel:+15550000000" 
                  className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-850 rounded-xl hover:border-amber-500/30 transition-colors"
                >
                  <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-lg">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Direct Hotline line</span>
                    <span className="text-sm font-bold text-slate-200">+1 (555) 000-0000</span>
                  </div>
                </a>

                <a 
                  href="mailto:contact@apexgroup.example.com" 
                  className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-850 rounded-xl hover:border-amber-500/30 transition-colors"
                >
                  <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-lg">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Secure Email Box</span>
                    <span className="text-sm font-bold text-slate-200">direct@apexrealty.example.com</span>
                  </div>
                </a>

                <div 
                  className="flex items-center gap-4 p-4 bg-slate-900 border border-slate-850 rounded-xl"
                >
                  <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-lg">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Office Headquarters</span>
                    <span className="text-sm font-bold text-slate-200">Suite 500, Prestige Blvd, Los Angeles, CA</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Times */}
            <div className="p-6 bg-slate-900 border border-slate-850 rounded-2xl space-y-4">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" /> Standard Operational Hours
              </h4>
              <div className="h-0.5 w-12 bg-amber-500" />
              <div className="space-y-2.5 text-xs text-slate-400">
                <div className="flex justify-between border-b border-slate-855 pb-2">
                  <span>Monday – Friday:</span>
                  <span className="font-semibold text-slate-200">8:00 AM – 7:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-slate-855 pb-2">
                  <span>Saturday Trainings:</span>
                  <span className="font-semibold text-slate-200">9:00 AM – 5:00 PM</span>
                </div>
                <div className="flex justify-between pb-1 text-slate-500">
                  <span>Sunday Track Rest:</span>
                  <span className="font-semibold italic">Closed for Maintenance</span>
                </div>
              </div>
            </div>

            {/* Mock Google Maps visual canvas */}
            <div className="p-4 bg-slate-900 border border-slate-850 rounded-2xl space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-450">Los Angeles Head Office Map</span>
                <span className="text-[10px] text-emerald-400">● Live Position</span>
              </div>
              <div 
                className="relative h-48 bg-slate-950 border border-slate-855 rounded-xl overflow-hidden flex flex-col items-center justify-center text-center p-4 group"
              >
                {/* Visual grid lines for style */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#020617_2px,transparent_2px),linear-gradient(to_bottom,#020617_2px,transparent_2px)] bg-[size:24px_24px] opacity-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent pointer-events-none" />
                
                <div className="p-3 bg-amber-500/10 text-amber-500 rounded-full mb-3 group-hover:scale-110 transition-transform">
                  <MapPin className="w-6 h-6 animate-bounce" />
                </div>
                <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest">Prestige Office Coordinates</h4>
                <p className="text-[10px] text-slate-500 mt-1">34.0522° N, 118.2437° W · Suite 500 Plaza</p>
                
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 px-4 py-1.5 bg-slate-900 hover:bg-amber-500 text-slate-300 hover:text-slate-950 border border-slate-805 hover:border-amber-500 text-[10px] font-bold uppercase rounded-lg tracking-wider transition-all flex items-center gap-1"
                >
                  Launch Navigation Map <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Panel: Working Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl shadow-xl">
              <div className="mb-6 space-y-1">
                <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Inquiry Dispatch</span>
                <h2 className="text-2xl font-bold uppercase tracking-tight text-slate-100">Send us a direct message</h2>
                <p className="text-xs text-slate-450 font-light leading-relaxed">
                  Fill out our secure, state-compliant inquiry sheet. All records undergo direct principal desk checks.
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Rajiv Sharma" 
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Email Address *</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="buyer@example.com" 
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000" 
                        className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Apex department *</label>
                      <select 
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
                      >
                        <option value="general">Select Target operations</option>
                        <option value="driving-school">🚗 Driving School Pre-Booking</option>
                        <option value="realty-buy">🏢 Buy Luxury Property Assets</option>
                        <option value="realty-sell">💎 Sell Estate Assets</option>
                        <option value="advisory">💼 Private Consultation with Rajiv</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Your Detailed Message *</label>
                    <textarea 
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Schedule manual SUV lesson starting next Monday / Request private bidding info on Golden Crest Villa..." 
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
                    />
                  </div>

                  <hr className="border-slate-850 my-4" />

                  <button
                    type="submit"
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-amber-500/10 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" /> Dispatch Secure Message
                  </button>

                </form>
              ) : (
                <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
                  <div className="w-16 h-16 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-full">
                    <CheckCircle className="w-10 h-10 animate-pulse-slow" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">Message Dispatched securely!</h3>
                  <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
                    Thank you <strong>{formData.name}</strong>, your secure data payload has been allocated to our <strong>{formData.department}</strong> department desk. Rajiv’s direct representatives will contact you in less than 4 business hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-slate-950 border border-slate-805 hover:bg-slate-900 text-slate-300 text-xs uppercase font-bold rounded-xl transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              )}

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
