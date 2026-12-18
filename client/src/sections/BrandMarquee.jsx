import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';

/* All 16 partner brands with vibrant gradient cards & real uploaded logos */
const row1Brands = [
  {
    name: 'Flipkart',
    color: '#FFE500',
    logoSrc: '/brands/flipkart.png',
    cardBg: 'bg-gradient-to-br from-[#ffe500] via-[#ffd000] to-[#f59e0b]',
    imgClass: 'w-full h-full object-contain p-3 scale-[1.08]',
  },
  {
    name: 'Plum',
    color: '#a855f7',
    logoSrc: '/brands/plum.png',
    cardBg: 'bg-gradient-to-br from-[#f3e8ff] via-[#e9d5ff] to-[#d8b4fe]',
    imgClass: 'w-full h-full object-contain p-3 scale-[1.08] mix-blend-multiply',
  },
  {
    name: 'Santoor',
    color: '#fb923c',
    logoSrc: '/brands/santoor.png',
    cardBg: 'bg-gradient-to-br from-[#ff9800] to-[#ea580c]',
    imgClass: 'w-full h-full object-cover object-center scale-[1.04]',
  },
  {
    name: 'Tira',
    color: '#ef4444',
    logoSrc: '/brands/tira.png',
    cardBg: 'bg-gradient-to-br from-[#18080c] via-[#0a0a0a] to-[#2b0912]',
    imgClass: 'w-full h-full object-contain p-4 scale-[1.08]',
  },
  {
    name: 'Kapiva',
    color: '#4ade80',
    logoSrc: '/brands/kapiva.png',
    cardBg: 'bg-[#0d2212]',
    imgClass: 'w-full h-full object-cover object-center',
  },
  {
    name: 'Dot & Key',
    color: '#ec4899',
    logoSrc: '/brands/dot-and-key.jpg',
    cardBg: 'bg-gradient-to-br from-[#fbcfe8] via-[#f9a8d4] to-[#fda4af]',
    imgClass: 'w-full h-full object-contain p-1.5 scale-[1.06]',
  },
  {
    name: 'Kurkure',
    color: '#f97316',
    logoSrc: '/brands/kurkure.jpg',
    cardBg: 'bg-gradient-to-br from-[#fff7ed] via-[#ffedd5] to-[#bae6fd]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.08] mix-blend-multiply',
  },
  {
    name: 'Google Gemini',
    color: '#38bdf8',
    logoSrc: '/brands/gemini.png',
    cardBg: 'bg-gradient-to-br from-[#dbeafe] via-[#ede9fe] to-[#fef3c7]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.12] mix-blend-multiply',
  },
];

const row2Brands = [
  {
    name: 'Joy',
    color: '#22c55e',
    logoSrc: '/brands/joy.png',
    cardBg: 'bg-gradient-to-br from-[#dcfce7] via-[#d1fae5] to-[#a7f3d0]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.12] mix-blend-multiply',
  },
  {
    name: 'Maggi',
    color: '#facc15',
    logoSrc: '/brands/maggi.png',
    cardBg: 'bg-gradient-to-br from-[#fef08a] via-[#fde047] to-[#fca5a5]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.1] mix-blend-multiply',
  },
  {
    name: 'India Gate',
    color: '#f59e0b',
    logoSrc: '/brands/india-gate.png',
    cardBg: 'bg-gradient-to-br from-[#fef3c7] via-[#fde68a] to-[#fed7aa]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.08] mix-blend-multiply',
  },
  {
    name: 'Paytm',
    color: '#00BAF2',
    logoSrc: '/brands/paytm.png',
    cardBg: 'bg-gradient-to-b from-[#00baf2] from-50% to-[#002970] to-50%',
    imgClass: 'w-full h-full object-contain scale-[1.05]',
  },
  {
    name: 'Foxtale',
    color: '#fb923c',
    logoSrc: '/brands/foxtale.jpg',
    cardBg: 'bg-gradient-to-br from-[#ffedd5] via-[#fed7aa] to-[#fecaca]',
    imgClass: 'w-full h-full object-contain p-1.5 scale-[1.1] mix-blend-multiply',
  },
  {
    name: 'Swiss Beauty',
    color: '#e11d48',
    logoSrc: '/brands/swiss-beauty.jpg',
    cardBg: 'bg-[#4a061b]',
    imgClass: 'w-full h-full object-cover object-center scale-[1.03]',
  },
  {
    name: 'Pilgrim',
    color: '#34d399',
    logoSrc: '/brands/pilgrim.png',
    cardBg: 'bg-gradient-to-br from-[#d1fae5] via-[#ccfbf1] to-[#e0f2fe]',
    imgClass: 'w-full h-full object-contain p-2 scale-[1.1] mix-blend-multiply',
  },
  {
    name: 'Bambu Lab 3D Printer',
    color: '#22c55e',
    logoSrc: '/brands/bambu-lab.png',
    cardBg: 'bg-[#d4d4d4]',
    imgClass: 'w-full h-full object-cover object-center scale-[1.04]',
  },
];

const allBrands = [...row1Brands, ...row2Brands];

