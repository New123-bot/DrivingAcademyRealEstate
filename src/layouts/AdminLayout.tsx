import React, { useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { 
  Compass, LayoutDashboard, Building2, GraduationCap, 
  Image as ImageIcon, Star, HelpCircle, PhoneCall, 
  UserCog, LogOut, Menu, X, Bell, ShieldCheck, ChevronDown
} from 'lucide-react';

export default function AdminLayout() {
  const { user, logout, isFirebaseSupported } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Properties', path: '/admin/properties', icon: Building2 },
    { name: 'Manage Driving School', path: '/admin/driving', icon: GraduationCap },
    { name: 'Gallery Management', path: '/admin/gallery', icon: ImageIcon },
    { name: 'Testimonials', path: '/admin/testimonials', icon: Star },
    { name: 'Hero Section', path: '/admin/hero', icon: Compass },
    { name: 'Contact Settings', path: '/admin/contact', icon: PhoneCall },
    { name: 'Admin Profile', path: '/admin/profile', icon: UserCog },
  ];

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col md:flex-row font-sans">
      
      {/* 1. DESKTOP SIDEBAR */}
      <aside 
        className={`hidden md:flex flex-col flex-shrink-0 bg-slate-900 border-r border-slate-800 transition-all duration-300 ${
          isSidebarOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <Link to="/" className="flex items-center gap-2">
            <span className="p-1.5 bg-amber-500 rounded-lg text-slate-950">
              <Compass className="w-5 h-5 animate-spin-slow" />
            </span>
            {isSidebarOpen && (
              <span className="font-black text-xs uppercase tracking-widest text-slate-100">
                Apex <span className="text-amber-500">Group</span>
              </span>
            )}
          </Link>
          {isSidebarOpen && (
            <button 
              onClick={() => setIsSidebarOpen(false)}
              className="text-slate-400 hover:text-slate-200 p-1 rounded-md hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Navigation block */}
        <nav className="flex-grow py-6 px-3 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                  isActive 
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/15' 
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-4.5 h-4.5 flex-shrink-0" />
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Footer block */}
        <div className="p-4 border-t border-slate-800">
          {isSidebarOpen ? (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-2 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl border border-rose-500/20 transition-all"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          ) : (
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center py-2 text-rose-400 hover:bg-rose-500/10 rounded-xl"
              title="Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          )}
        </div>
      </aside>

      {/* 2. MOBILE HEADER & NAVIGATION */}
      <header className="md:hidden bg-slate-900 border-b border-slate-800 h-16 flex items-center justify-between px-4 sticky top-0 z-40">
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="p-1.5 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/" className="flex items-center gap-1.5 ml-2">
            <span className="p-1.5 bg-amber-500 rounded-lg text-slate-950">
              <Compass className="w-4.5 h-4.5" />
            </span>
            <span className="font-black text-xs uppercase tracking-wider text-slate-100">Apex Admin</span>
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold uppercase text-amber-500 px-2.5 py-1 bg-amber-500/5 border border-amber-500/15 rounded-full">
            {isFirebaseSupported ? '🔥 Real' : '💾 Demo'}
          </span>
          <img 
            onClick={() => setIsMobileOpen(true)}
            src={user?.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
            alt="Admin Avatar"
            className="w-8 h-8 rounded-full border border-slate-700 cursor-pointer"
            referrerPolicy="no-referrer"
          />
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Overlay */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-black"
            />
            {/* Drawer body */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed top-0 bottom-0 left-0 w-64 bg-slate-900 border-r border-slate-800 shadow-2xl flex flex-col z-10"
            >
              <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
                <span className="font-extrabold text-xs uppercase tracking-widest text-slate-200">
                  Apex Registry Admin
                </span>
                <button 
                  onClick={() => setIsMobileOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-200 rounded-md"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-grow py-6 px-3 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                  const isActive = location.pathname === item.path;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center gap-3 px-3 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
                        isActive 
                          ? 'bg-amber-500 text-slate-950 font-black shadow' 
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-850'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="p-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    setIsMobileOpen(false);
                    handleLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-rose-500/15 hover:bg-rose-500 text-rose-450 hover:text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl border border-rose-551/20 transition-all"
                >
                  <LogOut className="w-4.5 h-4.5" /> Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. MAIN WORK AREA */}
      <div className="flex-grow flex flex-col min-w-0 pr-0">
        
        {/* DESKTOP TOP HEADER */}
        <header className="hidden md:flex h-16 bg-slate-900 border-b border-slate-800 px-8 items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="text-slate-400 hover:text-slate-100 p-1.5 hover:bg-slate-800 rounded-md transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-black uppercase text-amber-500 border border-amber-500/20 bg-amber-500/10 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Administrative Gateway
              </span>
              <span className="text-slate-500 text-xs">|</span>
              <span className="text-slate-400 font-mono text-[10px]">
                {isFirebaseSupported ? '🔥 DATABASE REPLICA: ACTIVE' : '💾 CLOUD OFF-LINE MODE'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 relative">
            {/* Global Preview Entry */}
            <Link 
              to="/" 
              className="text-xs text-amber-500 hover:text-amber-600 font-bold border-b border-amber-500/30 hover:border-amber-500 pb-0.5 transition-all"
            >
              Public App Preview ↗
            </Link>

            {/* Notifications Block */}
            <div className="relative">
              <button 
                onClick={() => {
                  setIsNotificationOpen(!isNotificationOpen);
                  setIsProfileDropdownOpen(false);
                }}
                className="p-1.5 bg-slate-900 hover:bg-slate-850 text-slate-400 hover:text-slate-200 rounded-lg relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-amber-500 rounded-full animate-bounce" />
              </button>

              <AnimatePresence>
                {isNotificationOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsNotificationOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl z-25 overflow-hidden p-2"
                    >
                      <div className="p-3 border-b border-slate-800 flex justify-between items-center">
                        <span className="font-bold text-xs uppercase text-slate-300">Operational Alerts</span>
                        <span className="text-[10px] text-amber-500 font-bold px-2 py-0.5 bg-amber-500/10 rounded">2 Active</span>
                      </div>
                      <div className="divide-y divide-slate-800 text-xs py-1 max-h-72 overflow-y-auto">
                        <div className="p-3 hover:bg-slate-850/50 space-y-1">
                          <p className="font-bold text-slate-200">New Pre-Booking Dispatch</p>
                          <p className="text-slate-400 text-[11px] leading-relaxed">Sarah Jenkins request received for Saturday simulator training slot.</p>
                          <span className="text-[9px] text-slate-500">20 mins ago</span>
                        </div>
                        <div className="p-3 hover:bg-slate-850/50 space-y-1">
                          <p className="font-bold text-slate-200">Escrow Contract Proposal</p>
                          <p className="text-slate-400 text-[11px] leading-relaxed">System recorded a private session request on Golden Crest Villa ($2.45M).</p>
                          <span className="text-[9px] text-slate-500">2 hours ago</span>
                        </div>
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown Component */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileDropdownOpen(!isProfileDropdownOpen);
                  setIsNotificationOpen(false);
                }}
                className="flex items-center gap-2 cursor-pointer focus:outline-none"
              >
                <img 
                  src={user?.photoURL || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'} 
                  alt="Avatar"
                  className="w-8, w-8 h-8 rounded-full border border-slate-705 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left hidden lg:block">
                  <p className="text-xs font-extrabold text-slate-200 leading-none">{user?.name || 'Rajiv Chandra'}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">Principal Administrator</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <AnimatePresence>
                {isProfileDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setIsProfileDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-800 rounded-2xl shadow-xl z-25 overflow-hidden py-1.5"
                    >
                      <Link 
                        to="/admin/profile" 
                        onClick={() => setIsProfileDropdownOpen(false)}
                        className="flex items-center gap-2 px-4 py-2 text-xs text-slate-300 hover:text-slate-100 hover:bg-slate-800 uppercase font-semibold"
                      >
                        <UserCog className="w-4 h-4" /> Edit Profile
                      </Link>
                      <button
                        onClick={() => {
                          setIsProfileDropdownOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 uppercase font-semibold text-left border-t border-slate-800"
                      >
                        <LogOut className="w-4 h-4" /> Sign Out
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
