import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const testimonials = [
  {
    quote: 'The Hidden Fox Co. delivered 10x ROI on our Diwali campaign. Their influencer matching is unmatched in India.',
    name: 'Rohit Sharma',
    role: 'CMO, StyleBazaar',
    rating: 5,
    accent: '#ffc201',
    avatarBg: 'from-[#f59e0b] to-[#de0d40]',
  },
  {
    quote: 'The team understood our brand voice and found creators who genuinely loved our product. Sales doubled in 3 weeks.',
    name: 'Priya Mehta',
    role: 'Founder, GlowUp Cosmetics',
    rating: 5,
    accent: '#ec4899',
    avatarBg: 'from-[#de0d40] to-[#a855f7]',
  },
  {
    quote: 'Transparent reporting, strong creator relationships, and results that exceeded every KPI. Will work again!',
    name: 'Aakash Gupta',
    role: 'Marketing Head, TechGadgetsIN',
    rating: 5,
    accent: '#38bdf8',
    avatarBg: 'from-[#0ea5e9] to-[#504ed8]',
  },
  {
    quote: 'From nano to celebrity — they have it all. Our reach went from 1M to 15M in a single month.',
    name: 'Sneha Kapoor',
    role: 'Brand Manager, FoodieFirst',
    rating: 5,
    accent: '#10b981',
    avatarBg: 'from-[#10b981] to-[#0ea5e9]',
  },
  {
    quote: "Best influencer marketing team I've worked with. Creative, data-driven and always on deadline.",
    name: 'Vivek Nair',
    role: 'CEO, FitLife India',
    rating: 5,
    accent: '#8b5cf6',
    avatarBg: 'from-[#504ed8] to-[#ec4899]',
  },
];

const getInitials = (name) => {
  return name.split(' ').map((w) => w[0]).join('');
};

