import { motion } from 'motion/react';
import { Award, Compass, Shield, User, Star, Trophy, Users, CheckCircle, Flame } from 'lucide-react';

export default function About() {
  const milestones = [
    {
      year: '2001',
      title: 'Founding of Apex Motor Academy',
      desc: 'Launched with just two vehicles and a unique syllabus prioritizing progressive passenger safety and highway composure.'
    },
    {
      year: '2007',
      title: 'Expansion into Heavy Cargo Licensing',
      desc: 'Acquired commercial logistics training permits to tutor local trailer operators and commercial cargo personnel.'
    },
    {
      year: '2012',
      title: 'Inception of Rajiv Chandra Real Estate Solutions',
      desc: 'Leveraged deep community networks to create a dual-stewardship agency, offering trusted estate brokerage to elite families.'
    },
    {
      year: '2018',
      title: 'Apex Premium Merger',
      desc: 'Merged driving school and luxury realty holdings under the Apex Group brand, establishing a unified symbol of professional excellence.'
    },
    {
      year: '2024',
      title: 'State-Level Escrow & Safety Laurels',
      desc: 'Decorated as "Safest Road Academy of the Decade" and ranked Top-10 in modern residential closure valuations.'
    }
  ];

  const credentials = [
    { title: 'State Board Dual-Control Safety Permit', agency: 'Department of Transportation' },
    { title: 'Certified Luxury Commercial Asset Brokerage', agency: 'State Realtors Escrow Registry' },
    { title: 'Off-Road Fleet Instruction Certification', agency: 'National Auto Academy Board' },
    { title: 'Private Wealth Closing Security clearance', agency: 'Fiduciary Escrow Association' }
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen pt-24 pb-20">
      
      {/* Short Page Title Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full">
            Our Legacy Blueprint
          </span>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tight text-slate-100">
            About Rajiv Chandra & Apex Group
          </h1>
          <p className="text-slate-400 text-sm font-light leading-relaxed max-w-xl mx-auto">
            Discover how a shared devotion to defensive road instruction and secure, high-yield luxury property escrow formed one of the coast's most trusted corporate operations.
          </p>
        </div>
      </div>

      {/* Owner Introduction Box */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Photo Vector Spot */}
            <div className="lg:col-span-5 relative">
              <div className="rounded-2xl overflow-hidden h-96 border border-slate-800 shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80" 
                  alt="Rajiv Chandra" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 p-4 bg-slate-900/90 border border-slate-800 backdrop-blur rounded-xl">
                  <span className="text-amber-500 text-[10px] uppercase font-black tracking-widest block">Principal Founder</span>
                  <span className="font-extrabold text-base text-slate-100 block mt-0.5">Rajiv Chandra</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">Dual-Lic. Master Instructor & Broker</span>
                </div>
              </div>
            </div>

            {/* Right Text Block */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight text-slate-100">
                A Visionary Steward of Dual Excellence
              </h2>
              <div className="h-0.5 w-16 bg-amber-500" />
              
              <div className="space-y-4 text-slate-350 text-sm font-light leading-relaxed">
                <p>
                  "I have always believed that life is about two things: <strong>knowing how to navigate the roads safely</strong>, and <strong>finding a solid, peaceful estate that you are proud to call home</strong>. Both require absolute precision, patience, and a deep respect for long-term values."
                </p>
                <p>
                  What started as a modest two-car driving academy has flourished under Rajiv’s meticulous supervision. Since 2001, Rajiv has directly guided over 5,000 students to defensive road success. Leveraging his profound suburban real estate insights, he introduced a premium luxury real estate segment in 2012, helping professional clients trade off-market land holdings securely.
                </p>
                <p>
                  Today, Rajiv continues to audit both systems: providing behind-the-wheel instruction on the race tracks, whilst closing multi-million dollar property escrows in key CA and FL regions with extreme care.
                </p>
              </div>

              {/* Little Grid of values */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-850">
                <div>
                  <span className="block text-xl font-bold text-amber-500">25+</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Syllabus Audits</span>
                </div>
                <div>
                  <span className="block text-xl font-bold text-amber-500">$420M</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Real Estate Assets Closed</span>
                </div>
                <div>
                  <span className="block text-xl font-bold text-amber-500">100%</span>
                  <span className="text-[10px] text-slate-400 uppercase tracking-widest mt-1">Sovereign Focus</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Mission & Vision Panels */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="p-8 bg-slate-900 border border-slate-850 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-[120px] pointer-events-none" />
            <div className="p-3 bg-slate-950 border border-slate-850 w-fit rounded-xl mb-6">
              <Shield className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Our Sacred Mission</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light mt-3">
              To promote absolute quality in both driving masterclasses and real estate acquisitions. We maintain an uncompromising defense of student safety on the highway, and safeguard client assets through rigorous escrow checks and off-market property evaluations.
            </p>
          </div>

          <div className="p-8 bg-slate-900 border border-slate-850 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-[120px] pointer-events-none" />
            <div className="p-3 bg-slate-950 border border-slate-850 w-fit rounded-xl mb-6">
              <Compass className="w-6 h-6 text-amber-500" />
            </div>
            <h3 className="text-xl font-bold text-slate-100">Our Future Vision</h3>
            <p className="text-xs text-slate-400 leading-relaxed font-light mt-3">
              To build a sustainable multi-generational business blueprint where road competence and secure asset locations go hand-in-hand. We look forward to scaling virtual driving simulators and bringing blockchain equity transparency to luxury residential closings.
            </p>
          </div>

        </div>
      </section>

      {/* Experience Timeline */}
      <section className="bg-slate-900/60 border-y border-slate-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Chronological Mastery</span>
            <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight">Rajiv\'s Leadership Timeline</h2>
            <div className="h-1 w-16 bg-amber-500 mx-auto mt-2" />
          </div>

          <div className="relative border-l border-slate-800 ml-4 md:ml-32">
            {milestones.map((mil, idx) => (
              <div key={idx} className="mb-12 relative pl-8 last:mb-0">
                
                {/* Year Badge left aligned */}
                <div className="hidden md:block absolute right-full mr-8 text-right top-0">
                  <span className="text-lg font-black text-amber-500">{mil.year}</span>
                  <span className="block text-[9px] text-slate-500 uppercase font-medium tracking-widest">Milestone</span>
                </div>

                {/* Dot indicator */}
                <div className="absolute left-0 top-1.5 w-4 h-4 bg-slate-950 border-2 border-amber-500 rounded-full -translate-x-[9px] z-10" />

                {/* Year Badge inside for mobile */}
                <div className="md:hidden mb-1">
                  <span className="text-base font-black text-amber-500">{mil.year}</span>
                </div>

                <div className="space-y-1">
                  <h4 className="text-base font-bold text-slate-100 uppercase tracking-wide">{mil.title}</h4>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">{mil.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licenses and Certifications Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Authenticity Board</span>
          <h2 className="text-3xl font-extrabold text-slate-100 uppercase tracking-tight">Official Credentials & Seals</h2>
          <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {credentials.map((cred, i) => (
            <div key={i} className="p-5 bg-slate-900 border border-slate-850 rounded-xl relative flex flex-col justify-between">
              <div>
                <div className="w-8 h-8 bg-amber-500/10 text-amber-500 flex items-center justify-center rounded-lg mb-4">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-200 uppercase tracking-wide leading-snug">{cred.title}</h4>
              </div>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide uppercase mt-6 pt-3 border-t border-slate-850">
                {cred.agency}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
