import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Car, Home, Calendar, Award, Map, Compass, BookOpen } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Watch scroll positions
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile nav on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Driving School', path: '/driving-school' },
    { name: 'Real Estate', path: '/real-estate' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/90 border-b border-slate-900/80 backdrop-blur-md shadow-lg py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo on left */}
            <Link to="/" className="flex items-center gap-2.5 group" id="navbar-logo-link">
              <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-slate-900 to-slate-950 text-amber-500 rounded-xl border border-amber-500/30 group-hover:border-amber-500 shadow-md transition-all">
                <div className="absolute inset-0 bg-amber-500/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <Compass className="w-5 h-5 animate-pulse-slow" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-black text-slate-100 tracking-wider leading-none uppercase group-hover:text-amber-500 transition-colors">
                  Apex Group
                </span>
                <span className="text-[9px] font-medium text-amber-500 tracking-widest uppercase leading-none mt-1">
                  Academy & Realty
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8" id="desktop-nav">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative text-xs font-bold uppercase tracking-wider py-2 transition-all hover:text-amber-500 ${
                      isActive ? 'text-amber-500 font-extrabold' : 'text-slate-300'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.div
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* CTA + Mobile Menu Button */}
            <div className="flex items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 active:translate-y-[1px]"
                id="header-booking-cta"
              >
                <Calendar className="w-3.5 h-3.5" /> Book Driving Class
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 text-slate-400 hover:text-slate-150 hover:bg-slate-900 rounded-xl transition-all"
                id="mobile-nav-toggle-btn"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-5 h-5 text-slate-100" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-30 lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute top-0 right-0 bottom-0 w-80 max-w-full bg-slate-950 border-l border-slate-905 flex flex-col justify-between p-6 shadow-2xl pt-24"
            >
              <div className="space-y-8">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest pl-2 block border-l-2 border-amber-500">
                  Global Directory
                </span>
                <nav className="flex flex-col gap-2" id="mobile-nav-links">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        className={`flex items-center gap-3 py-3 px-4 rounded-xl text-sm font-semibold transition-all ${
                          isActive
                            ? 'bg-amber-500/10 text-amber-500 border-l-4 border-amber-500 pl-3'
                            : 'text-slate-300 hover:bg-slate-900 hover:text-slate-100'
                        }`}
                      >
                        {link.name === 'Home' && <Home className="w-4 h-4" />}
                        {link.name === 'Driving School' && <Car className="w-4 h-4" />}
                        {link.name === 'Real Estate' && <Award className="w-4 h-4" />}
                        {link.name === 'Gallery' && <Map className="w-4 h-4" />}
                        {link.name === 'Testimonials' && <BookOpen className="w-4 h-4" />}
                        {link.name === 'About' && <Compass className="w-4 h-4" />}
                        {link.name === 'Contact' && <Calendar className="w-4 h-4" />}
                        {link.name}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              {/* Bottom Mobile Action CTA */}
              <div className="space-y-4">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-amber-500/10"
                >
                  <Calendar className="w-4 h-4" /> Book Classroom Session
                </button>
                <p className="text-[10px] text-slate-500 text-center">
                  Direct Line: +1 (555) 000-0000 · Office Suite 500
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
