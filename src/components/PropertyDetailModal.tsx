import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BedDouble, Bath, Square, MapPin, Send, CheckCircle, Tag } from 'lucide-react';
import { Property } from '../data/dummyData';

interface PropertyDetailModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PropertyDetailModal({ property, isOpen, onClose }: PropertyDetailModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tourType: 'in-person',
    date: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!property) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert('Please fill out all required field details.');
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
      tourType: 'in-person',
      date: '',
      message: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          id="property-modal-overlay" 
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm overflow-y-auto cursor-pointer"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: 'spring', duration: 0.5 }}
            onClick={(e) => e.stopPropagation()}
            id="property-modal-wrapper"
            className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 cursor-default"
          >
            {/* Close Button on Top Media */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-30 p-2.5 bg-slate-950/85 border border-slate-800 backdrop-blur text-slate-300 hover:text-slate-100 rounded-full transition-all active:scale-95 shadow-md shadow-black/40"
              id="close-property-modal-btn"
              title="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Side: Images & Specs */}
              <div className="lg:col-span-7 flex flex-col bg-slate-950">
                <div className="relative h-64 sm:h-80 lg:h-[450px]">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  {/* Badge */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-amber-500 font-bold text-xs text-slate-950 rounded-full uppercase tracking-wider shadow">
                      {property.status}
                    </span>
                    <span className="px-3 py-1 bg-slate-900/90 border border-slate-800 text-amber-500 text-xs font-semibold rounded-full rounded-full-extra shadow backdrop-blur">
                      {property.type}
                    </span>
                  </div>
                  {/* Gradient shadow under text on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-amber-500 flex items-center gap-1.5 text-xs font-semibold mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {property.location}
                    </span>
                    <h3 className="text-2xl font-bold text-slate-100">{property.title}</h3>
                  </div>
                </div>

                {/* Sub row specs */}
                <div className="grid grid-cols-3 divide-x divide-slate-900 bg-slate-900 border-b border-slate-800 py-4 text-center">
                  <div className="flex flex-col items-center justify-center gap-1 text-slate-300">
                    <BedDouble className="w-5 h-5 text-amber-500" />
                    <span className="text-xs text-slate-400">Bedrooms</span>
                    <span className="text-sm font-bold">{property.beds || '—'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 text-slate-300">
                    <Bath className="w-5 h-5 text-amber-500" />
                    <span className="text-xs text-slate-400">Bathrooms</span>
                    <span className="text-sm font-bold">{property.baths || '—'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 text-slate-300">
                    <Square className="w-5 h-5 text-amber-500" />
                    <span className="text-xs text-slate-400">Area</span>
                    <span className="text-sm font-bold">{property.area}</span>
                  </div>
                </div>

                {/* Description and Amenities */}
                <div className="p-6 space-y-4">
                  <div>
                    <h4 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Luxury Overview</h4>
                    <p className="text-sm text-slate-300 leading-relaxed font-light">{property.description}</p>
                  </div>

                  <div>
                    <h4 className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Exclusive Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {property.features.map((feat, index) => (
                        <span key={index} className="px-3 py-1 bg-slate-900 border border-slate-850 rounded-lg text-xs text-slate-300">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Side: Inquiry Form */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800">
                <div>
                  <div className="mb-6">
                    <span className="text-xs font-bold text-amber-500 tracking-wider uppercase flex items-center gap-1">
                      <Tag className="w-3.5 h-3.5" /> Investment Price
                    </span>
                    <div className="text-3xl font-extrabold text-slate-100 flex items-baseline gap-1 mt-1">
                      {property.price}
                    </div>
                    <p className="text-xs text-slate-400 mt-1">Direct brokerage with official premium status check.</p>
                  </div>

                  <hr className="border-slate-800 my-4" />

                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                      <h4 className="text-sm font-semibold text-slate-200">Schedule Private Showcase</h4>
                      
                      <div>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Your Name *"
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs text-slate-300 placeholder:text-slate-600"
                        />
                      </div>

                      <div>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Email Address *"
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs text-slate-300 placeholder:text-slate-600"
                        />
                      </div>

                      <div>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Phone Number *"
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs text-slate-300 placeholder:text-slate-600"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <select
                            value={formData.tourType}
                            onChange={(e) => setFormData({ ...formData, tourType: e.target.value })}
                            className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-300 rounded-xl focus:border-amber-500 focus:outline-none text-xs"
                          >
                            <option value="in-person">In-Person Tour</option>
                            <option value="virtual">Virtual Call</option>
                          </select>
                        </div>
                        <div>
                          <input
                            type="date"
                            value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-slate-300 rounded-xl focus:border-amber-500 focus:outline-none text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <textarea
                          rows={3}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Special inquiry instructions..."
                          className="w-full px-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 text-xs text-slate-300 placeholder:text-slate-600"
                        />
                      </div>

                      <div className="flex gap-3 pt-1">
                        <button
                          type="button"
                          onClick={onClose}
                          className="flex-1 py-3 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/30 font-bold text-xs text-slate-300 rounded-xl uppercase tracking-wide transition-all active:scale-95"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="flex-[2] py-3 bg-amber-500 hover:bg-amber-600 font-bold text-xs text-slate-950 rounded-xl tracking-wider uppercase transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/10 active:translate-y-[1px]"
                        >
                          <Send className="w-4 h-4" /> Request Private Session
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="py-8 text-center flex flex-col items-center justify-center space-y-4">
                      <div className="w-12 h-12 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-full">
                        <CheckCircle className="w-8 h-8" />
                      </div>
                      <h4 className="text-lg font-bold text-slate-100">Showcase Requested!</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Thank you for your interest in <strong>{property.title}</strong>. Our premium consultant portfolio team will reach you shortly on <strong>{formData.phone}</strong> to verify credentials and lock and load your tour booking.
                      </p>
                      <button
                        onClick={handleReset}
                        className="w-full sm:w-auto px-6 py-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 font-bold uppercase tracking-wider rounded-xl transition-all"
                      >
                        Close Window
                      </button>
                    </div>
                  )}
                </div>

                <div className="text-center text-[10px] text-slate-500 mt-6 pt-4 border-t border-slate-850">
                  Dual Lic. Broker | Private Wealth Realty | Rajiv Chandra Operations
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
