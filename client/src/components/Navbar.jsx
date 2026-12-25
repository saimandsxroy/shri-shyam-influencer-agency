import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = ['Home', 'Services', 'Campaigns', 'Influencers', 'About', 'Contact'];

const BrandLockup = ({ showTooltip = false, compact = false }) => (
  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
    <div className="rounded-xl bg-white p-1 shadow-sm border border-[#240A03]/10 flex-shrink-0">
      <picture>
        <source srcSet="/fox-logo.webp" type="image/webp" />
        <img
          src="/fox-logo.png"
          alt="The Hidden Fox Co. Logo"
          width="32"
          height="32"
          className={compact ? 'w-7 h-7 object-contain' : 'w-7 h-7 sm:w-8 sm:h-8 object-contain'}
        />
      </picture>
    </div>
    <div className="flex flex-col min-w-0">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <span className="font-display text-[17px] sm:text-[21px] font-extrabold text-[#240A03] leading-none tracking-tight whitespace-nowrap">
          The Hidden Fox Co.
        </span>
        <div className="relative group flex-shrink-0">
          <img
            src="/ceo.jpg"
            alt="Vivek Mehta, Founder & CEO of The Hidden Fox Co."
            width="28"
            height="28"
            className="w-7 h-7 rounded-full object-cover border-2 border-[#FF6A00] group-hover:border-[#D92B04] transition-colors duration-300 shadow-[0_0_10px_rgba(255,106,0,0.3)]"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#FFF3E2] rounded-full" />
          {showTooltip && (
            <span className="absolute left-1/2 -translate-x-1/2 -bottom-8 bg-[#240A03] text-[#FFF3E2] text-[10px] py-0.5 px-2 rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
              CEO &amp; Owner
            </span>
          )}
        </div>
      </div>
      {!compact && (
        <span className="font-label text-[9px] text-[#C84B08] font-bold tracking-[0.15em] mt-0.5">
          Influencer Marketing Agency
        </span>
      )}
    </div>
  </div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header>
        <motion.nav
          initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: scrolled ? 'rgba(255, 243, 226, 0.94)' : 'rgba(255, 243, 226, 0.72)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          boxShadow: scrolled ? '0 8px 28px rgba(36, 10, 3, 0.08)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(36, 10, 3, 0.09)'
            : '1px solid rgba(36, 10, 3, 0.05)',
        }}
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-3.5 flex items-center justify-between">
          <a href="#home" aria-label="The Hidden Fox Co. Home">
            <BrandLockup showTooltip />
          </a>

          {/* Center Links — Desktop */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="group relative font-label text-[11px] font-bold tracking-[0.12em] text-[#5A2C1B] hover:text-[#240A03] transition-colors duration-200"
              >
                {link}
                <span className="absolute bottom-[-4px] left-0 h-[2px] w-0 bg-gradient-to-r from-[#FF6A00] to-[#D92B04] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white font-body text-[12px] font-semibold px-[22px] py-[10px] rounded-full shadow-[0_6px_18px_rgba(217,43,4,0.28)] hover:shadow-[0_10px_24px_rgba(217,43,4,0.4)] hover:brightness-105 transition-all duration-300"
            >
              Contact Us
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-full text-[#240A03] hover:bg-[#240A03]/5 transition-colors"
              aria-label="Open menu"
            >
              <HiOutlineMenuAlt3 size={24} />
            </button>
          </div>
        </div>
      </motion.nav>
      </header>

      {/* Mobile Full-Screen Warm Peach Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-gradient-to-b from-[#FFF3E2] to-[#FCE2C2] flex flex-col text-[#240A03]"
          >
            <div className="flex justify-between items-center px-5 py-4 border-b border-[#240A03]/10">
              <BrandLockup compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full text-[#240A03] hover:bg-[#240A03]/5 transition-colors"
                aria-label="Close menu"
              >
                <HiX size={24} />
              </button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center gap-7">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.05, duration: 0.35 }}
                  className="font-display text-3xl font-semibold text-[#240A03] hover:text-[#D92B04] transition-colors"
                >
                  {link}
                </motion.a>
              ))}
            </div>

            <div className="px-6 pb-8">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white font-body text-[13px] font-semibold py-4 rounded-full shadow-lg transition-colors"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
