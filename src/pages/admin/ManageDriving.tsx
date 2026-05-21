import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';
import { DBService } from '../../services/db';
import { DrivingPackage } from '../../data/dummyData';
import { 
  GraduationCap, Plus, Edit2, Trash2, X, Check, Search, 
  Car, UserPlus, HelpCircle, BookOpen, AlertTriangle, Loader2 
} from 'lucide-react';

export default function ManageDriving() {
  const [activeTab, setActiveTab] = useState<'packages' | 'academy_assets'>('packages');
  const [packages, setPackages] = useState<DrivingPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<DrivingPackage | null>(null);
  
  // Custom Dynamic assets managed in localStorage/config drivers
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [instructors, setInstructors] = useState<any[]>([]);
  const [tips, setTips] = useState<any[]>([]);
  const [isDeletingId, setIsDeletingId] = useState<string | null>(null);

  // Forms registries
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<{
    name: string;
    price: string;
    duration: string;
    classes: string;
    target: string;
    vehicleType: 'Manual & Automatic' | 'Automatic Only' | 'Manual Only' | 'Heavy Duty';
    featuresStr: string;
  }>();

  const loadAllDrivingData = async () => {
    setLoading(true);
    try {
      const data = await DBService.getDrivingPackages();
      setPackages(data);

      // Load supporting assets from dynamic localStorage configurations
      const savedVehicles = JSON.parse(localStorage.getItem('apex_vehicles') || JSON.stringify([
        { id: 'v-1', model: 'Tesla Model 3 Dual-Motor', transmission: 'Automatic Only', plate: 'APX-AUTO' },
        { id: 'v-2', model: 'BMW M2 Track Trainer', transmission: 'Manual Only', plate: 'APX-SHIF' },
        { id: 'v-3', model: 'Volvo CDL Rigid Truck', transmission: 'Heavy Duty', plate: 'APX-CDL' }
      ]));
      setVehicles(savedVehicles);

      const savedInstructors = JSON.parse(localStorage.getItem('apex_instructors') || JSON.stringify([
        { id: 'ins-1', name: 'Linda Vance', specialty: 'Beginner exposure phobias overcoming', cert: 'CA Licensed Senior DMV pro' },
        { id: 'ins-2', name: 'Marcus Broady', specialty: 'CDL Heavy duty rigid operations', cert: 'Commercial Fleet director' }
      ]));
      setInstructors(savedInstructors);

      const savedTips = JSON.parse(localStorage.getItem('apex_tips') || JSON.stringify([
        { id: 'tip-1', title: 'Managing narrow highway drifts', content: 'Anchor vision far down the road rather than on immediately adjacent tarmac side rails.' },
        { id: 'tip-2', title: 'Wet weather emergency braking', content: 'Align your tires completely straight before applying threshold brake locks on ABS lines.' }
      ]));
      setTips(savedTips);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllDrivingData();
  }, []);

  const handleOpenCreate = () => {
    setSelectedPackage(null);
    reset({
      name: '',
      price: '',
      duration: '',
      classes: '',
      target: '',
      vehicleType: 'Manual & Automatic',
      featuresStr: 'Dual-control vehicles, Professional instructors check, DMV booking assistance'
    });
    setShowModal(true);
  };

  const handleOpenEdit = (pkg: DrivingPackage) => {
    setSelectedPackage(pkg);
    reset({
      name: pkg.name,
      price: pkg.price,
      duration: pkg.duration,
      classes: pkg.classes,
      target: pkg.target,
      vehicleType: pkg.vehicleType,
      featuresStr: pkg.features?.join(', ') || ''
    });
    setShowModal(true);
  };

  const onSubmit = async (data: any) => {
    const features = data.featuresStr
      .split(',')
      .map((f: string) => f.trim())
      .filter((f: string) => f.length > 0);

    const payload: Omit<DrivingPackage, 'id'> = {
      name: data.name,
      price: data.price,
      duration: data.duration,
      classes: data.classes,
      target: data.target,
      vehicleType: data.vehicleType,
      features
    };

    setLoading(true);
    try {
      if (selectedPackage) {
        await DBService.updateDrivingPackage(selectedPackage.id, payload);
      } else {
        await DBService.addDrivingPackage(payload);
      }
      setShowModal(false);
      await loadAllDrivingData();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (id: string) => {
    setIsDeletingId(id);
  };

  const confirmDelete = async () => {
    if (!isDeletingId) return;
    setLoading(true);
    try {
      await DBService.deleteDrivingPackage(isDeletingId);
      setIsDeletingId(null);
      await loadAllDrivingData();
    } catch (err) {
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  // --- INTERACTIVE SAVE FUNCTIONS FOR TAB 2 (VEHICLES, INSTRUCTORS, TIPS) ---
  const saveVehiclesState = (newVehicles: any[]) => {
    localStorage.setItem('apex_vehicles', JSON.stringify(newVehicles));
    setVehicles(newVehicles);
  };

  const addVehicle = () => {
    const model = prompt('Enter Training Vehicle Model name (e.g., Mercedes-Benz Track):');
    if (!model) return;
    const transmission = prompt('Enter transmission type (Manual Only / Automatic Only / Heavy Duty):') || 'Automatic Only';
    const plate = prompt('Enter vehicle registration Plate (e.g. APX-990):') || 'APX-NEW';
    
    const updated = [...vehicles, { id: 'v-' + Date.now(), model, transmission, plate }];
    saveVehiclesState(updated);
  };

  const deleteVehicle = (id: string) => {
    const updated = vehicles.filter(v => v.id !== id);
    saveVehiclesState(updated);
  };

  const saveInstructorsState = (newIns: any[]) => {
    localStorage.setItem('apex_instructors', JSON.stringify(newIns));
    setInstructors(newIns);
  };

  const addInstructor = () => {
    const name = prompt('Enter Professional Coach Full Name:');
    if (!name) return;
    const specialty = prompt('Enter specialty coaching focus (e.g. skid controls):') || 'Peak traffic exposure clinics';
    const cert = prompt('Enter credentials/certifications details (e.g. Senior State DMV Licensed):') || 'Licensed DMV pro';

    const updated = [...instructors, { id: 'ins-' + Date.now(), name, specialty, cert }];
    saveInstructorsState(updated);
  };

  const deleteInstructor = (id: string) => {
    const updated = instructors.filter(ins => ins.id !== id);
    saveInstructorsState(updated);
  };

  const saveTipsState = (newTips: any[]) => {
    localStorage.setItem('apex_tips', JSON.stringify(newTips));
    setTips(newTips);
  };

  const addTip = () => {
    const title = prompt('Enter Driving Academy Tip Title (e.g. Blind Spots control):');
    if (!title) return;
    const content = prompt('Enter actionable, brief coaching lesson content:') || 'Maintain focus at mirrors.';
    
    const updated = [...tips, { id: 'tip-' + Date.now(), title, content }];
    saveTipsState(updated);
  };

  const deleteTip = (id: string) => {
    const updated = tips.filter(t => t.id !== id);
    saveTipsState(updated);
  };

  return (
    <div className="space-y-6">
      
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-850 pb-5">
        <div>
          <h1 className="text-xl font-extrabold uppercase tracking-widest text-slate-100 flex items-center gap-2">
            <GraduationCap className="w-5.5 h-5.5 text-amber-500" /> Manage Driving Academy
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Build student curriculums, list specialized instructors, configure training vehicle fleets, and share highway safety tips.
          </p>
        </div>
        {activeTab === 'packages' && (
          <button
            onClick={handleOpenCreate}
            className="px-5 py-3 bg-amber-500 hover:bg-amber-600 font-extrabold text-xs uppercase tracking-wider text-slate-950 rounded-xl transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4.5 h-4.5" /> Launch Lesson Package
          </button>
        )}
      </div>

      {/* 2. TABBED HEADERS MENU */}
      <div className="flex border-b border-slate-850 gap-6 text-xs uppercase font-extrabold tracking-widest">
        <button
          onClick={() => setActiveTab('packages')}
          className={`pb-3 transition-colors ${
            activeTab === 'packages' 
              ? 'text-amber-500 border-b-2 border-amber-500 font-black' 
              : 'text-slate-400 hover:text-slate-205'
          }`}
        >
          🎓 Curriculum Packages
        </button>
        <button
          onClick={() => setActiveTab('academy_assets')}
          className={`pb-3 transition-colors ${
            activeTab === 'academy_assets' 
              ? 'text-amber-500 border-b-2 border-amber-500 font-black' 
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          🚘 Training Fleet, Staff, & Tips
        </button>
      </div>

      {loading ? (
        <div className="p-12 text-center">
          <Loader2 className="w-8 h-8 text-amber-500 animate-spin mx-auto" />
          <p className="text-xs text-slate-400 mt-2 font-mono">LOADING PORTAL DATA INTEGRITY...</p>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          {activeTab === 'packages' ? (
            
            // --- TAB 1: SYLLABUS LIST GIRD ---
            <motion.div
              key="packages"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              {packages.map((pkg) => (
                <div 
                  key={pkg.id} 
                  className="bg-slate-900 border border-slate-850 rounded-2xl p-6 space-y-4 hover:border-slate-700 transition-colors relative flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-[9px] font-bold text-amber-500 uppercase px-2 py-0.5 bg-amber-500/5 border border-amber-500/10 rounded-full">
                          {pkg.vehicleType}
                        </span>
                        <h3 className="text-base font-black text-slate-100 uppercase mt-2 tracking-wide leading-tight">{pkg.name}</h3>
                      </div>
                      <span className="text-lg font-black text-amber-500 font-mono tracking-wide">{pkg.price}</span>
                    </div>
                    
                    <div className="text-[10px] text-slate-400 font-mono flex gap-4">
                      <span>⏱ {pkg.duration}</span>
                      <span>⚙️ {pkg.classes}</span>
                    </div>

                    <p className="text-xs text-slate-450 leading-relaxed font-light">{pkg.target}</p>

                    <div className="border-t border-slate-850 pt-3 space-y-1.5">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 block">Syllabus Highlights:</span>
                      <ul className="grid grid-cols-1 gap-1 text-[11px] text-slate-350">
                        {pkg.features?.map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                            <span className="line-clamp-1">{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex gap-2 border-t border-slate-850 pt-4 mt-2">
                    <button
                      onClick={() => handleOpenEdit(pkg)}
                      className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-855 text-slate-300 font-bold text-[10px] uppercase tracking-wider rounded-xl transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit2 className="w-3.5 h-3.5" /> Modify Details
                    </button>
                    <button
                      onClick={() => handleDelete(pkg.id)}
                      className="p-2 bg-rose-500/10 hover:bg-rose-500 text-rose-450 hover:text-slate-950 border border-rose-500/15 rounded-xl transition-all"
                      title="Decommission package"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            
            // --- TAB 2: TRAINING FLEETS, STAFFS AND TIPS ---
            <motion.div
              key="academy_assets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-8"
            >
              
              {/* Fleet array panel */}
              <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-850 pb-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-widest">Active Training Vehicle Fleet</h3>
                    <p className="text-xs text-slate-450">Licensed vehicle configs used during simulator and practical road sessions.</p>
                  </div>
                  <button
                    onClick={addVehicle}
                    className="p-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Register Car
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vehicles.map((v) => (
                    <div key={v.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-center">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-200 uppercase">{v.model}</p>
                        <p className="text-[9px] font-semibold text-amber-500 uppercase">{v.transmission}</p>
                        <span className="inline-block text-[9px] text-slate-500 font-mono font-bold bg-slate-900 border border-slate-850 px-2 py-0.5 rounded">
                          REG: {v.plate}
                        </span>
                      </div>
                      <button
                        onClick={() => deleteVehicle(v.id)}
                        className="p-1 px-2 bg-rose-500/10 hover:bg-rose-550 text-rose-400 hover:text-slate-950 rounded text-[10px]"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Staff and instructors panel */}
              <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-850 pb-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-widest">Professional Coaching Staff</h3>
                    <p className="text-xs text-slate-450 font-light">DMV Certified track instructors managing Student lesson bookings.</p>
                  </div>
                  <button
                    onClick={addInstructor}
                    className="p-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1"
                  >
                    <UserPlus className="w-3.5 h-3.5" /> Append Instructor
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {instructors.map((ins) => (
                    <div key={ins.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-center">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                          <p className="text-xs font-bold text-slate-200 uppercase">{ins.name}</p>
                        </div>
                        <p className="text-[10px] text-slate-400 font-light leading-relaxed"><strong className="text-slate-300">Specialty:</strong> {ins.specialty}</p>
                        <p className="text-[9px] text-slate-500 italic">{ins.cert}</p>
                      </div>
                      <button
                        onClick={() => deleteInstructor(ins.id)}
                        className="p-1 px-2 bg-rose-500/10 hover:bg-rose-500 text-rose-455 hover:text-slate-950 rounded text-[10px]"
                      >
                        Decommission
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Driving Tips, and advice center */}
              <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
                <div className="flex justify-between items-center border-b border-slate-850 pb-4">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-200 uppercase tracking-widest">Academy Driving Tips & Guides</h3>
                    <p className="text-xs text-slate-450 font-light">Public safety tips rendered at the academy storefront portal.</p>
                  </div>
                  <button
                    onClick={addTip}
                    className="p-2 py-1.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 rounded-lg text-[10px] font-bold uppercase tracking-wider text-amber-500 flex items-center gap-1"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Add Guide Tip
                  </button>
                </div>

                <div className="space-y-3">
                  {tips.map((t) => (
                    <div key={t.id} className="p-4 bg-slate-950 border border-slate-850 rounded-xl flex justify-between items-start gap-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-bold text-slate-200 uppercase pl-2 border-l border-amber-500">{t.title}</p>
                        <p className="text-[11px] text-slate-400 font-light leading-relaxed">{t.content}</p>
                      </div>
                      <button
                        onClick={() => deleteTip(t.id)}
                        className="p-1 px-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-950 rounded text-[10px]"
                      >
                        Ex-list
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* --- ADD/EDIT MODAL FOR TAB 1 PACKAGES --- */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-850 flex justify-between items-center">
                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-200 tracking-wider">
                    {selectedPackage ? 'Update Academy Package' : 'Catalog New Academy Syllabus'}
                  </h3>
                  <p className="text-[10px] text-slate-505 uppercase">Drafting lessons tiers and simulator timings configs</p>
                </div>
                <button 
                  onClick={() => setShowModal(false)}
                  className="text-slate-400 hover:text-slate-100 p-1 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Package Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Extreme Defensive Drills Pass"
                    {...register('name', { required: true })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Tuition Pricing</label>
                    <input 
                      type="text" 
                      placeholder="e.g. $450"
                      {...register('price', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Estimated Duration</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 4 Weeks"
                      {...register('duration', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Practice & Theory Labs</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 15 Practical + 5 Theory"
                      {...register('classes', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Vehicle Transmission</label>
                    <select 
                      {...register('vehicleType', { required: true })}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-350 text-xs rounded-lg focus:outline-none focus:border-amber-500 font-bold"
                    >
                      <option value="Manual & Automatic">Manual & Automatic</option>
                      <option value="Automatic Only">Automatic Only</option>
                      <option value="Manual Only">Manual Only</option>
                      <option value="Heavy Duty">Heavy Duty CDL Pass</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Target Audience</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Complete beginners, or licensed drivers seeking refresher track passes"
                    {...register('target', { required: true })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Key Curriculum features (comma separated list)</label>
                  <input 
                    type="text" 
                    placeholder="Dual-control models, Confidence simulator logs, DMV schedule test"
                    {...register('featuresStr', { required: true })}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-805 text-slate-200 text-xs rounded-lg focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-850">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 py-2 hover:bg-slate-850 text-slate-400 hover:text-slate-100 text-xs font-bold uppercase rounded-lg border border-slate-800"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase rounded-lg shadow-sm"
                  >
                    Save Syllabus
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DELETE DIALOG OVERLAY */}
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
                <h4 className="font-extrabold text-sm uppercase text-slate-100 tracking-wider">Decommission Package?</h4>
                <p className="text-xs text-slate-450 mt-1 leading-relaxed">
                  Are you entirely certain you want to expunge this training curriculum? Licensed student tracks might freeze.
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
                  className="flex-1 py-2.5 bg-rose-500 hover:bg-rose-600 text-slate-950 text-xs font-black uppercase tracking-wider rounded-xl transition-all shadow-md shadow-rose-500/10"
                >
                  Expunge Syllabus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