const SpiralBrandCard = ({ brand, index, activeIndex, isMobile }) => {
  const delta = index - activeIndex;
  const absDelta = Math.abs(delta);

  // Keep 4+ cards cleanly spread across the full width simultaneously
  if (absDelta > 4.2) return null;

  const angleStep = isMobile ? 0.48 : 0.46;
  const theta = delta * angleStep;
  const radiusX = isMobile ? 210 : 590;
  const radiusZ = isMobile ? 160 : 320;
  const stepY = isMobile ? 96 : 112;

  const x = radiusX * Math.sin(theta);
  const z = radiusZ * (Math.cos(theta) - 1);
  const y = delta * stepY;
  const rotateY = -(theta * 180) / Math.PI;
  const rotateX = delta * -2;

  const opacity = absDelta <= 2.6 ? 1 : Math.max(0, 1 - (absDelta - 2.6) / 1.5);
  const scale = Math.max(0.76, 1 - absDelta * 0.045);
  const zIndex = Math.round(50 - absDelta * 8);

  return (
    <div
      className="absolute top-1/2 left-1/2 will-change-transform pointer-events-none"
      style={{
        zIndex,
        opacity,
        transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) rotateX(${rotateX.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
        transformStyle: 'preserve-3d',
      }}
    >
      <div
        className={`relative w-[245px] sm:w-[325px] lg:w-[375px] h-[142px] sm:h-[186px] lg:h-[212px] rounded-2xl border border-white/25 flex flex-col items-center justify-center overflow-hidden ${
          brand.cardBg || 'bg-white'
        }`}
        style={{
          backfaceVisibility: 'visible',
          boxShadow: `0 24px 60px rgba(0, 0, 0, 0.5), 0 0 36px ${brand.color}40`,
        }}
      >
        {/* Top luminous brand accent bar */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2.5px] z-20"
          style={{
            background: `linear-gradient(90deg, transparent 5%, ${brand.color} 50%, transparent 95%)`,
          }}
        />

        {/* Subtle glossy diagonal highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-20"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, transparent 45%, rgba(0,0,0,0.08) 100%)',
          }}
        />

        <img
          src={brand.logoSrc}
          alt={`${brand.name} logo`}
          loading="lazy"
          decoding="async"
          className={`relative z-10 ${brand.imgClass || 'w-full h-full object-contain p-2'}`}
        />
      </div>
    </div>
  );
};

const BrandMarquee = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(1.2);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.45,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const minIdx = 1.2;
    const maxIdx = allBrands.length - 2.2;
    setActiveIndex(minIdx + latest * (maxIdx - minIdx));
  });

  const currentIdx = Math.min(allBrands.length - 1, Math.max(0, Math.round(activeIndex)));
  const activeBrand = allBrands[currentIdx] || allBrands[0];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080d22] text-white border-t border-b border-white/10 h-[260vh] sm:h-[290vh]"
    >
      {/* Sticky Full-Screen Colorful 3D Spiral Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pb-6 sm:pb-10">
        {/* Vibrant Multi-Color Aurora Backdrop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 18% 35%, rgba(80, 78, 216, 0.28), transparent 70%), radial-gradient(ellipse 55% 45% at 82% 65%, rgba(222, 13, 64, 0.22), transparent 70%), radial-gradient(ellipse 50% 45% at 50% 55%, ${activeBrand.color}24, transparent 70%)`,
          }}
        />

        {/* Section Header with Top Backdrop Mask so ascending cards never collide with text */}
        <div className="relative z-50 w-full bg-gradient-to-b from-[#080d22] via-[#080d22]/90 to-transparent pt-20 sm:pt-24 pb-8 px-6 text-center">
          <div className="max-w-[1200px] mx-auto">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-label text-[11px] text-[#ffc201] tracking-[0.22em] font-bold mb-2 block"
            >
              BRAND COLLABORATIONS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[24px] sm:text-[32px] lg:text-[38px] font-bold text-white tracking-tight"
            >
              Trusted by India&apos;s{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff5f87] to-[#8b5cf6]">
                Top Brands
              </span>{' '}
              for Strategic Campaigns
            </motion.h2>
          </div>
        </div>

        {/* Full-Width 3D Ascending Spiral Viewport */}
        <div
          className="relative flex-1 w-full overflow-hidden"
          style={{
            perspective: isMobile ? '750px' : '1150px',
            perspectiveOrigin: '50% 48%',
            transformStyle: 'preserve-3d',
            maskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, white 10%, white 90%, transparent 100%)',
          }}
        >
          {allBrands.map((brand, i) => (
            <SpiralBrandCard
              key={brand.name}
              brand={brand}
              index={i}
              activeIndex={activeIndex}
              isMobile={isMobile}
            />
          ))}
        </div>

        {/* Compact Progress Indicator at Bottom */}
        <div className="relative z-50 flex flex-col items-center gap-2 pt-2">
          <div className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 shadow-lg">
            {allBrands.map((brand, idx) => (
              <span
                key={brand.name}
                title={brand.name}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIdx ? 'w-6 bg-[#ffc201]' : 'w-1.5 bg-white/30'
                }`}
              />
            ))}
          </div>
          <span className="font-label text-[9px] text-gray-300 tracking-[0.18em]">
            {activeBrand.name.toUpperCase()} · SCROLL TO EXPLORE {allBrands.length} PARTNER BRANDS ({currentIdx + 1}/{allBrands.length})
          </span>
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
