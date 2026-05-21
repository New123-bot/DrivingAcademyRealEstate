import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DBService } from '../../services/db';
import { GalleryItem } from '../../data/dummyData';
import { 
  ImageIcon, Plus, Trash2, X, Check, Search, 
  Sparkles, Filter, Grid, HelpCircle, Loader2, UploadCloud 
} from 'lucide-react';

export default function ManageGallery() {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'driving' | 'property' | 'event' | 'customer'>('all');
  
  // Interactive additions state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'driving' | 'property' | 'event' | 'customer'>('driving');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const fetchItems = async () => {
    setLoading(true);
    try {
      const data = await DBService.getGalleryItems();
      setGalleryItems(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      // Process file conversion
      const file = files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        const resultStr = reader.result as string;
        setImagePreviewUrl(resultStr);
        setImageUrl(resultStr);
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl || !title) {
      alert('Please select a file or paste a web URL, along with a title.');
      return;
    }

    setLoading(true);
    try {
      await DBService.addGalleryItem({
        title,
        category,
        image: imageUrl
      });
      
      // Clean up inputs on success
      setTitle('');
      setImageUrl('');
      setImagePreviewUrl('');
      await fetchItems();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAsset = async (id: string) => {
    if (!confirm('Are you certain you want to delete this media asset?')) return;
    setLoading(true);
    try {
      await DBService.deleteGalleryItem(id);
      await fetchItems();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredItems = galleryItems.filter(item => {
    if (categoryFilter === 'all') return true;
    return item.category === categoryFilter;
  });

  return (
    <div className="space-y-6">
      
      {/* 1. Header description */}
      <div className="border-b border-slate-850 pb-5">
        <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
          <ImageIcon className="w-5.5 h-5.5 text-amber-500" /> Gallery & Media center
        </h1>
        <p className="text-xs text-slate-400 mt-1 uppercase font-light">
          Configure showcase images across categories and manage real storage folders.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: UPLOAD CONTROLIER */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-850 p-6 rounded-2xl h-fit space-y-4">
          <div>
            <h3 className="text-xs font-black uppercase text-slate-200 tracking-wider">Catalog Media Asset</h3>
            <p className="text-[9px] text-slate-500 uppercase mt-0.5">Append images instantly using files or hotlinks</p>
          </div>
          <div className="h-0.5 w-8 bg-amber-500" />

          <form onSubmit={handleAddAsset} className="space-y-4 pt-2">
            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Asset Caption Title</label>
              <input 
                type="text" 
                placeholder="e.g. Parallel parking simulator clinic"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Asset Category Tag</label>
              <select 
                value={category}
                onChange={(e: any) => setCategory(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
              >
                <option value="driving">🏎 Driving Academy</option>
                <option value="property">🏢 Luxury Real Estate</option>
                <option value="event">🎉 Special Events Operations</option>
                <option value="customer">🤝 Customers & DMV completions</option>
              </select>
            </div>

            {/* Upload Area */}
            <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Choose Source File</span>
              
              <div className="space-y-3">
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[9px] file:font-semibold file:uppercase file:bg-slate-800 file:text-slate-350 hover:file:bg-slate-700 cursor-pointer"
                />

                <div className="text-center text-[10px] text-slate-600 font-bold uppercase">-- OR --</div>

                <input 
                  type="text" 
                  placeholder="Paste direct Unsplash / Web image URL..."
                  value={imageUrl}
                  onChange={(e) => {
                    setImageUrl(e.target.value);
                    setImagePreviewUrl(e.target.value);
                  }}
                  className="w-full px-3 py-1.5 bg-slate-900 border border-slate-805 text-[11px] text-slate-300 rounded-lg focus:outline-none focus:border-amber-500 placeholder:text-slate-650"
                />
              </div>

              {imagePreviewUrl && (
                <div className="relative w-full h-28 overflow-hidden rounded-lg border border-slate-805">
                  <img 
                    src={imagePreviewUrl} 
                    alt="Active Preview" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      setImagePreviewUrl('');
                      setImageUrl('');
                    }}
                    className="absolute top-1 right-1 p-1 bg-slate-950/80 rounded"
                  >
                    <X className="w-3.5 h-3.5 text-rose-500" />
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={isUploading}
              className="w-full py-2.5 bg-amber-500 hover:bg-amber-600 font-bold text-xs uppercase text-slate-950 tracking-widest rounded-xl transition-all shadow shadow-amber-500/5 cursor-pointer flex items-center justify-center gap-1"
            >
              {isUploading ? 'Encoding...' : 'Deploy to Showcase'}
            </button>
          </form>
        </div>

        {/* RIGHT COLUMN: LISTING GRID */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* Filtering buttons row */}
          <div className="flex flex-wrap gap-2 text-[10px] uppercase font-bold tracking-wider">
            {[
              { id: 'all', label: 'All files' },
              { id: 'driving', label: 'Academy' },
              { id: 'property', label: 'Realty assets' },
              { id: 'event', label: 'Events' },
              { id: 'customer', label: 'Success stories' }
            ].map((tag) => (
              <button
                key={tag.id}
                onClick={() => setCategoryFilter(tag.id as any)}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  categoryFilter === tag.id 
                    ? 'bg-amber-500 border-amber-500 text-slate-950' 
                    : 'bg-slate-900 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>

          {/* Asset showcase grid */}
          <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl">
            {loading ? (
              <div className="text-center py-12">
                <Loader2 className="w-6 h-6 animate-spin text-amber-500 mx-auto" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden group hover:border-slate-700 transition-colors relative"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-950/80 border border-slate-800 text-[9px] uppercase font-bold tracking-wider rounded text-amber-500">
                        {item.category}
                      </span>
                    </div>

                    <div className="p-3.5 flex justify-between items-center gap-2">
                      <p className="text-xs font-bold text-slate-300 uppercase truncate" title={item.title}>
                        {item.title}
                      </p>
                      <button
                        onClick={() => handleDeleteAsset(item.id)}
                        className="p-1 px-1.5 bg-rose-500/10 hover:bg-rose-500 border border-rose-500/20 text-rose-400 hover:text-slate-950 rounded transition-all flex-shrink-0"
                        title="Delete image asset"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                
                {filteredItems.length === 0 && (
                  <div className="col-span-full py-12 text-center text-slate-500 italic">No media assets found in this folder.</div>
                )}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
