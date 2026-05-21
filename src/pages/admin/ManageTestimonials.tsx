import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { DBService } from '../../services/db';
import { Testimonial } from '../../data/dummyData';
import { 
  Star, Plus, Edit2, Trash2, X, Check, Loader2, AlertTriangle, MessageSquare 
} from 'lucide-react';

export default function ManageTestimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedTestimonial, setSelectedTestimonial] = useState<Testimonial | null>(null);
  
  // Local File Image state fallbacks
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<{
    name: string;
    role: string;
    business: 'Driving School' | 'Real Estate';
    rating: number;
    text: string;
    image: string;
  }>({
    defaultValues: {
      rating: 5,
      business: 'Real Estate'
    }
  });

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const data = await DBService.getTestimonials();
      setTestimonials(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleOpenCreate = () => {
    setSelectedTestimonial(null);
    setImagePreviewUrl('');
    reset({
      name: '',
      role: '',
      business: 'Real Estate',
      rating: 5,
      text: '',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (t: Testimonial) => {
    setSelectedTestimonial(t);
    setImagePreviewUrl(t.image || '');
    reset({
      name: t.name,
      role: t.role,
      business: t.business,
      rating: Number(t.rating),
      text: t.text,
      image: t.image
    });
    setShowModal(true);
  };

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
    const payload: Omit<Testimonial, 'id'> = {
      name: data.name,
      role: data.role,
      business: data.business,
      rating: Number(data.rating),
      text: data.text,
      image: data.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=156&h=156&q=80'
    };

    setLoading(true);
    try {
      if (selectedTestimonial) {
        await DBService.updateTestimonial(selectedTestimonial.id, payload);
      } else {
        await DBService.addTestimonial(payload);
      }
      setShowModal(false);
      await fetchReviews();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you certain you want to delete this customer feedback?')) return;
    setLoading(true);
    try {
      await DBService.deleteTestimonial(id);
      await fetchReviews();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* 5. Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-850 pb-5">
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
            <MessageSquare className="w-5.5 h-5.5 text-amber-500" /> Manage Testimonials
          </h1>
          <p className="text-xs text-slate-400 mt-1 uppercase">
            Deploy and promote genuine customer satisfaction reviews across business gates.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="px-5 py-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs uppercase tracking-wider text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" /> Append Testimonial
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <Loader2 className="w-6 h-6 animate-spin text-amber-500 mx-auto" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div 
              key={t.id} 
              className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors"
            >
              <div className="space-y-3">
                
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img 
                      src={t.image || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'} 
                      alt={t.name}
                      className="w-12 h-12 object-cover rounded-full border border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="text-xs font-bold text-slate-200 uppercase tracking-wide">{t.name}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{t.role}</p>
                    </div>
                  </div>
                  
                  <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded ${
                    t.business === 'Real Estate' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-450'
                  }`}>
                    {t.business}
                  </span>
                </div>

                <div className="flex text-amber-500 gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <p className="text-xs text-slate-350 italic font-light leading-relaxed">
                  "{t.text}"
                </p>

              </div>

              <div className="flex gap-2 pt-3 border-t border-slate-850">
                <button
                  onClick={() => handleOpenEdit(t)}
                  className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-300 font-bold text-[10px] uppercase rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit review
                </button>
                <button
                  onClick={() => handleDelete(t.id)}
                  className="p-2 bg-rose-500/10 hover:bg-rose-550 text-rose-400 hover:text-slate-900 rounded-lg transition-colors border border-rose-550/20"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}

          {testimonials.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-505 italic">No reviews found in this catalog.</div>
          )}
        </div>
      )}

      {/* MODAL EDITING */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-850 flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-black uppercase text-slate-200 tracking-wider">
                    {selectedTestimonial ? 'Update client testimonial' : 'Compile client review'}
                  </h3>
                  <p className="text-[10px] text-slate-500 uppercase mt-0.5">Define scores, portal targets, and client profile photolinks</p>
                </div>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-100 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Client Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Jonathan Reynolds"
                      {...register('name', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Designative Role</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Investment advisor"
                      {...register('role', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Portal target</label>
                    <select 
                      {...register('business', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="Real Estate">🏢 Luxury Real Estate</option>
                      <option value="Driving School">🏎 Driving Academy</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Star Rating (1-5)</label>
                    <select 
                      {...register('rating', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (Five Stars)</option>
                      <option value="4">⭐⭐⭐⭐ (Four Stars)</option>
                      <option value="3">⭐⭐⭐ (Three Stars)</option>
                    </select>
                  </div>
                </div>

                {/* Avatar uploader */}
                <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl space-y-3">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Client Profile Picture</span>
                  
                  <div className="grid grid-cols-1 sM:grid-cols-2 gap-4">
                    <div>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={handleFileChange}
                        className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:border-0 file:text-[9px] file:font-semibold file:uppercase file:bg-slate-800 file:text-slate-300 cursor-pointer"
                      />
                    </div>
                  </div>

                  {imagePreviewUrl && (
                    <div className="relative w-12 h-12 overflow-hidden rounded-full border border-slate-800">
                      <img 
                        src={imagePreviewUrl} 
                        alt="Profile Preview" 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">Review Testimony Transcript</label>
                  <textarea 
                    rows={4} 
                    placeholder="Describe their transaction narrative experience..."
                    {...register('text', { required: true })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-205 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-850">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2 hover:bg-slate-850 text-slate-455 text-xs font-bold uppercase rounded-lg border border-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase rounded-lg shadow-sm"
                  >
                    Activate testimony
                  </button>
                </div>

              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
