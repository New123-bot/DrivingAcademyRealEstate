import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, X, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { galleryData } from '../data/dummyData';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | 'driving' | 'property' | 'event' | 'customer'>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Filter items
  const filteredItems = useMemo(() => {
    if (filter === 'all') return galleryData;
    return galleryData.filter(item => item.category === filter);
  }, [filter]);

  const categories = [
    { id: 'all', name: 'All Media' },
    { id: 'driving', name: 'Driving Academy' },
    { id: 'property', name: 'Properties Showcase' },
    { id: 'event', name: 'Events & Galas' },
    { id: 'customer', name: 'Our Graduates & Buyers' }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* Title block */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Apex Group visual Board
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            Media Room & Gallery
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Audit standard road maneuvers, training simulator labs, and pristine interior residential designs through our curated image feeds.
          </p>
        </div>
      </div>

      {/* TABS SELECTORS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto border-b border-slate-900 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id as any)}
              className={`px-4 py-2 text-xs font-bold uppercase rounded-xl transition-all ${
                filter === cat.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-855 hover:border-slate-800'
              }`}
            >
              {cat.id === 'all' && '🌍 '}
              {cat.id === 'driving' && '🚗 '}
              {cat.id === 'property' && '🏢 '}
              {cat.id === 'event' && '✨ '}
              {cat.id === 'customer' && '🎓 '}
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* MASONRY LOOKING GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AnimatePresence mode="popLayout">
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            id="gallery-masonry-container"
          >
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                key={item.id}
                onClick={() => setSelectedImage(item.image)}
                className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden group hover:border-slate-800 transition-all cursor-pointer relative h-64 sm:h-80"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Overlying labels */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
                
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-full text-amber-500 scale-90 group-hover:scale-100 transition-all shadow">
                    <ZoomIn className="w-5 h-5" />
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 z-10 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest block mb-0.5">
                    Category: {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wider line-clamp-1">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-slate-900 border border-slate-850 rounded-2xl max-w-lg mx-auto">
            <ImageIcon className="w-10 h-10 text-slate-600 mx-auto mb-4" />
            <h3 className="font-bold text-slate-350">No Gallery Items Loaded</h3>
            <p className="text-xs text-slate-500 mt-1">We are currently verifying candidate images. Select another tab.</p>
          </div>
        )}
      </section>

      {/* LIGHTBOX MODAL OVERLAY */}
      <AnimatePresence>
        {selectedImage && (
          <div 
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md cursor-zoom-out"
            id="gallery-zoom-lightbox"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 rounded-full transition-colors focus:outline-none"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="max-h-[85vh] max-w-5xl rounded-2xl overflow-hidden border border-slate-850 relative bg-slate-900"
              onClick={(e) => e.stopPropagation()} // Stop bubbling
            >
              <img
                src={selectedImage}
                alt="Zoomed Detail"
                className="max-h-[80vh] w-auto max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="p-4 bg-slate-950/90 text-center text-xs text-slate-400 font-light border-t border-slate-900">
                Apex Archive Portfolio Reference · Secured Verification Check
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
