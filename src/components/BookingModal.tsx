import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, User, Mail, Phone, BookOpen, CheckCircle, Car } from 'lucide-react';
import { drivingPackagesData } from '../data/dummyData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId?: string;
}

export default function BookingModal({ isOpen, onClose, selectedPackageId }: BookingModalProps) {
  const [packageId, setPackageId] = useState(selectedPackageId || drivingPackagesData[0].id);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: 'morning',
    licenseNeed: 'no',
    notes: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Sync state if selectedPackageId changes
  if (selectedPackageId && selectedPackageId !== packageId) {
    setPackageId(selectedPackageId);
  }

  const activePackage = drivingPackagesData.find(p => p.id === packageId) || drivingPackagesData[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone || !formData.date) {
      alert('Please fill in all required fields.');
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
      date: '',
      timeSlot: 'morning',
      licenseNeed: 'no',
      notes: '',
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="booking-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            id="booking-modal-card"
            className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 bg-slate-950 border-b border-slate-850">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-500/10 rounded-lg">
                  <Car className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-100">Book Driving Class</h3>
                  <p className="text-xs text-slate-400">Professional one-on-one custom lessons</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-full transition-colors"
                id="close-booking-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Select Package */}
                  <div>
                    <label className="block text-xs font-semibold text-amber-500 uppercase tracking-wider mb-2">
                      Select Training Course
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {drivingPackagesData.map((pkg) => (
                        <div
                          key={pkg.id}
                          onClick={() => setPackageId(pkg.id)}
                          className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                            packageId === pkg.id
                              ? 'border-amber-500 bg-amber-500/5'
                              : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <span className="font-medium text-slate-200 text-sm">{pkg.name}</span>
                            <span className="text-xs font-bold text-amber-500">{pkg.price}</span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{pkg.duration} · {pkg.classes}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Personal info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                        Your Full Name *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Rajiv Sharma"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors placeholder:text-slate-600 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@example.com"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors placeholder:text-slate-600 text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                          <Phone className="w-4 h-4" />
                        </span>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (555) 000-0000"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors placeholder:text-slate-600 text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                        Preferred Start Date *
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                          <Calendar className="w-4 h-4" />
                        </span>
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Radios */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">
                        Preferred Shift
                      </label>
                      <div className="flex gap-4">
                        {['morning', 'afternoon', 'evening'].map((slot) => (
                          <label key={slot} className="flex items-center gap-2 text-slate-300 text-sm capitalize cursor-pointer">
                            <input
                              type="radio"
                              name="timeSlot"
                              checked={formData.timeSlot === slot}
                              onChange={() => setFormData({ ...formData, timeSlot: slot })}
                              className="text-amber-500 focus:ring-amber-500 focus:ring-0 bg-slate-950 border-slate-800"
                            />
                            {slot}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">
                        Need Licensing Assistance?
                      </label>
                      <div className="flex gap-4">
                        {[
                          { val: 'yes', label: 'Yes' },
                          { val: 'no', label: 'No' },
                        ].map((item) => (
                          <label key={item.val} className="flex items-center gap-2 text-slate-300 text-sm cursor-pointer">
                            <input
                              type="radio"
                              name="licenseNeed"
                              checked={formData.licenseNeed === item.val}
                              onChange={() => setFormData({ ...formData, licenseNeed: item.val })}
                              className="text-amber-500 focus:ring-amber-500 focus:ring-0 bg-slate-950 border-slate-800"
                            />
                            {item.label}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase mb-1">
                      Additional Messages / Driving Experience Notes
                    </label>
                    <textarea
                      rows={2}
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="e.g. Total beginner / seeking highway confidence / etc."
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-800 text-slate-100 rounded-xl focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500 transition-colors placeholder:text-slate-600 text-sm"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="flex-1 py-3 border border-slate-800 hover:border-slate-700 font-medium text-sm text-slate-300 rounded-xl hover:bg-slate-800/40 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-amber-500 hover:bg-amber-600 font-semibold text-sm text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:translate-y-[1px]"
                    >
                      Confirm Booking Session
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center flex flex-col items-center justify-center">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15 }}
                    className="w-16 h-16 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-full mb-4"
                  >
                    <CheckCircle className="w-10 h-10" />
                  </motion.div>
                  <h4 className="text-2xl font-bold text-slate-100 mb-2">Class Scheduled Successfully!</h4>
                  <p className="text-slate-400 max-w-md text-sm mb-6">
                    Congratulations <strong>{formData.name}</strong>, your seat for the <span className="text-amber-500 font-semibold">{activePackage.name}</span> package has been set starting <strong>{formData.date}</strong> ({formData.timeSlot} shift).
                  </p>
                  <div className="p-4 bg-slate-950/60 border border-slate-800/85 rounded-xl w-full max-w-sm text-left mb-6 space-y-2 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Contact Number:</span>
                      <span className="font-medium text-slate-200">{formData.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Scheduled Package:</span>
                      <span className="font-medium text-amber-500">{activePackage.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Licensing Care:</span>
                      <span className="font-medium text-slate-200 capitalize">{formData.licenseNeed}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 font-semibold text-xs text-slate-950 rounded-xl transition-all tracking-wider uppercase"
                  >
                    Close Portal
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
