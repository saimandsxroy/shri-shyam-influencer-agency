import { useRef, useState } from 'react';
import { useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import allBrands from '../data/brands.json';
import { useIsMobile } from '../hooks/useCarouselStage';
import { AuroraBackdrop, SectionHeader, TopLuminousAccent } from '../components/Stage3DUI';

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
        className={`relative w-[245px] sm:w-[325px] lg:w-[375px] h-[142px] sm:h-[186px] lg:h-[212px] rounded-2xl border border-[#240A03]/12 flex flex-col items-center justify-center overflow-hidden ${
          brand.cardBg || 'bg-white'
        }`}
        style={{
          backfaceVisibility: 'visible',
          boxShadow: `0 20px 50px rgba(36, 10, 3, 0.14), 0 0 30px ${brand.color}28`,
        }}
      >
        <TopLuminousAccent
          barBackground={`linear-gradient(90deg, transparent 5%, ${brand.color} 50%, transparent 95%)`}
          barClassName="absolute top-0 left-0 right-0 h-[2.5px] z-20"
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
          width={brand.width}
          height={brand.height}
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
  const isMobile = useIsMobile();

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
      style={{ background: 'linear-gradient(180deg, #FFF5E8 0%, #FFE6C7 55%, #FFF3E2 100%)' }}
      className="relative text-[#240A03] border-t border-b border-[#240A03]/10 h-[310vh] sm:h-[340vh]"
    >
      {/* Sticky Full-Screen Colorful 3D Spiral Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pb-6 sm:pb-10">
        <AuroraBackdrop
          accentColor={activeBrand.color}
          primaryPos="18% 35%"
          primaryAlpha={0.14}
          secondaryPos="82% 65%"
          secondaryAlpha={0.11}
        />

        {/* Section Header with Top Backdrop Mask so ascending cards never collide with text */}
        <div className="relative z-50 w-full bg-gradient-to-b from-[#FFF5E8] via-[#FFF5E8]/90 to-transparent pt-20 sm:pt-24 pb-8 px-6 text-center">
          <SectionHeader
            wrapperClassName="max-w-[1200px] mx-auto"
            eyebrow="BRAND COLLABORATIONS"
            eyebrowClassName="font-label text-[11px] text-[#D92B04] tracking-[0.22em] font-bold mb-2 block"
            titleY={15}
            titleClassName="text-[24px] sm:text-[32px] lg:text-[38px] font-bold text-[#240A03] tracking-tight"
            title={
              <>
                Trusted by India&apos;s{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06]">
                  Top Brands
                </span>{' '}
                for Strategic Campaigns
              </>
            }
          />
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
          <div className="flex flex-wrap justify-center items-center gap-1.5 max-w-[90vw] px-4 py-2 rounded-full bg-white/85 backdrop-blur-md border border-[#240A03]/12 shadow-md">
            {allBrands.map((brand, idx) => (
              <span
                key={brand.name}
                title={brand.name}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === currentIdx ? 'w-6 bg-[#D92B04]' : 'w-1.5 bg-[#240A03]/20'
                }`}
              />
            ))}
          </div>
          <span className="font-label text-[9px] text-[#5A2C1B] font-semibold tracking-[0.18em] max-w-[92vw] truncate text-center px-3">
            {activeBrand.name.toUpperCase()} · SCROLL TO EXPLORE {allBrands.length} PARTNER BRANDS ({currentIdx + 1}/{allBrands.length})
          </span>
        </div>
      </div>
    </section>
  );
};

export default BrandMarquee;
