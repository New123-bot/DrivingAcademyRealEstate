import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, UserCheck } from 'lucide-react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasPrompted, setHasPrompted] = useState(false);

  // Auto-prompt after 10s to capture interest
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen && !hasPrompted) {
        setIsOpen(true);
        setHasPrompted(true);
      }
    }, 10000);
    return () => clearTimeout(timer);
  }, [isOpen, hasPrompted]);

  const whatsappNumber = '15550000000'; // Placeholder
  const preFilledText = encodeURIComponent(
    'Hello Rajiv, I would like to inquire regarding Apex Driving Academy / Real Estate services.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Mini Support Box Popup */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-emerald-600 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 bg-slate-950 rounded-full flex items-center justify-center border border-emerald-500 overflow-hidden">
                  <span className="font-bold text-sm text-emerald-400">RC</span>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-slate-950 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Rajiv Chandra</h4>
                  <p className="text-[10px] text-emerald-100 flex items-center gap-1">
                    <UserCheck className="w-3 h-3" /> Typically replies in 5m
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-emerald-100 hover:text-white p-1 hover:bg-emerald-700/60 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Bubble contents */}
            <div className="p-4 bg-slate-950 space-y-3 max-h-60 overflow-y-auto">
              <div className="flex flex-col space-y-1 max-w-[85%] self-start bg-slate-900 p-3 rounded-2xl rounded-tl-none border border-slate-800">
                <p className="text-xs text-slate-300">
                  Welcome to Apex Academy & Realty. How can I help you find your dream property or master road confidence today?
                </p>
                <span className="text-[9px] text-slate-500 text-right">Just now</span>
              </div>
              
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-1">Quick Inquiries:</p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Rajiv, I am interested in booking Driving School Classes.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs rounded-xl transition-all flex items-center justify-between"
                  >
                    🚗 Inquire Driving Classes 
                    <span className="text-[9px] text-emerald-400">⚡ Fast</span>
                  </a>
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hi Rajiv, I am interested in exploring property listings.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs rounded-xl transition-all flex items-center justify-between"
                  >
                    🏢 Schedule Property Showing
                    <span className="text-[9px] text-emerald-400">⚡ Fast</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Footer chat box link */}
            <div className="p-3 bg-slate-900 border-t border-slate-850">
              <a
                href={`https://wa.me/${whatsappNumber}?text=${preFilledText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl tracking-wider uppercase transition-colors shadow-lg shadow-emerald-500/10"
              >
                <Send className="w-3.5 h-3.5" /> Start Custom Chat
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Floating Circle Trigger */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl focus:outline-none transition-colors border border-emerald-500/20"
        id="whatsapp-floating-btn"
      >
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-500 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
        </span>
        <MessageSquare className="w-6 h-6 animate-pulse-slow" />
      </motion.button>
    </div>
  );
}
