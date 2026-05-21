import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { DBService } from '../../services/db';
import { Property, DrivingPackage, Testimonial, GalleryItem } from '../../data/dummyData';
import { 
  Building2, GraduationCap, Image as ImageIcon, Star, 
  ArrowUpRight, Plus, Eye, Sparkles, PhoneCall, LayoutList, Loader2
} from 'lucide-react';

export default function DashboardOverview() {
  const navigate = useNavigate();
  const [counts, setCounts] = useState({
    properties: 0,
    packages: 0,
    gallery: 0,
    testimonials: 0
  });
  const [recentProps, setRecentProps] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const [props, pkgs, gals, tests] = await Promise.all([
          DBService.getProperties(),
          DBService.getDrivingPackages(),
          DBService.getGalleryItems(),
          DBService.getTestimonials()
        ]);

        setCounts({
          properties: props.length,
          packages: pkgs.length,
          gallery: gals.length,
          testimonials: tests.length
        });

        // Get 3 recent properties
        setRecentProps(props.slice(0, 3));
      } catch (err) {
        console.error("Failed loading stats:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const stats = [
    { title: 'Properties Listing', count: counts.properties, label: 'Luxury MLS catalogs', icon: Building2, color: 'text-emerald-500 bg-emerald-500/10' },
    { title: 'Academy Packages', count: counts.packages, label: 'Syllabus tiers', icon: GraduationCap, color: 'text-amber-500 bg-amber-500/10' },
    { title: 'Gallery Assets', count: counts.gallery, label: 'Media room items', icon: ImageIcon, color: 'text-indigo-500 bg-indigo-500/10' },
    { title: 'Client Reviews', count: counts.testimonials, label: 'Verified 5-star ratings', icon: Star, color: 'text-pink-500 bg-pink-500/10' }
  ];

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* 1. Header greeting */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase tracking-tight text-slate-100">
            Control Dashboard
          </h1>
          <p className="text-xs text-slate-400 font-light mt-0.5">
            Overview statistics of Apex Enterprise portals, and quick dispatch widgets.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/properties"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 text-xs font-bold uppercase rounded-xl tracking-wider transition-all flex items-center gap-1.5"
          >
            <LayoutList className="w-4 h-4" /> Go to Listings
          </Link>
          <button
            onClick={() => navigate('/admin/properties', { state: { triggerAdd: true } })}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold uppercase rounded-xl tracking-wider transition-all flex items-center gap-1.5 shadow-md shadow-amber-500/10"
          >
            <Plus className="w-4 h-4" /> Add Property
          </button>
        </div>
      </div>

      {/* 2. STATS GRIDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i}
              className="bg-slate-900 border border-slate-850 p-6 rounded-2xl flex items-center justify-between group hover:border-slate-700 transition-colors"
            >
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">{stat.title}</span>
                <span className="text-3xl font-black text-slate-100 block">{stat.count}</span>
                <span className="text-[10px] text-slate-400 font-light block">{stat.label}</span>
              </div>
              <div className={`p-3.5 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. MIDDLE LAYOUT: CHARTS AND QUICK ACTION PANEL */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Custom SVG Trends Chart */}
        <div className="lg:col-span-8 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-850 pb-4">
            <div>
              <h3 className="text-xs font-extrabold uppercase text-slate-200 tracking-wider">Revenue & Enquiries Split Trends</h3>
              <p className="text-[9px] text-slate-500 uppercase mt-0.5">Statistical trajectory comparing properties closed and syllabus runs</p>
            </div>
            <div className="flex gap-4 text-[9px] font-mono">
              <span className="flex items-center gap-1.5 text-amber-500">
                <span className="w-2 h-2 bg-amber-500 rounded-full" /> Academy (35%)
              </span>
              <span className="flex items-center gap-1.5 text-emerald-500">
                <span className="w-2 h-2 bg-emerald-500 rounded-full" /> Luxury MLS (65%)
              </span>
            </div>
          </div>

          {/* SVG Chart Drawing */}
          <div className="h-64 relative flex flex-col justify-between pt-4">
            {/* Background grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 text-[8px] font-mono text-slate-500">
              <div className="border-b border-slate-700 pb-1 flex justify-between"><span>$150k limit</span><span></span></div>
              <div className="border-b border-slate-700 pb-1 flex justify-between"><span>$100k</span><span></span></div>
              <div className="border-b border-slate-700 pb-1 flex justify-between"><span>$50k</span><span></span></div>
              <div className="pb-1 flex justify-between"><span>$0 Baseline</span><span></span></div>
            </div>

            {/* SVG Core lines */}
            <svg className="w-full h-full relative z-10" viewBox="0 0 500 200" preserveAspectRatio="none">
              {/* Academy linear waves */}
              <polyline
                fill="none"
                stroke="#f59e0b"
                strokeWidth="2.5"
                points="0,170 100,150 200,130 300,120 400,90 500,75"
              />
              {/* Luxury MLS curves */}
              <polyline
                fill="none"
                stroke="#10b981"
                strokeWidth="2.5"
                points="0,140 100,110 200,105 300,70 400,45 500,20"
              />
            </svg>

            <div className="flex justify-between text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-850">
              <span>Jan-Feb</span>
              <span>Mar-Apr</span>
              <span>May-Jun</span>
              <span>Jul-Aug</span>
              <span>Sep-Oct</span>
              <span>Nov-Dec Reference</span>
            </div>
          </div>
        </div>

        {/* Quick actions panel */}
        <div className="lg:col-span-4 bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
          <div>
            <h3 className="text-xs font-extrabold uppercase text-slate-200 tracking-wider">Operational Links</h3>
            <p className="text-[9px] text-slate-500 uppercase mt-0.5">Instant config, profile and landing changes</p>
          </div>
          <div className="h-0.5 w-12 bg-amber-500" />
          
          <div className="grid grid-cols-1 gap-3 text-xs pt-2">
            <Link 
              to="/admin/hero"
              className="flex items-center justify-between p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-amber-500/30 transition-all font-bold uppercase tracking-wider text-slate-350 hover:text-slate-100"
            >
              <span>Modify Landing Hero Splits</span>
              <ArrowUpRight className="w-4 h-4 text-amber-500" />
            </Link>
            <Link 
              to="/admin/contact"
              className="flex items-center justify-between p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-amber-500/30 transition-all font-bold uppercase tracking-wider text-slate-350 hover:text-slate-100"
            >
              <span>Update Contacts & Hours</span>
              <ArrowUpRight className="w-4 h-4 text-amber-500" />
            </Link>
            <Link 
              to="/admin/profile"
              className="flex items-center justify-between p-3 bg-slate-950 border border-slate-850 rounded-xl hover:border-amber-500/30 transition-all font-bold uppercase tracking-wider text-slate-350 hover:text-slate-100"
            >
              <span>Manage Admin profile</span>
              <ArrowUpRight className="w-4 h-4 text-amber-500" />
            </Link>
          </div>

          <div className="p-4 bg-slate-950 border border-slate-850 rounded-xl text-[10px] text-slate-450 leading-relaxed font-light">
            💡 <strong className="text-slate-300">Operational Guideline:</strong> Any modifications saved here deploy and refresh the public storefront landing immediately.
          </div>
        </div>

      </div>

      {/* 4. RECENT ADDITIONS VIEW */}
      <div className="bg-slate-900 border border-slate-850 p-6 rounded-2xl space-y-4">
        <div className="flex justify-between items-center border-b border-slate-850 pb-4">
          <div>
            <h3 className="text-xs font-extrabold uppercase text-slate-200 tracking-wider">Recently Added Real Estate Assets</h3>
            <p className="text-[9px] text-slate-400 mt-0.5">Last three active properties cataloged inside system</p>
          </div>
          <Link 
            to="/admin/properties"
            className="text-[10px] text-amber-500 hover:text-amber-600 uppercase font-black tracking-widest"
          >
            Review all records →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead>
              <tr className="border-b border-slate-850 text-slate-500 font-bold uppercase text-[9px] tracking-wider">
                <th className="pb-3">Reference asset</th>
                <th className="pb-3">Location</th>
                <th className="pb-3">Price</th>
                <th className="pb-3">Type</th>
                <th className="pb-3">Intent</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-850">
              {recentProps.map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-850/30 transition-colors">
                  <td className="py-3 flex items-center gap-3">
                    <img 
                      src={prop.image} 
                      alt={prop.title}
                      className="w-10 h-10 object-cover rounded-lg border border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-bold text-slate-200 uppercase tracking-wide">{prop.title}</span>
                  </td>
                  <td className="py-3 text-slate-400">{prop.location}</td>
                  <td className="py-3 text-amber-500 font-bold font-mono">{prop.price}</td>
                  <td className="py-3 text-slate-350">{prop.type}</td>
                  <td className="py-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${
                      prop.status === 'Buy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'
                    }`}>
                      For {prop.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button 
                      onClick={() => navigate('/admin/properties')}
                      className="p-1 px-3 bg-slate-950 hover:bg-slate-800 border border-slate-805 text-[10px] text-slate-300 rounded font-bold uppercase transition-all"
                    >
                      Configure
                    </button>
                  </td>
                </tr>
              ))}
              {recentProps.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center py-6 text-slate-500 italic">No property records cataloged yet. Please create one.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
