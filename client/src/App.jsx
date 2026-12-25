import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import { HiArrowUp } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

import Navbar from './components/Navbar';
import ErrorBoundary from './components/ErrorBoundary';
import Hero from './sections/Hero';

// Consolidate below-the-fold sections so Hero paints & hydrates first
// while preserving top-level <main> and <footer> accessibility landmarks.
const BelowFoldSections = lazy(() => import('./components/BelowFoldSections'));
const Footer = lazy(() => import('./components/Footer'));

/* ─── Scroll-to-Top Button ─── */
const ScrollToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 500;
      setVisible((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-24 right-8 z-50 w-12 h-12 rounded-full bg-[#240A03] text-white flex items-center justify-center shadow-lg hover:bg-[#D92B04] border border-white/15 transition-colors duration-300"
          aria-label="Scroll to top"
        >
          <HiArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

/* ─── Floating WhatsApp Button ─── */
const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/919060293631?text=Hi!%20I%20am%20interested%20in%20launching%20an%20influencer%20campaign%20with%20The%20Hidden%20Fox%20Co."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-4 py-3 bg-[#25d366] text-white rounded-full shadow-2xl hover:bg-[#20ba5a] transition-all duration-300 hover:scale-105 group border border-white/10"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={22} className="animate-pulse" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out font-display text-[13px] font-bold tracking-wide whitespace-nowrap">
        Chat with us
      </span>
    </a>
  );
};

/* ─── App ─── */
function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Navbar />
        <main>
          <ErrorBoundary>
            <Hero />
          </ErrorBoundary>
          <ErrorBoundary>
            <Suspense fallback={null}>
              <BelowFoldSections />
            </Suspense>
          </ErrorBoundary>
        </main>
        <ErrorBoundary>
          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </ErrorBoundary>
        <ScrollToTop />
        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}

export default App;
