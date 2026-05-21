import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, SlidersHorizontal, MapPin, BedDouble, Bath, Square, 
  ArrowUpRight, Phone, ShieldCheck, Gem, BarChart3, HelpCircle 
} from 'lucide-react';
import { propertiesData, investmentHighlights } from '../data/dummyData';
import { Property } from '../data/dummyData';

interface RealEstateProps {
  onOpenProperty: (prop: Property) => void;
}

export default function RealEstate({ onOpenProperty }: RealEstateProps) {
  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [bedsFilter, setBedsFilter] = useState<string>('All');

  // Compute filtered properties on the fly
  const filteredProperties = useMemo(() => {
    return propertiesData.filter((prop) => {
      // 1. Text Search matching title or location
      const matchesSearch = 
        prop.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prop.location.toLowerCase().includes(searchQuery.toLowerCase());

      // 2. Buy / Rent Status Match
      const matchesStatus = statusFilter === 'All' || prop.status === statusFilter;

      // 3. Type Match
      const matchesType = typeFilter === 'All' || prop.type === typeFilter;

      // 4. Beds Match
      let matchesBeds = true;
      if (bedsFilter !== 'All') {
        const requiredBeds = parseInt(bedsFilter, 10);
        matchesBeds = prop.beds >= requiredBeds;
      }

      return matchesSearch && matchesStatus && matchesType && matchesBeds;
    });
  }, [searchQuery, statusFilter, typeFilter, bedsFilter]);

  const uniqueTypes = ['All', 'Villa', 'Penthouse', 'Townhouse', 'Mansion', 'Commercial'];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* Page Heading Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Elite Residential & Commercial Brokerage
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            Luxury Real Estate Catalog
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Browse verified high-value estate candidacies, fully secure commercial zoning developments, and elite oceanfront structures.
          </p>
        </div>
      </div>

      {/* SEARCH & FILTERS BAR BOX */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl shadow-xl space-y-4">
          
          <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-300 uppercase tracking-widest">
            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
            <span>Search & Filter Engine</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* 1. Keyword search */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search location or title..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-805 text-slate-100 text-xs rounded-xl focus:border-amber-500 focus:outline-none transition-colors"
                id="property-search-input"
              />
            </div>

            {/* 2. Status Segmented */}
            <div className="flex bg-slate-950 border border-slate-805 rounded-xl p-1 justify-between items-center">
              {['All', 'Buy', 'Rent'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st as any)}
                  className={`flex-1 py-1.5 text-[10px] font-bold uppercase rounded-lg transition-all ${
                    statusFilter === st
                      ? 'bg-amber-500 text-slate-950 font-extrabold shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {/* 3. Dropdown Types */}
            <div>
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-xs text-slate-350 rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="All">All Categories</option>
                {uniqueTypes.filter(t => t !== 'All').map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* 4. Bed count filter */}
            <div>
              <select
                value={bedsFilter}
                onChange={(e) => setBedsFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-950 border border-slate-805 text-xs text-slate-350 rounded-xl focus:outline-none focus:border-amber-500 transition-colors"
              >
                <option value="All">Any Bedrooms</option>
                <option value="3">3+ Bedrooms</option>
                <option value="5">5+ Bedrooms</option>
              </select>
            </div>

          </div>

          {/* Results count text */}
          <div className="flex justify-between items-center pt-2 text-[11px] text-slate-500 font-light">
            <span>Showing {filteredProperties.length} candidate listings match filters</span>
            {(searchQuery || statusFilter !== 'All' || typeFilter !== 'All' || bedsFilter !== 'All') && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setTypeFilter('All');
                  setBedsFilter('All');
                }}
                className="text-amber-500 uppercase font-bold tracking-wider hover:underline"
              >
                Clear All Filter Options
              </button>
            )}
          </div>
        </div>
      </section>

      {/* PROPERTIES CATAGOLOGY GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <AnimatePresence mode="popLayout">
          {filteredProperties.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              id="property-listings-grid"
            >
              {filteredProperties.map((prop) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={prop.id}
                  className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden group hover:border-slate-800 transition-all shadow-xl flex flex-col justify-between"
                >
                  <div>
                    {/* Media container */}
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={prop.image} 
                        alt={prop.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Status pill badges */}
                      <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                        <span className="px-2.5 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase rounded-full">
                          {prop.status}
                        </span>
                        <span className="px-2.5 py-0.5 bg-slate-950/90 border border-slate-800 text-amber-500 text-[10px] uppercase rounded-full font-medium">
                          {prop.type}
                        </span>
                      </div>
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-4 left-4 font-bold text-lg text-slate-100">
                        {prop.price}
                      </div>
                    </div>

                    {/* Meta container */}
                    <div className="p-5 space-y-3">
                      <div>
                        <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-500" />
                          {prop.location}
                        </span>
                        <h3 className="text-base font-bold text-slate-200 mt-1.5 group-hover:text-amber-500 transition-colors line-clamp-1">
                          {prop.title}
                        </h3>
                      </div>

                      <p className="text-xs text-slate-400 font-light leading-relaxed line-clamp-2">
                        {prop.description}
                      </p>

                      <div className="flex justify-between items-center text-xs text-slate-450 py-3 border-y border-slate-850 font-light">
                        <span className="flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-amber-500" /> Rooms: <strong>{prop.beds || '—'}</strong>
                        </span>
                        <span className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-amber-500" /> Baths: <strong>{prop.baths || '—'}</strong>
                        </span>
                        <span className="flex items-center gap-1">
                          <Square className="w-3.5 h-3.5 text-amber-500" /> Area: <strong>{prop.area}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 pt-0">
                    <button
                      onClick={() => onOpenProperty(prop)}
                      className="w-full py-2.5 bg-slate-950 hover:bg-amber-500 text-slate-300 hover:text-slate-950 border border-slate-850 hover:border-amber-500 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                    >
                      Browse Portfolio Specs
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-slate-900 border border-slate-850 rounded-2xl"
            >
              <Gem className="w-10 h-10 text-slate-500 mx-auto animate-bounce mb-4" />
              <h3 className="text-lg font-bold text-slate-300">No Matching Properties Found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-light leading-relaxed">
                We periodically rotate off-market luxury listings. Change your query or contact Rajiv Chandra’s Private Registry directly.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                  setTypeFilter('All');
                  setBedsFilter('All');
                }}
                className="mt-4 px-4 py-2 bg-slate-950 border border-slate-850 hover:bg-slate-800 text-xs font-semibold text-slate-300 rounded-xl"
              >
                Reset Search Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* INVESTMENT HIGHLIGHTS PANEL */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Financial Safeguards & Yields</span>
            <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight mt-1">Strategic Real Estate Highlights</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {investmentHighlights.map((hl, idx) => (
              <div key={idx} className="p-6 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden group hover:border-slate-800 transition-colors">
                <div className="mb-4 text-amber-500">
                  {idx === 0 && <BarChart3 className="w-8 h-8" />}
                  {idx === 1 && <ShieldCheck className="w-8 h-8" />}
                  {idx === 2 && <Gem className="w-8 h-8" />}
                </div>
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide mb-2">{hl.title}</h4>
                <p className="text-xs text-slate-450 font-light leading-relaxed">{hl.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT CONSULTANT DETAILS SUMMARY SECTION */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-slate-900 border border-slate-850 p-6 sm:p-10 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-amber-500" />
          
          <div className="space-y-3 max-w-xl">
            <span className="text-[10px] uppercase font-bold text-amber-500 tracking-widest">Dual Professional Consultation</span>
            <h3 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-slate-100">
              Seek off-market candidates with Rajiv Chandra
            </h3>
            <p className="text-xs text-slate-400 font-light leading-relaxed">
              Nearly 40% of luxury family sales are settled off-market. Rajiv offers secure credential verifications, direct seller matchups, and structured legal escrows that insulate your wealth perfectly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 min-w-[200px] w-full md:w-auto text-center">
            <a
              href="tel:+15550000000"
              className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow flex items-center justify-center gap-1.5"
            >
              <Phone className="w-4 h-4" /> Call Broker
            </a>
            <a
              href="mailto:rajiv.chandra@apex.example.com"
              className="px-6 py-3 bg-slate-950 hover:bg-slate-850 text-slate-200 border border-slate-805 font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center"
            >
              Inquire Email
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
