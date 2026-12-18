import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import SiteBackground from './components/SiteBackground';
import NavigationRouter from './components/NavigationRouter';
import Breadcrumb from './components/Breadcrumb';
import FooterRouter from './components/FooterRouter';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AboutAndWorkPage from './pages/AboutAndWorkPage';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';
import PhotoGalleryPage from './pages/PhotoGalleryPage';

// Maps the page names used by HomePage buttons to real URLs
const PAGE_ROUTES = {
  Home: '/',
  About: '/about',
  'About & Work': '/about-work',
  Work: '/work',
  Contact: '/contact',
  Gallery: '/gallery',
};

// Page wrapper component for consistent transitions
const PageContainer = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
};

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Navigate by page name → URL (used by HomePage buttons)
  const goToPage = (pageName) => {
    navigate(PAGE_ROUTES[pageName] ?? '/');
  };

  // Handle page transitions
  const handleTransitionStart = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  };

  // Scroll to top on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    handleTransitionStart();
  }, [location.pathname]);

  return (
    // No bg-* classes here: the fixed SiteBackground sits behind everything
    <div className="text-white min-h-screen overflow-x-hidden">
      {/* Premium dark background */}
      <SiteBackground />

      {/* Page Transition Overlay */}
      <AnimatePresence mode="wait">
        {isTransitioning && <PageTransition key="transition" />}
      </AnimatePresence>

      {/* Navigation */}
      <NavigationRouter
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Breadcrumb Navigation */}
      <Breadcrumb />

      {/* Main Content */}
      <div className="pt-12 pb-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageContainer>
                  <HomePage setCurrentPage={goToPage} />
                </PageContainer>
              }
            />
            <Route
              path="/about"
              element={
                <PageContainer>
                  <AboutPage />
                </PageContainer>
              }
            />
            <Route
              path="/about-work"
              element={
                <PageContainer>
                  <AboutAndWorkPage />
                </PageContainer>
              }
            />
            <Route
              path="/work"
              element={
                <PageContainer>
                  <WorkPage
                    setSelectedProject={setSelectedProject}
                    setShowProjectModal={setShowProjectModal}
                  />
                </PageContainer>
              }
            />
            <Route
              path="/contact"
              element={
                <PageContainer>
                  <ContactPage />
                </PageContainer>
              }
            />
            <Route
              path="/gallery"
              element={
                <PageContainer>
                  <PhotoGalleryPage />
                </PageContainer>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      {/* Project Modal (shows the ORIGINAL image) */}
      <AnimatePresence>
        {showProjectModal && selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowProjectModal(false)}
          >
            <motion.div
              className="bg-gray-900 rounded-lg overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Responsive Full Image */}
              <div className="w-full bg-black/30 flex items-center justify-center p-2 sm:p-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[65vh] sm:max-h-[70vh] object-contain"
                />
              </div>

              {/* Project Details */}
              <div className="p-5 sm:p-8">
                <span className="text-amber-400 font-semibold text-sm">
                  {selectedProject.category}
                </span>

                <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 mb-4">
                  {selectedProject.title}
                </h2>

                <p className="text-gray-300 mb-6">
                  {selectedProject.description}
                </p>

                <p className="text-sm text-gray-400">
                  Tools: Adobe Photoshop, Adobe Illustrator, Canva
                </p>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowProjectModal(false)}
                  className="mt-6 px-6 py-2 bg-amber-400 text-black font-bold rounded-lg hover:shadow-lg hover:shadow-amber-400/30 transition"
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <FooterRouter />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;