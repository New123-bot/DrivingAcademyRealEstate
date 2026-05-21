import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Car, Home as HouseIcon, Key, Landmark, ShieldCheck, Heart, User, Trophy, Award, 
  ChevronRight, Compass, Scale, Star, ArrowUpRight, PhoneCall 
} from 'lucide-react';
import { propertiesData, drivingPackagesData, testimonialsData, galleryData } from '../data/dummyData';
import { Property } from '../data/dummyData';

interface HomeProps {
  onOpenBooking: () => void;
  onOpenProperty: (prop: Property) => void;
}

export default function Home({ onOpenBooking, onOpenProperty }: HomeProps) {
  const [hoveredHero, setHoveredHero] = useState<'driving' | 'real_estate' | null>(null);

  // Take the first 3 properties for homepage
  const featuredProperties = propertiesData.slice(0, 3);
  // Take first 3 testimonials
  const someTestimonials = testimonialsData.slice(0, 3);
  // Take first 4 gallery items
  const previewGallery = galleryData.slice(0, 4);

  const services = [
    {
      title: 'LMV Fleet Training',
      desc: 'Master driving inside our luxury dual-control passenger fleet with certified state trainers.',
      icon: <Car className="w-6 h-6 text-amber-500" />,
      category: 'driving',
      link: '/driving-school'
    },
    {
      title: 'Heavy Vehicle Fleet licensing',
      desc: 'Industrial-grade instruction for heavy trucks, trailers, and logistics clearance setups.',
      icon: <Trophy className="w-6 h-6 text-amber-500" />,
      category: 'driving',
      link: '/driving-school'
    },
    {
      title: 'Express License Processing',
      desc: 'Seamless document processing, medical registrations, and scheduling support.',
      icon: <ShieldCheck className="w-6 h-6 text-amber-500" />,
      category: 'driving',
      link: '/driving-school'
    },
    {
      title: 'Luxury Property Acquisitions',
      desc: 'Identify off-market modern villas, sprawling estates, and breathtaking highrises.',
      icon: <HouseIcon className="w-6 h-6 text-amber-500" />,
      category: 'realty',
      link: '/real-estate'
    },
    {
      title: 'Elite Brokerage Selling',
      desc: 'Experience-driven listing exposure, multi-channel videography, and secure closings.',
      icon: <Key className="w-6 h-6 text-amber-500" />,
      category: 'realty',
      link: '/real-estate'
    },
    {
      title: 'High-Yield Commercial Escrow',
      desc: 'Acquire premium logistics sites, prime retail slots, and high-visibility corporate plazas.',
      icon: <Landmark className="w-6 h-6 text-amber-500" />,
      category: 'realty',
      link: '/real-estate'
    },
  ];

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen">
      
      {/* 1. INTERACTIVE SPLIT HERO SECTIONS */}
      <section id="hero-split-section" className="relative h-[90vh] md:h-screen w-full flex flex-col md:flex-row overflow-hidden border-b border-slate-900 bg-slate-950">
        
        {/* Driving School Half */}
        <div 
          onMouseEnter={() => setHoveredHero('driving')}
          onMouseLeave={() => setHoveredHero(null)}
          className={`relative h-1/2 md:h-full flex items-center justify-center transition-all duration-700 ease-in-out px-6 py-12 md:p-16 border-b md:border-b-0 md:border-r border-slate-900 overflow-hidden ${
            hoveredHero === 'driving' ? 'md:w-[60%]' : hoveredHero === 'real_estate' ? 'md:w-[40%]' : 'md:w-[50%]'
          }`}
        >
          {/* Background image & filter */}
          <div className="absolute inset-0 bg-slate-950">
            <img 
              src="/src/assets/images/driving_hero_1779368181815.png" 
              alt="Driving Academy" 
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out select-none ${
                hoveredHero === 'driving' ? 'scale-110 opacity-40' : 'scale-100 opacity-25'
              }`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-lg text-center md:text-left space-y-4">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-amber-500/20">
              Premium Driving Academy
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-50 uppercase tracking-tight leading-none font-sans">
              Learn Driving <br />
              <span className="text-amber-500">With Confidence</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Master roads with top-rated certified trainers, dual-control modern vehicles, and custom licensing schedules. Safe. Progressive. Guaranteed.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-4">
              <button 
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-amber-500/10"
              >
                Join Driving School
              </button>
              <Link 
                to="/driving-school"
                className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 text-center font-bold text-xs tracking-wider uppercase rounded-xl transition-all"
              >
                Explore Courses
              </Link>
            </div>
          </div>
        </div>

        {/* Real Estate Half */}
        <div 
          onMouseEnter={() => setHoveredHero('real_estate')}
          onMouseLeave={() => setHoveredHero(null)}
          className={`relative h-1/2 md:h-full flex items-center justify-center transition-all duration-700 ease-in-out px-6 py-12 md:p-16 overflow-hidden ${
            hoveredHero === 'real_estate' ? 'md:w-[60%]' : hoveredHero === 'driving' ? 'md:w-[40%]' : 'md:w-[50%]'
          }`}
        >
          {/* Background image & filter */}
          <div className="absolute inset-0 bg-slate-950">
            <img 
              src="/src/assets/images/luxury_villa_1779368199503.png" 
              alt="Real Estate" 
              className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-out select-none ${
                hoveredHero === 'real_estate' ? 'scale-110 opacity-40' : 'scale-100 opacity-25'
              }`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-slate-950 via-slate-950/40 to-transparent" />
          </div>

          <div className="relative z-10 max-w-lg text-center md:text-left space-y-4">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-amber-500/20">
              Luxury Property Advisory
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-50 uppercase tracking-tight leading-none font-sans">
              Find Your <br />
              <span className="text-amber-500">Dream Property</span>
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
              Bespoke brokerage access to high-yield commercial structures and magnificent modern family estates. Handled with absolute strategic integrity.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 pt-4">
              <Link 
                to="/real-estate"
                className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-lg shadow-amber-500/10 text-center animate-pulse-slow"
              >
                Explore Properties
              </Link>
              <Link 
                to="/contact"
                className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 text-center font-bold text-xs tracking-wider uppercase rounded-xl transition-all"
              >
                Talk to Broker
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* 2. DEDICATED STATISTICS TICKER */}
      <section className="bg-slate-950 py-10 border-b border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-900">
              <span className="block text-3xl font-extrabold text-amber-500 count-number">25+</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">Years Combined Experience</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-900">
              <span className="block text-3xl font-extrabold text-amber-500 count-number">5,800+</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">Driving Students Passed</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-900">
              <span className="block text-3xl font-extrabold text-amber-500 count-number">$420M+</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">Escrow Assets Closed</span>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-900">
              <span className="block text-3xl font-extrabold text-amber-500 count-number">99.4%</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-1">Customer Satisfaction Index</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICES SECTION */}
      <section id="services-section" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">A Dual Portfolio of Excellence</span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-100 uppercase tracking-tight">Our Master Core Services</h2>
            <div className="h-1 w-20 bg-amber-500 mx-auto mt-3 rounded-full" />
            <p className="text-xs text-slate-400 font-light max-w-lg mx-auto pt-2">
              Promoting absolute quality equally. We manage the driving license academy with safety rigor, whilst guiding real estate portfolios with private precision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((srv, index) => (
              <div 
                key={index}
                className="group relative p-6 bg-slate-900 border border-slate-850 rounded-2xl hover:border-amber-500/50 shadow-lg hover:shadow-amber-500/5 transition-all overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-[100px] border-b border-l border-slate-800 group-hover:bg-amber-500/10 transition-colors" />
                <div className="p-3 bg-slate-950 border border-slate-850 w-fit rounded-xl mb-4 group-hover:border-amber-500/30 transition-colors">
                  {srv.icon}
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full inline-block mb-3 border ${
                  srv.category === 'driving' 
                    ? 'bg-blue-950/20 text-blue-400 border-blue-900/30' 
                    : 'bg-amber-950/20 text-amber-500 border-amber-900/30'
                }`}>
                  {srv.category === 'driving' ? 'Driving School' : 'Real Estate'}
                </span>
                <h3 className="text-lg font-bold text-slate-100 mt-1">{srv.title}</h3>
                <p className="text-xs text-slate-400 font-light mt-2 leading-relaxed">{srv.desc}</p>
                
                <Link 
                  to={srv.link}
                  className="flex items-center gap-1 text-xs font-bold text-amber-500 mt-6 group-hover:translate-x-1.5 transition-transform"
                >
                  Learn More Specifications <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE APEX GROUP */}
      <section id="why-choose-us-section" className="py-20 bg-slate-900 border-y border-slate-950/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Professional Trust Standards</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-tight leading-none">
                Why Apex Matters most for you
              </h2>
              <div className="h-1 w-16 bg-amber-500 rounded-full" />
              <p className="text-sm text-slate-400 leading-relaxed font-light">
                Operating under the stringent master stewardship of veteran advisor <strong>Rajiv Chandra</strong>, individual operators and families access top-tier services under one unified badge of trust.
              </p>
              
              <div className="space-y-4 pt-2">
                <div className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-850">
                  <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg h-fit">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">Government-Approved Academies</h4>
                    <p className="text-xs text-slate-400 mt-1">Full state licensing audits ensure 100% compliant safety procedures and dual-control security bounds.</p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-xl bg-slate-950/40 border border-slate-850">
                  <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg h-fit">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-200 text-sm">Deep Market Escrow Mastery</h4>
                    <p className="text-xs text-slate-400 mt-1">20+ years navigating off-market listings, corporate zoning structures, and legal wealth closures safely.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Collage Section / Interactive Badges */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 bg-slate-950 border border-slate-850 rounded-2xl hover:border-amber-500/30 transition-colors">
                <span className="block text-2xl font-bold text-amber-500">1-on-1 Tuition</span>
                <p className="text-xs text-slate-400 mt-2 font-light">No passenger cramping. Direct personal guidance during road exercises.</p>
              </div>
              <div className="p-6 bg-slate-950 border border-slate-850 rounded-2xl hover:border-amber-500/30 transition-colors">
                <span className="block text-2xl font-bold text-amber-500">Structured Escrows</span>
                <p className="text-xs text-slate-400 mt-2 font-light">Strict legal checkouts guarding home purchasing capital from rogue nodes.</p>
              </div>
              <div className="p-6 bg-slate-950 border border-slate-850 rounded-2xl hover:border-amber-500/30 transition-colors">
                <span className="block text-2xl font-bold text-amber-500">Flexible Timings</span>
                <p className="text-xs text-slate-400 mt-2 font-light">Schedule slots instantly on evenings or weekends to accommodate busy shifts.</p>
              </div>
              <div className="p-6 bg-slate-950 border border-slate-850 rounded-2xl hover:border-amber-500/30 transition-colors">
                <span className="block text-2xl font-bold text-amber-500">Private Showcases</span>
                <p className="text-xs text-slate-400 mt-2 font-light">Browse candidates safely without massive public listing exposure.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FEATURED LUXURY PROPERTIES */}
      <section id="featured-properties-section" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-12 gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Bespoke Investments</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-tight">Featured Realty candidates</h2>
            </div>
            <Link 
              to="/real-estate" 
              className="group flex items-center gap-1 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors uppercase tracking-wider"
            >
              Browse Extended Catalog <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((prop) => (
              <div 
                key={prop.id}
                className="bg-slate-900 border border-slate-850 rounded-2xl overflow-hidden group hover:border-slate-800 transition-all shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={prop.image} 
                    alt={prop.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 flex gap-1.5 z-10">
                    <span className="px-2.5 py-0.5 bg-amber-500 text-slate-950 text-[10px] font-extrabold uppercase rounded-full">
                      {prop.status}
                    </span>
                    <span className="px-2.5 py-0.5 bg-slate-950/90 border border-slate-800 text-amber-500 text-[10px] uppercase rounded-full font-medium">
                      {prop.type}
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 font-bold text-lg text-slate-100">
                    {prop.price}
                  </div>
                </div>

                <div className="p-5 space-y-4">
                  <div>
                    <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest block">{prop.location}</span>
                    <h3 className="text-base font-bold text-slate-200 mt-1 group-hover:text-amber-500 transition-colors">
                      {prop.title}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-400 font-light line-clamp-2">
                    {prop.description}
                  </p>

                  <div className="flex justify-between items-center text-xs text-slate-400 py-3 border-y border-slate-850 font-light">
                    <span>Rooms: <strong>{prop.beds || '—'}</strong></span>
                    <span>Baths: <strong>{prop.baths || '—'}</strong></span>
                    <span>Sq Ft: <strong>{prop.area}</strong></span>
                  </div>

                  <button
                    onClick={() => onOpenProperty(prop)}
                    className="w-full py-2.5 bg-slate-950 hover:bg-amber-500 group-hover/btn:bg-amber-500 text-slate-300 hover:text-slate-950 border border-slate-850 hover:border-amber-500 font-bold text-xs uppercase tracking-wider rounded-xl transition-all"
                  >
                    View Asset Portfolio
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. DRIVING SCHOOL HIGHLIGHT FEATURE */}
      <section id="driving-features-section" className="py-20 bg-slate-900 border-y border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Panel Left */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden h-72 sm:h-96 shadow-2xl border border-slate-805">
              <img 
                src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80" 
                alt="Elite Dual Fleet" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 p-4 bg-slate-950/80 backdrop-blur-sm border border-slate-800 rounded-xl max-w-xs">
                <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">Apex Garage</span>
                <p className="text-[11px] text-slate-300 mt-1 font-light">
                  Fully fitted sedans, automatic SUVs, and commercial trailer units updated quarterly.
                </p>
              </div>
            </div>

            {/* Explanatory Panel Right */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Active Safety Roadmaps</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-tight">
                Modern driving features
              </h2>
              <div className="h-0.5 w-16 bg-amber-500" />
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Driving is not just passing a test; it is an active crash-prevention behavior. We equip complete rookies with high-speed highway composure, defensive hazard scanning, and absolute parking precision.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-light">
                <div className="flex items-center gap-2 text-slate-300 bg-slate-950/30 p-3 rounded-lg border border-slate-850">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                  <span>Interactive SIM-Simulator Training</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 bg-slate-950/30 p-3 rounded-lg border border-slate-850">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                  <span>Licensed, Friendly Instructors</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 bg-slate-950/30 p-3 rounded-lg border border-slate-850">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                  <span>Dual Control Clutch safeguards</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300 bg-slate-950/30 p-3 rounded-lg border border-slate-850">
                  <div className="w-2 h-2 bg-amber-500 rounded-full shrink-0" />
                  <span>Pre-Examination Mock Test trials</span>
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={onOpenBooking} 
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all shadow-md shadow-amber-500/10"
                >
                  Book Assessment Drive Now
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 7. SCROLL TESTIMONIALS CAROUSEL */}
      <section id="testimonials-preview-section" className="py-20 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Client Success Portals</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-tight">Verified Client Testimonials</h2>
            <div className="h-0.5 w-16 bg-amber-500 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {someTestimonials.map((test) => (
              <div 
                key={test.id}
                className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex flex-col justify-between h-full relative hover:border-slate-800 transition-all shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex gap-1">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>

                  <p className="text-xs text-slate-300 font-light leading-relaxed italic">
                    "{test.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-850">
                  <img 
                    src={test.image} 
                    alt={test.name}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700 font-sans"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-slate-200">{test.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{test.role}</p>
                    <span className="text-[9px] font-bold text-amber-500 uppercase tracking-wider block mt-1">
                      {test.business} Clients
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link 
              to="/testimonials"
              className="px-6 py-2.5 border border-slate-800 hover:border-slate-700 text-xs font-bold tracking-wider rounded-xl uppercase hover:bg-slate-900/50 transition-all text-slate-300"
            >
              Browse All Experiences
            </Link>
          </div>
        </div>
      </section>

      {/* 8. GALLERY PREVIEW */}
      <section id="gallery-preview-section" className="py-20 bg-slate-900 border-t border-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-widest">Visual Records</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-100 uppercase tracking-tight">Apex Media Board</h2>
            </div>
            <Link 
              to="/gallery" 
              className="text-xs font-bold text-amber-500 hover:text-amber-400 uppercase tracking-wider flex items-center gap-1 transition-colors"
            >
              Examine Full Media Room <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {previewGallery.map((item) => (
              <div 
                key={item.id}
                className="relative group rounded-xl overflow-hidden h-48 sm:h-60 border border-slate-800"
              >
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-all duration-350" />
                <div className="absolute bottom-3 left-3 right-3 z-10 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[8px] font-bold text-amber-500 uppercase tracking-widest">{item.category}</span>
                  <h4 className="text-xs font-bold text-slate-100 line-clamp-1">{item.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT CTA BANNER */}
      <section id="contact-cta-section" className="py-20 bg-gradient-to-b from-slate-900 to-slate-950 border-t border-slate-905">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-slate-900 border border-slate-850 rounded-2xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-amber-500/5 hover:bg-amber-500/10 transition-colors pointer-events-none" />
          
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-amber-500/25">
              Secure Consultation Slots
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-100 uppercase tracking-tight">
              Ready to Accelerate or Relocate?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
              Book standard driving training certifications, or lock in luxury family showings in key suburban markets. Contact Rajiv Chandra’s Private Office immediately.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button 
                onClick={onOpenBooking}
                className="w-full sm:w-auto px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs tracking-wider uppercase rounded-xl transition-all shadow-md shadow-amber-500/10"
              >
                Join Driving Academy
              </button>
              <Link 
                to="/contact"
                className="w-full sm:w-auto px-8 py-3 bg-slate-950 hover:bg-slate-900 text-slate-200 border border-slate-800 text-center font-bold text-xs tracking-wider uppercase rounded-xl transition-all"
              >
                Talk directly to Rajiv
              </Link>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500 pt-4 font-light">
              <PhoneCall className="w-4 h-4 text-amber-500" />
              <span>Direct Hotline: +1 (555) 000-0000 · Office Suite 500</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
