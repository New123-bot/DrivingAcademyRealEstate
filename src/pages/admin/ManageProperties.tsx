import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { DBService } from '../../services/db';
import { Property } from '../../data/dummyData';
import { 
  Building2, Plus, Edit2, Trash2, X, Star, Sparkles, Check, 
  Search, SlidersHorizontal, Image, AlertTriangle, Loader2 
} from 'lucide-react';

export default function ManageProperties() {
  const routerLocation = useLocation();
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);
  
  // Image Upload Local state fallback
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string>('');

  const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm<{
    title: string;
    price: string;
    location: string;
    type: 'Villa' | 'Penthouse' | 'Townhouse' | 'Commercial' | 'Mansion';
    status: 'Buy' | 'Rent';
    beds: number;
    baths: number;
    area: string;
    image: string;
    description: string;
    featuresStr: string;
    isFeatured: boolean;
  }>({
    defaultValues: {
      type: 'Villa',
      status: 'Buy',
      beds: 3,
      baths: 2,
      isFeatured: false,
    }
  });

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const data = await DBService.getProperties();
      setProperties(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // Monitor deep routed triggers to instantly fire Add modal on render.
  useEffect(() => {
    if (routerLocation.state?.triggerAdd) {
      handleOpenCreate();
      // Clear location state history
      window.history.replaceState({}, document.title);
    }
  }, [routerLocation]);

  const handleOpenCreate = () => {
    setSelectedProperty(null);
    setImagePreviewUrl('');
    reset({
      title: '',
      price: '',
      location: '',
      type: 'Villa',
      status: 'Buy',
      beds: 3,
      baths: 2,
      area: '',
      image: '',
      description: '',
      featuresStr: 'Infinity Pool, Central AC, Intelligent Alarms, Heated Bath Garages',
      isFeatured: false
    });
    setShowModal(true);
  };

  const handleOpenEdit = (prop: Property) => {
    setSelectedProperty(prop);
    setImagePreviewUrl(prop.image);
    reset({
      title: prop.title,
      price: prop.price,
      location: prop.location,
      type: prop.type,
      status: prop.status,
      beds: prop.beds,
      baths: prop.baths,
      area: prop.area,
      image: prop.image,
      description: prop.description,
      featuresStr: prop.features?.join(', ') || '',
      isFeatured: (prop as any).isFeatured || false
    });
    setShowModal(true);
  };

  // Convert files nicely
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const resultStr = reader.result as string;
        setImagePreviewUrl(resultStr);
        setValue('image', resultStr);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (data: any) => {
    // Process input features into clean arrays
    const features = data.featuresStr
      .split(',')
      .map((f: string) => f.trim())
      .filter((f: string) => f.length > 0);

    const payload: Omit<Property, 'id'> & { isFeatured?: boolean } = {
      title: data.title,
      price: data.price,
      location: data.location,
      type: data.type,
      status: data.status,
      beds: Number(data.beds),
      baths: Number(data.baths),
      area: data.area || '2,500 Sq Ft',
      image: data.image || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80',
      description: data.description,
      features,
      isFeatured: data.isFeatured
    };

    setLoading(true);
    try {
      if (selectedProperty) {
        await DBService.updateProperty(selectedProperty.id, payload as any);
      } else {
        await DBService.addProperty(payload as any);
      }
      setShowModal(false);
      await fetchProperties();
    } catch (error) {
      alert('Operation execution failed: ' + error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    setIsDeletingId(id);
  };

  const confirmDelete = async () => {
    if (!isDeletingId) return;
    setLoading(true);
    try {
      await DBService.deleteProperty(isDeletingId);
      setIsDeletingId(null);
      await fetchProperties();
    } catch (error) {
      alert('Delete failed: ' + error);
    } finally {
      setLoading(false);
    }
  };

  // Toggle Featured badge directly in list
  const toggleFeatured = async (prop: Property) => {
    try {
      const currentVal = (prop as any).isFeatured || false;
      await DBService.updateProperty(prop.id, { isFeatured: !currentVal } as any);
      // Fast state reload
      setProperties(prev => prev.map(p => p.id === prop.id ? { ...p, isFeatured: !currentVal } as any : p));
    } catch (err) {
      console.error(err);
    }
  };

  // Filtering variables
  const filteredProperties = properties.filter((prop) => {
    const matchesSearch = prop.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          prop.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || prop.type === filterType;
    const matchesStatus = filterStatus === 'All' || prop.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  return (
    <div className="space-y-6">
      
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-850 pb-5">
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
            <Building2 className="w-5.5 h-5.5 text-amber-500" /> Manage Properties
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Create, update, and deploy premium CA Real Estate MLS listings dynamically.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-5 py-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs uppercase tracking-wider text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" /> Catalog New Listing
        </button>
      </div>

      {/* 2. System Filter & Query Panel */}
      <div className="bg-slate-900 border border-slate-850 p-4 rounded-2xl flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-grow">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500 pointer-events-none">
            <Search className="w-4 h-4" />
          </span>
          <input 
            type="text" 
            placeholder="Search listings by title, street address or state..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-xl focus:outline-none focus:border-amber-500 placeholder:text-slate-600"
          />
        </div>
        
        <div className="flex w-full md:w-auto gap-3">
          <div className="flex-1 md:flex-initial">
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 bg-slate-950 border border-slate-805 text-slate-300 text-xs rounded-xl focus:outline-none focus:border-amber-500 font-semibold"
            >
              <option value="All">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Penthouse">Penthouse</option>
              <option value="Townhouse">Townhouse</option>
              <option value="Commercial">Commercial</option>
              <option value="Mansion">Mansion</option>
            </select>
          </div>

          <div className="flex-1 md:flex-initial">
            <select 
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 bg-slate-950 border border-slate-805 text-slate-300 text-xs rounded-xl focus:outline-none focus:border-amber-500 font-semibold"
            >
              <option value="All">All Intents</option>
              <option value="Buy">For Buy</option>
              <option value="Rent">For Rent</option>
            </select>
          </div>
        </div>
      </div>

      {/* 3. Main listings list table */}
      <div className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
            <p className="text-xs text-slate-400 mt-2 font-mono">RETRIEVING APEX REALTY DIRECTORIES...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-850 bg-slate-900/50 text-slate-450 font-bold uppercase tracking-wider text-[9px]">
                  <th className="py-4 px-6">Property Title & Type</th>
                  <th className="py-4 px-4">Location address</th>
                  <th className="py-4 px-4">Pricing spec</th>
                  <th className="py-4 px-4 text-center">Featured status</th>
                  <th className="py-4 px-4">Layout layout</th>
                  <th className="py-4 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850">
                {filteredProperties.map((prop) => (
                  <tr key={prop.id} className="hover:bg-slate-850/40 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <img 
                          src={prop.image} 
                          alt={prop.title}
                          className="w-12 h-12 object-cover rounded-lg border border-slate-800"
                          referrerPolicy="no-referrer"
                        />
                        <div className="space-y-0.5">
                          <p className="font-bold text-slate-200 uppercase tracking-wide">{prop.title}</p>
                          <div className="flex gap-1.5 items-center">
                            <span className="text-[9px] uppercase font-bold text-amber-500 px-1.5 py-0.5 bg-amber-500/5 rounded">
                              {prop.type}
                            </span>
                            <span className={`text-[9px] uppercase font-semibold px-1.5 py-0.5 rounded ${
                              prop.status === 'Buy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-405'
                            }`}>
                              {prop.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-350 leading-relaxed font-light">{prop.location}</td>
                    <td className="py-4 px-4 text-amber-500 font-mono font-bold">{prop.price}</td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-center">
                        <button
                          onClick={() => toggleFeatured(prop)}
                          className={`p-1.5 rounded-lg transition-colors border ${
                            (prop as any).isFeatured 
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-450' 
                              : 'bg-slate-950 border-slate-850 text-slate-600 hover:text-slate-400'
                          }`}
                          title="Toggle featured status"
                        >
                          <Star className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-slate-400 font-mono">
                      {prop.beds} Beds • {prop.baths} Baths • {prop.area}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => handleOpenEdit(prop)}
                          className="p-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-300 hover:text-slate-100 rounded-lg transition-colors"
                          title="Edit documentation"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(prop.id)}
                          className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-950 border border-rose-500/20 rounded-lg transition-colors"
                          title="Expunge entry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredProperties.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-12 text-slate-500 italic">
                      No matching properties listings recorded.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 4. MODAL DIALOG: CREATION AND UPDATES */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8"
            >
              {/* Header */}
              <div className="p-6 bg-slate-900 border-b border-slate-850 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black uppercase text-slate-200 tracking-wider">
                    {selectedProperty ? 'Edit Property details' : 'Deploy new luxury listing'}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5 uppercase">Set architectural shapes, media tags, status parameters</p>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-slate-400 hover:text-slate-250 p-1 rounded-lg hover:bg-slate-800"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Form elements */}
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Listing Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Sunset Ridge Estate"
                      {...register('title', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                    {errors.title && <span className="text-[10px] text-rose-500 font-bold tracking-wide uppercase mt-1 block">Title is required</span>}
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Billing Price</label>
                    <input 
                      type="text" 
                      placeholder="e.g. $2,450,000 or $12,500 / mo"
                      {...register('price', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                    {errors.price && <span className="text-[10px] text-rose-500 font-bold tracking-wide uppercase mt-1 block">Price is required</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Asset Type</label>
                    <select 
                      {...register('type', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="Villa">Villa</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Townhouse">Townhouse</option>
                      <option value="Commercial">Commercial</option>
                      <option value="Mansion">Mansion</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Ownership Status</label>
                    <select 
                      {...register('status', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="Buy">For Buy</option>
                      <option value="Rent">For Rent</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Total Size (Area)</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 5,800 Sq Ft"
                      {...register('area', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Bedrooms</label>
                    <input 
                      type="number" 
                      {...register('beds', { required: true, min: 0 })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Bathrooms</label>
                    <input 
                      type="number" 
                      step="0.5"
                      {...register('baths', { required: true, min: 0 })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Location Area</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Beverly Hills, CA"
                      {...register('location', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* IMAGE SELECTOR COMPONENT CONTAINER */}
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                  <span className="text-[10px] font-bold text-slate-450 uppercase tracking-widest block">Listing Image Showcase URL</span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[9px] text-slate-500 font-semibold uppercase mb-1">Upload Local Image File</label>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full text-xs text-slate-450 file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:uppercase file:bg-slate-800 file:text-slate-300 hover:file:bg-slate-700 cursor-pointer"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-500 font-semibold uppercase mb-1">Or Paste Direct Web URL</label>
                      <input 
                        type="text" 
                        placeholder="e.g. https://images.unsplash.com/..."
                        {...register('image')}
                        value={watch('image')}
                        onChange={(e) => {
                          setValue('image', e.target.value);
                          setImagePreviewUrl(e.target.value);
                        }}
                        className="w-full px-3 py-1.5 bg-slate-900 border border-slate-805 text-slate-300 text-[11px] rounded-lg focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {imagePreviewUrl && (
                    <div className="relative w-32 h-20 overflow-hidden rounded-lg border border-slate-800">
                      <img 
                        src={imagePreviewUrl} 
                        alt="Listing Preview" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Description narrative</label>
                  <textarea 
                    rows={3} 
                    placeholder="Enter architectural detail specs..."
                    {...register('description', { required: true })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-205 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Key Selling Features (comma separated list)</label>
                  <input 
                    type="text" 
                    placeholder="Infinity Pool, High Automation, Steam Rooms, private cinemas"
                    {...register('featuresStr')}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Featured toggle selector */}
                <div className="flex items-center gap-3 pt-2">
                  <input 
                    type="checkbox" 
                    id="isFeaturedToggle"
                    {...register('isFeatured')}
                    className="w-4 h-4 bg-slate-950 border-slate-800 text-amber-500 rounded focus:ring-amber-500 focus:ring-offset-slate-900 cursor-pointer"
                  />
                  <label htmlFor="isFeaturedToggle" className="text-xs font-bold uppercase text-slate-305 cursor-pointer">
                    Promote as featured landing showcase spotlight
                  </label>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-850">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2.5 border border-slate-800 hover:border-slate-705 text-slate-400 hover:text-slate-100 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase tracking-wider rounded-xl transition-all shadow shadow-amber-500/10 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-4 h-4" /> Save documentation
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. CONFIRMATION MODAL OVERLAYS FOR expunging properties */}
      <AnimatePresence>
        {isDeletingId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 max-w-sm w-full p-6 text-center space-y-4 rounded-2xl"
            >
              <div className="mx-auto w-12 h-12 bg-rose-500/10 text-rose-500 flex items-center justify-center rounded-full">
                <AlertTriangle className="w-6 h-6 animate-bounce" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm uppercase text-slate-100 tracking-wider">Confirm Delete Proposal</h4>
                <p className="text-xs text-slate-450 leading-relaxed mt-1">
                  Are you absolutely certain you want to delete this listing? This operation is immediate and irreversibly expunged from database.
                </p>
              </div>
              <div className="flex gap-2.5 pt-2">
                <button
                  onClick={() => setIsDeletingId(null)}
                  className="flex-1 py-2.5 bg-slate-950 hover:bg-slate-850 text-slate-400 text-xs font-bold uppercase tracking-wider rounded-xl border border-slate-800 transition-all"
                >
                  Regress
                </button>
                <button
                  onClick={confirmDelete}
                  className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow shadow-rose-500/10"
                >
                  Expunge record
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
