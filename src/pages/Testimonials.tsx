import { motion } from 'motion/react';
import { Star, MessageSquareCode, HeartHandshake, Award, Quote, Trophy } from 'lucide-react';
import { testimonialsData } from '../data/dummyData';

export default function Testimonials() {
  const customStories = [
    {
      title: 'Overcoming Freeway Phobias: Sarah\'s Story',
      narrated: 'Sarah Jenkins, a freelance graphic artisan, spent 6 years avoiding major flyover bridges due to crash anxiety. After enrollment in Apex\'s "Beginner Core Safespaces" program, Rajiv designed custom exposure training slots. By week 4, Sarah completed triple lane interchanges solo during heavy CA commuter traffic.',
      badge: 'Advanced Driving Graduate',
      author: 'Sarah J.'
    },
    {
      title: 'Off-Market Penthouses Seeding: The Martinez Estate',
      narrated: 'A regional logistics corporate team needed quiet, elite accommodation and local landing zones. Rajiv coordinated private MLS disclosures, shielded negotiations from public bids, and structured an complex Escrow layout that protected Martinez\'s capital, closing $4.1M perfectly.',
      badge: 'Corporate Realty Buyer',
      author: 'Martinez Family Office'
    }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* Head banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Client Success Records
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            Experiences & Stories
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Read comprehensive credentials, 5-star ratings, and verified case studies detailing complete driving license successes and multi-million dollar property asset closures.
          </p>
        </div>
      </div>

      {/* METRICS ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-6">
            <span className="block text-4xl font-extrabold text-amber-500">4.96 ★</span>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1.5">Average Customer Rating</p>
            <p className="text-[10px] text-slate-500 mt-1">Based on 1,200+ audited digital ledger reviews</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-6">
            <span className="block text-4xl font-extrabold text-amber-500">99.4%</span>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1.5">DMV Pass Rate first attempt</p>
            <p className="text-[10px] text-slate-500 mt-1">First-time road test score benchmarks</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-900 rounded-2xl p-6">
            <span className="block text-4xl font-extrabold text-amber-500">$0 Loss</span>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1.5">Escrow Transaction Disputes</p>
            <p className="text-[10px] text-slate-500 mt-1">Perfect compliance and fiduciary legal balance</p>
          </div>
        </div>
      </section>

      {/* DETAILED FEEDBACKS CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold uppercase tracking-wider text-slate-200">Verified Client Testimonials</h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto mt-2" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-listings">
          {testimonialsData.map((test) => (
            <div 
              key={test.id}
              className="bg-slate-900 border border-slate-850 p-6 md:p-8 rounded-2xl flex flex-col justify-between h-full relative group hover:border-slate-800 transition-colors"
            >
              <div className="absolute top-6 right-6 text-slate-800 pointer-events-none group-hover:text-amber-500/10 transition-colors">
                <Quote className="w-10 h-10 transform rotate-180" />
              </div>

              <div className="space-y-4">
                <div className="flex gap-1.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                <p className="text-xs text-slate-300 font-light leading-relaxed italic relative z-10">
                  "{test.text}"
                </p>
              </div>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-slate-850">
                <img 
                  src={test.image} 
                  alt={test.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-700 font-sans"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wide">{test.name}</h4>
                  <p className="text-[10px] text-slate-500 mt-0.5">{test.role}</p>
                  <span className="text-[9px] font-extrabold text-amber-500 uppercase tracking-widest inline-block mt-1 bg-amber-500/5 px-2 py-0.5 border border-amber-500/10 rounded-full">
                    {test.business} Client
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LONG FORM CASE STORIES */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-20 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">In-Depth Case Studies</span>
            <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight">Narrative Success highlights</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {customStories.map((story, i) => (
              <div 
                key={i}
                className="bg-slate-950 border border-slate-850 p-6 sm:p-8 rounded-2xl relative overflow-hidden group hover:border-slate-800 transition-colors"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-[120px]" />
                <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest inline-block border border-amber-500/25 px-2.5 py-1 bg-amber-500/10 rounded-full mb-4">
                  {story.badge}
                </span>
                <h3 className="text-base font-bold text-slate-100 uppercase tracking-wide leading-snug mb-3">
                  {story.title}
                </h3>
                <p className="text-slate-400 text-xs font-light leading-relaxed mb-6">
                  {story.narrated}
                </p>
                <div className="text-xs text-slate-500 font-light pt-3 border-t border-slate-900">
                  Shared anonymously by: <strong>{story.author} Verified Client</strong>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
