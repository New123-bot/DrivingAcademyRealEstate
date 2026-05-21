import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Global styling components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';

// Modals
import BookingModal from './components/BookingModal';
import PropertyDetailModal from './components/PropertyDetailModal';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import DrivingSchool from './pages/DrivingSchool';
import RealEstate from './pages/RealEstate';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

// Shared types
import { Property } from './data/dummyData';

// Router-level scroll position restorer
function ScrollRestore() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as any
    });
  }, [pathname]);
  return null;
}

export default function App() {
  // Modal states
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  
  const [isPropertyOpen, setIsPropertyOpen] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Trigger Booking Modal
  const handleOpenBooking = (packageId?: string) => {
    setSelectedPackageId(packageId);
    setIsBookingOpen(true);
  };

  // Trigger Property Modal
  const handleOpenProperty = (property: Property) => {
    setSelectedProperty(property);
    setIsPropertyOpen(true);
  };

  return (
    <Router>
      {/* Dynamic Scroll Restorer */}
      <ScrollRestore />

      <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-sans">
        
        {/* Sticky Header Navbar */}
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        {/* Main Content Sections */}
        <main className="flex-grow">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  onOpenBooking={() => handleOpenBooking()} 
                  onOpenProperty={handleOpenProperty} 
                />
              } 
            />
            <Route path="/about" element={<About />} />
            <Route 
              path="/driving-school" 
              element={<DrivingSchool onOpenBooking={handleOpenBooking} />} 
            />
            <Route 
              path="/real-estate" 
              element={<RealEstate onOpenProperty={handleOpenProperty} />} 
            />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Structural Footer */}
        <Footer />

        {/* Floating Utilities */}
        <WhatsAppButton />
        <ScrollToTop />

        {/* Booking Portal Drawer */}
        <BookingModal 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
          selectedPackageId={selectedPackageId} 
        />

        {/* Property Showcase Details Portal */}
        <PropertyDetailModal 
          isOpen={isPropertyOpen} 
          onClose={() => {
            setIsPropertyOpen(false);
            setSelectedProperty(null);
          }} 
          property={selectedProperty} 
        />

      </div>
    </Router>
  );
}