const Testimonials = () => {
  const [flowPos, setFlowPos] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const hoveredRef = useRef(false);
  const targetPosRef = useRef(null);
  const { ref: sectionRef, inView } = useInView({ threshold: 0.08 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Continuous smooth 3D coverflow glide
  useEffect(() => {
    if (!inView) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let animId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      if (document.hidden) {
        lastTime = now;
        animId = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      setFlowPos((prev) => {
        if (targetPosRef.current !== null) {
          const diff = targetPosRef.current - prev;
          if (Math.abs(diff) < 0.008) {
            const snapped = ((targetPosRef.current % testimonials.length) + testimonials.length) % testimonials.length;
            targetPosRef.current = null;
            return snapped;
          }
          return prev + diff * Math.min(1, dt * 6.5);
        }

        const speed = hoveredRef.current ? 0.04 : 0.24;
        return (prev + dt * speed) % testimonials.length;
      });

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [inView]);

  const getCircularOffset = (idx, center, total) => {
    let diff = idx - center;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const focusCard = (idx) => {
    const offset = getCircularOffset(idx, flowPos, testimonials.length);
    targetPosRef.current = flowPos + offset;
  };

  // Find closest front card
  let frontIdx = 0;
  let minDist = 99;
  testimonials.forEach((_, idx) => {
    const d = Math.abs(getCircularOffset(idx, flowPos, testimonials.length));
    if (d < minDist) {
      minDist = d;
      frontIdx = idx;
    }
  });

  const activeTestimonial = testimonials[frontIdx];
  const spreadX = isMobile ? 195 : 320;

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080d22] py-20 lg:py-28 text-white overflow-hidden select-none border-t border-white/10"
    >
      {/* Dynamic Colorful Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 20% 25%, rgba(80, 78, 216, 0.24), transparent 70%), radial-gradient(ellipse 55% 45% at 80% 75%, rgba(222, 13, 64, 0.20), transparent 70%), radial-gradient(ellipse 50% 45% at 50% 55%, ${activeTestimonial.accent}24, transparent 70%)`,
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-12 lg:mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label text-[12px] text-[#ffc201] tracking-[0.18em] mb-4 block font-bold"
          >
            CLIENT LOVE
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[36px] sm:text-[44px] lg:text-[50px] font-semibold tracking-tight leading-[1.1] text-white"
          >
            Trusted by India&apos;s Fastest
            <br className="hidden sm:block" />{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff5f87] to-[#8b5cf6]">
              Growing Brands
            </span>
          </motion.h2>
        </div>

        {/* ─── 3D Continuous Coverflow Stage ─── */}
        <div className="relative w-full h-[350px] sm:h-[370px] lg:h-[390px]">
          {/* Subtle 3D Horizon Glow Bar */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 bottom-4 -translate-x-1/2 w-[300px] sm:w-[760px] h-24 rounded-full blur-3xl pointer-events-none opacity-45"
            style={{ background: `radial-gradient(circle, ${activeTestimonial.accent}, transparent 70%)` }}
          />

          <div
            className="relative w-full h-full"
            style={{
              perspective: isMobile ? '900px' : '1300px',
              perspectiveOrigin: '50% 50%',
              transformStyle: 'preserve-3d',
            }}
          >
            {testimonials.map((t, idx) => {
              const offset = getCircularOffset(idx, flowPos, testimonials.length);
              const absOffset = Math.abs(offset);

              const x = offset * spreadX;
              const z = -absOffset * (isMobile ? 90 : 120) + (hoveredIdx === idx ? 35 : 0);
              const y = absOffset * 10 + (hoveredIdx === idx ? -8 : 0);
              const rotateY = Math.max(-42, Math.min(42, -offset * 22));
              const scale = Math.max(0.74, 1.05 - absOffset * 0.13) + (hoveredIdx === idx ? 0.04 : 0);
              const opacity = Math.max(0.38, 1 - absOffset * 0.24);
              const zIndex = Math.round(60 - absOffset * 15) + (hoveredIdx === idx ? 20 : 0);
              const isFront = idx === frontIdx;

              return (
                <div
                  key={t.name}
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    hoveredRef.current = true;
                  }}
                  onMouseLeave={() => {
                    setHoveredIdx(null);
                    hoveredRef.current = false;
                  }}
                  onClick={() => focusCard(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      focusCard(idx);
                    }
                  }}
                  aria-label={`Testimonial from ${t.name}, ${t.role}`}
                  className="absolute top-1/2 left-1/2 cursor-pointer focus:outline-none will-change-transform"
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div
                    className={`relative w-[290px] sm:w-[360px] lg:w-[400px] rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-[#161e45]/95 to-[#0b112c]/95 backdrop-blur-xl border overflow-hidden transition-colors duration-300 ${
                      isFront || hoveredIdx === idx ? 'border-white/25' : 'border-white/10'
                    }`}
                    style={{
                      boxShadow:
                        isFront || hoveredIdx === idx
                          ? `0 30px 70px rgba(0, 0, 0, 0.6), 0 0 38px ${t.accent}38`
                          : '0 18px 40px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    {/* Luminous Top-Edge Gradient Light Bar */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2.5px]"
                      style={{
                        background: `linear-gradient(90deg, transparent 6%, ${t.accent} 50%, transparent 94%)`,
                      }}
                    />

                    {/* Soft Top Glow */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-24 pointer-events-none opacity-75"
                      style={{
                        background: `radial-gradient(ellipse 70% 80% at 50% 0%, ${t.accent}28, transparent 75%)`,
                      }}
                    />

                    {/* Decorative Quote Mark */}
                    <span
                      aria-hidden="true"
                      className="absolute top-4 right-6 font-serif text-[72px] leading-none text-white/[0.06] pointer-events-none select-none"
                    >
                      &ldquo;
                    </span>

                    {/* Stars */}
                    <div className="relative z-10 flex gap-1 mb-4" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <span key={i} className="text-[#ffc201] text-[17px] drop-shadow-[0_0_8px_rgba(255,194,1,0.5)]">
                          ★
                        </span>
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="relative z-10 text-[15px] sm:text-[16px] italic text-gray-200 leading-[1.75] mb-6">
                      &ldquo;{t.quote}&rdquo;
                    </p>

                    {/* Divider */}
                    <div className="relative z-10 w-full h-px bg-white/10 mb-4" />

                    {/* Author */}
                    <div className="relative z-10 flex items-center gap-3.5">
                      <div
                        className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.avatarBg} flex items-center justify-center shadow-lg flex-shrink-0`}
                      >
                        <span className="text-[13px] font-bold text-white">
                          {getInitials(t.name)}
                        </span>
                      </div>
                      <div>
                        <p className="text-[15px] font-bold text-white leading-tight">{t.name}</p>
                        <p className="font-label text-[10px] text-gray-400 tracking-wider mt-0.5">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Client Dots */}
        <div className="flex justify-center items-center gap-2 mt-6 relative z-20">
          {testimonials.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => focusCard(idx)}
              aria-label={`Focus testimonial from ${t.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === frontIdx ? 'w-7 bg-[#ffc201]' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
