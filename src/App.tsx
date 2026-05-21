import { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

// Auth State Context Wrapper
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './layouts/AdminLayout';

// Public Layout structures
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop from './components/ScrollToTop';

// Modals
import BookingModal from './components/BookingModal';
import PropertyDetailModal from './components/PropertyDetailModal';

// Home pages
import Home from './pages/Home';
import About from './pages/About';
import DrivingSchool from './pages/DrivingSchool';
import RealEstate from './pages/RealEstate';
import Gallery from './pages/Gallery';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

// Admin panel views
import Login from './pages/admin/Login';
import DashboardOverview from './pages/admin/DashboardOverview';
import ManageProperties from './pages/admin/ManageProperties';
import ManageDriving from './pages/admin/ManageDriving';
import ManageGallery from './pages/admin/ManageGallery';
import ManageTestimonials from './pages/admin/ManageTestimonials';
import ManageHero from './pages/admin/ManageHero';
import ManageContact from './pages/admin/ManageContact';
import AdminProfile from './pages/admin/AdminProfile';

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

function AppContent({
  onOpenBooking,
  onOpenProperty,
  isBookingOpen,
  setIsBookingOpen,
  selectedPackageId,
  isPropertyOpen,
  setIsPropertyOpen,
  selectedProperty,
  setSelectedProperty
}: any) {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  if (isAdminPath) {
    return (
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<DashboardOverview />} />
          <Route path="properties" element={<ManageProperties />} />
          <Route path="driving" element={<ManageDriving />} />
          <Route path="gallery" element={<ManageGallery />} />
          <Route path="testimonials" element={<ManageTestimonials />} />
          <Route path="hero" element={<ManageHero />} />
          <Route path="contact" element={<ManageContact />} />
          <Route path="profile" element={<AdminProfile />} />
        </Route>
      </Routes>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950 font-sans">
      {/* Sticky Header Navbar */}
      <Navbar onOpenBooking={onOpenBooking} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        <Routes>
          <Route 
            path="/" 
            element={
              <Home 
                onOpenBooking={() => onOpenBooking()} 
                onOpenProperty={onOpenProperty} 
              />
            } 
          />
          <Route path="/about" element={<About />} />
          <Route 
            path="/driving-school" 
            element={<DrivingSchool onOpenBooking={onOpenBooking} />} 
          />
          <Route 
            path="/real-estate" 
            element={<RealEstate onOpenProperty={onOpenProperty} />} 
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
  );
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
    <AuthProvider>
      <Router>
        {/* Dynamic Scroll Restorer */}
        <ScrollRestore />
        <AppContent 
          onOpenBooking={handleOpenBooking}
          onOpenProperty={handleOpenProperty}
          isBookingOpen={isBookingOpen}
          setIsBookingOpen={setIsBookingOpen}
          selectedPackageId={selectedPackageId}
          isPropertyOpen={isPropertyOpen}
          setIsPropertyOpen={setIsPropertyOpen}
          selectedProperty={selectedProperty}
          setSelectedProperty={setSelectedProperty}
        />
      </Router>
    </AuthProvider>
  );
}
