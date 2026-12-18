import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import Breadcrumb from './components/Breadcrumb';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AboutAndWorkPage from './pages/AboutAndWorkPage';
import WorkPage from './pages/WorkPage';
import ContactPage from './pages/ContactPage';
import PhotoGalleryPage from './pages/PhotoGalleryPage';

function AppContent() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const location = useLocation();

  const handleTransition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 400);
  };

  return (
    <div className="bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white min-h-screen overflow-hidden">
      {/* Page Transition Overlay */}
      <AnimatePresence mode="wait">
        {isTransitioning && <PageTransition key="transition" />}
      </AnimatePresence>

      {/* Navigation */}
      <Navigation
        currentPage={location.pathname}
        setCurrentPage={handleTransition}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      {/* Breadcrumb */}
      <Breadcrumb />

      {/* Page Content with Animation */}
      <AnimatePresence mode="wait" onExitComplete={() => handleTransition()}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage setCurrentPage={handleTransition} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about-work" element={<AboutAndWorkPage />} />
          <Route
            path="/work"
            element={
              <WorkPage
                setSelectedProject={setSelectedProject}
                setShowProjectModal={setShowProjectModal}
              />
            }
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/gallery" element={<PhotoGalleryPage />} />
        </Routes>
      </AnimatePresence>

      {/* Project Modal */}
      {showProjectModal && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
          {/* Modal content remains the same */}
        </div>
      )}

      {/* Footer */}
      <Footer currentPage={location.pathname} setCurrentPage={handleTransition} />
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
