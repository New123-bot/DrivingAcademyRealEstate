import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, Shield, Award, Users, ChevronDown, Check, Star, CornerDownRight, 
  Tv, Compass, HelpCircle, FileText, AlertCircle 
} from 'lucide-react';
import { drivingPackagesData, faqData, drivingTips } from '../data/dummyData';

interface DrivingSchoolProps {
  onOpenBooking: (packageId?: string) => void;
}

export default function DrivingSchool({ onOpenBooking }: DrivingSchoolProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const vehicleFleet = [
    {
      name: 'Luxury Custom Sedan',
      type: 'Honda Accord Touring (Manual / Auto)',
      specs: 'Fitted dual-brakes, extra-wide interior view, standard learner mirrors.',
      image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=400&q=80',
      tag: 'Best for Beginners'
    },
    {
      name: 'Urban Mid-size SUV',
      type: 'Subaru Outback Premium (AWD Auto)',
      specs: 'Dynamic driver eyesight system, active lane guides, rear safety sensors.',
      image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=400&q=80',
      tag: 'Peak Traffic Practice'
    },
    {
      name: 'Rigid commercial Logistics Van',
      type: 'Ford Transit Cargo 350 (Heavy Duty)',
      specs: 'Height check guidelines, reverse docking camera, blind-spot extra monitors.',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=400&q=80',
      tag: 'Commercial Preps'
    }
  ];

  const steps = [
    {
      num: '01',
      title: 'Sign Up & Simulator labs',
      desc: 'Complete medical declarations and undergo simulator-mock driving to acquire visual core reflexes.'
    },
    {
      num: '02',
      title: 'Dual-Control Street Mastery',
      desc: 'Take to peaceful quiet roads with your tutor. Master pedal control, spatial alignment, and side scans.'
    },
    {
      num: '03',
      title: 'Peak-Hour Highway Clinics',
      desc: 'Progress into active city traffic lanes, flyover interchanges, merges, and defensive obstacle avoidance.'
    },
    {
      num: '04',
      title: 'Mock Trials & Final License',
      desc: 'Conclude with rigorous pre-test dry runs on DMV training tracks. We escort you on your official test day.'
    }
  ];

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* 1. Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Elite Training Academy
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            Road Confidence Masterclass
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Choose certified licensing courses with dedicated schedules, state-approved test preparations, and premium dual-clutch vehicles.
          </p>
        </div>
      </div>

      {/* 2. PACKAGES GRID */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold uppercase tracking-wide text-slate-200">Interactive Training Packages</h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {drivingPackagesData.map((pkg) => (
            <div 
              key={pkg.id}
              className="bg-slate-900 border border-slate-850 rounded-2xl p-6 md:p-8 flex flex-col justify-between hover:border-amber-500/35 transition-colors relative group"
            >
              {/* Corner Badge */}
              <div className="absolute top-4 right-4 px-2.5 py-0.5 bg-slate-950/80 border border-slate-850 rounded-full text-[10px] text-amber-500 font-semibold uppercase">
                {pkg.vehicleType}
              </div>

              <div>
                <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">{pkg.duration} Program</span>
                <h3 className="text-xl font-bold text-slate-100 mt-1">{pkg.name}</h3>
                
                <div className="flex items-baseline gap-1 mt-3 mb-6 bg-slate-950/40 p-3 rounded-xl border border-slate-855 w-fit">
                  <span className="text-2xl font-extrabold text-slate-100">{pkg.price}</span>
                  <span className="text-xs text-slate-500">Fixed Escrow</span>
                </div>

                <div className="space-y-1 text-xs text-slate-400 mb-6">
                  <p>🗓️ <strong>Lessons Format:</strong> {pkg.classes}</p>
                  <p>👤 <strong>Suits best:</strong> {pkg.target}</p>
                </div>

                <hr className="border-slate-850 my-4" />

                <ul className="space-y-3 mb-8 text-xs text-slate-350">
                  {pkg.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenBooking(pkg.id)}
                className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow shadow-amber-500/5 hover:shadow-amber-500/15"
              >
                Choose package & Schedule
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SHIFT MILESTONES (THE LICENSE TIMELINE) */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Procedural Roadmap</span>
            <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight">How to Get your license</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
            <p className="text-xs text-slate-400 font-light max-w-md mx-auto pt-2">
              A streamlined, clear progression from classroom theories to final roadway certification.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((std, i) => (
              <div key={i} className="relative p-6 bg-slate-950 border border-slate-850 rounded-2xl">
                <span className="absolute top-4 right-4 text-4xl font-extrabold text-amber-500/10 select-none">{std.num}</span>
                <div className="p-2.5 bg-amber-500/10 text-amber-500 w-fit rounded-lg mb-4 font-black">
                  {std.num}
                </div>
                <h4 className="text-sm font-bold text-slate-100 uppercase tracking-wide">{std.title}</h4>
                <p className="text-xs text-slate-400 mt-2 font-light leading-relaxed">{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FLEET SELECTION PANEL */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Active Safety Garage</span>
          <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight">The Apex Instruction Fleet</h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {vehicleFleet.map((veh, i) => (
            <div key={i} className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden group hover:border-slate-800 transition-colors">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={veh.image} 
                  alt={veh.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 px-2 py-0.5 bg-amber-500 font-bold text-[10px] text-slate-950 rounded-xl uppercase shadow">
                  {veh.tag}
                </span>
              </div>
              <div className="p-5 space-y-2">
                <h4 className="text-base font-bold text-slate-200">{veh.name}</h4>
                <p className="text-xs text-amber-500 font-semibold">{veh.type}</p>
                <p className="text-xs text-slate-400 font-light leading-relaxed">{veh.specs}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. ROAD DRIVING SAFETY TIPS */}
      <section className="bg-slate-900/60 border-t border-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-sans">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Safety Mandate Archive</span>
            <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight mt-1">Syllabus Driving tips</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {drivingTips.map((tip, idx) => (
              <div key={idx} className="p-6 bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden group hover:border-slate-800 transition-all">
                <span className="absolute -top-1 -right-1 text-slate-900 text-5xl font-black pointer-events-none group-hover:text-amber-500/5 transition-colors">🧠</span>
                <h4 className="text-sm font-bold text-amber-500 uppercase tracking-wide flex items-center gap-1.5 mb-2">
                  <AlertCircle className="w-4 h-4 shrink-0" /> {tip.title}
                </h4>
                <p className="text-xs text-slate-400 font-light leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ SECTIONS WITH EXPAND HIGHLIGHTS */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Interactive Queries</span>
          <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight mt-1">Driving School FAQ</h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-2" />
        </div>

        <div className="space-y-4">
          {faqData.slice(0, 3).map((faq, idx) => (
            <div 
              key={idx}
              className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full text-left p-5 flex justify-between items-center text-sm font-bold text-slate-200 hover:text-amber-500 focus:outline-none transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-amber-500 shrink-0" />
                  {faq.question}
                </span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform ${openFaqIndex === idx ? 'rotate-180 text-amber-500' : ''}`} />
              </button>

              <AnimatePresence initial={false}>
                {openFaqIndex === idx && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="p-5 pt-0 bg-slate-950/40 border-t border-slate-855 text-xs text-slate-400 leading-relaxed font-light">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
