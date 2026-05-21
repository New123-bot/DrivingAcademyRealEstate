import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, Phone, MapPin, Send, CheckCircle, Clock } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Driving School', path: '/driving-school' },
    { name: 'Real Estate', path: '/real-estate' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer id="app-footer" className="bg-slate-950 border-t border-slate-900/80 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About / Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-slate-900 rounded-lg flex items-center justify-center text-amber-500 border border-amber-500/20">
                <Compass className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-slate-100 tracking-wider leading-none uppercase">
                  Apex Group
                </span>
                <span className="text-[9px] font-semibold text-amber-500 tracking-widest uppercase leading-none mt-1">
                  Academy & Realty
                </span>
              </div>
            </Link>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Apex Group operates industry-leading professional automobile driving academies and top-tier luxury residential real estate consultancy, offering unmatched confidence and wealth protection.
            </p>
            <div className="space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="font-semibold text-amber-500">Hours:</span>
                <span>Mon – Sat: 8:00 AM – 7:00 PM</span>
              </div>
              <div className="text-slate-500 pl-6">Sunday: Closed for Training Track Rest</div>
            </div>
          </div>

          {/* Col 2: Services List */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest border-l-2 border-amber-500 pl-3">
              Elite Operations
            </h4>
            <div className="grid grid-cols-1 gap-2 text-xs">
              <Link to="/driving-school" className="hover:text-amber-500 transition-colors">
                • Luxury Passenger LMV License
              </Link>
              <Link to="/driving-school" className="hover:text-amber-500 transition-colors">
                • Rigid Heavy Commercial Trucking
              </Link>
              <Link to="/driving-school" className="hover:text-amber-500 transition-colors">
                • Defensive Crash-Prevention Clinics
              </Link>
              <Link to="/real-estate" className="hover:text-amber-500 transition-colors">
                • Luxury Villa Asset Listings
              </Link>
              <Link to="/real-estate" className="hover:text-amber-500 transition-colors">
                • High-Yield Commercial Relocations
              </Link>
              <Link to="/real-estate" className="hover:text-amber-500 transition-colors">
                • Strategic Property Acquisitions
              </Link>
            </div>
          </div>

          {/* Col 3: Navigation Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest border-l-2 border-amber-500 pl-3">
              Quick Directory
            </h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {navLinks.map((link) => (
                <Link key={link.path} to={link.path} className="hover:text-amber-500 transition-colors">
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest border-l-2 border-amber-500 pl-3">
              Apex Bulletin
            </h4>
            <p className="text-xs text-slate-400 font-light">
              Receive periodic private listings and driving safety guidelines. No spam.
            </p>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-600">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-805 text-slate-250 text-xs rounded-xl focus:outline-none focus:border-amber-500 transition-colors placeholder:text-slate-650"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 font-bold text-xs text-slate-100 rounded-xl uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 shadow"
                >
                  <Send className="w-3.5 h-3.5" /> Subscribe Bulletin
                </button>
              </form>
            ) : (
              <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2.5 text-xs text-slate-100">
                <CheckCircle className="w-5 h-5 text-amber-500 shrink-0" />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            )}
          </div>
        </div>

        <hr className="border-slate-900 my-12" />

        {/* Brand Bottom License */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-slate-500">
          <div>
            © {new Date().getFullYear()} Rajiv Chandra Operations. All rights reserved.
          </div>
          <div className="flex gap-6">
            <Link to="/about" className="hover:text-slate-450">Licensing Credentials</Link>
            <Link to="/contact" className="hover:text-slate-450">Terms of Escrow</Link>
            <Link to="/about" className="hover:text-slate-450">Safety Mandate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
