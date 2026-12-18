import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiX } from 'react-icons/hi';

const campaigns = [
  { id: 1, title: 'boAt × Tech Creators', platform: 'YouTube', views: '4.2M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 10.39.13.mp4' },
  { id: 2, title: 'Nykaa × Beauty', platform: 'Instagram', views: '3.8M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 10.39.13 (1).mp4' },
  { id: 3, title: 'Zomato × Food Vloggers', platform: 'Reels', views: '2.1M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 10.39.14.mp4' },
  { id: 8, title: 'OnePlus × Gaming Streamers', platform: 'YouTube', views: '5.4M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 22.39.24.mp4' },
  { id: 9, title: 'Flipkart × Big Billion Days', platform: 'Instagram', views: '6.7M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 22.39.47.mp4' },
  { id: 10, title: 'Myntra × Winter Fashion', platform: 'Reels', views: '4.9M', size: 'large', src: '/WhatsApp Video 2026-06-10 at 22.39.47 (1).mp4' },

  { id: 4, title: 'Mamaearth × Lifestyle', platform: 'Reels', views: '1.9M', size: 'small', src: '/WhatsApp Video 2026-06-10 at 10.39.14 (1).mp4' },
  { id: 5, title: 'Meesho × Fashion', platform: 'Instagram', views: '5.1M', size: 'small', src: '/WhatsApp Video 2026-06-10 at 10.39.14 (2).mp4' },
  { id: 6, title: 'boAt Rockerz × Music', platform: 'YouTube', views: '2.7M', size: 'small', src: '/WhatsApp Video 2026-06-10 at 10.39.16.mp4' },
  { id: 7, title: 'Urban Company', platform: 'Reels', views: '1.2M', size: 'small', src: '/WhatsApp Video 2026-06-10 at 10.39.16 (1).mp4' },
  { id: 11, title: 'Groww × Finance Vloggers', platform: 'YouTube', views: '1.8M', size: 'small', src: '/WhatsApp Video 2026-06-10 at 22.39.48.mp4' },
];

const platformColors = {
  YouTube: 'bg-red-500/20 text-red-300 border-red-400/30',
  Instagram: 'bg-purple-500/20 text-purple-200 border-purple-400/30',
  Reels: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
};

/* ─── Fullscreen Video Viewer Modal ─── */
const VideoViewer = ({ src, title, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        aria-label="Close viewer"
      >
        <HiX size={20} />
      </button>

      <div className="absolute top-5 left-5 z-10">
        <p className="text-white text-[14px] font-medium">{title}</p>
      </div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <video
          src={src}
          controls
          autoPlay
          playsInline
          className="w-full h-full max-h-[85vh] object-contain bg-black rounded-2xl"
        />
      </motion.div>
    </motion.div>
  );
};

/* ─── Continuous Curved 3D Arc Video Panel ─── */
const CurvedArcPanel = ({ campaign, offset, maxVisible, onView, onHoverChange, stageInView, compact }) => {
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const stepDeg = compact ? 22 : 18.5;
  const radius = compact ? 380 : 540;
  const zShift = compact ? 240 : 365;
  const panelWidth = compact ? 132 : 164;
  const panelHeight = compact ? 215 : 265;

  const angleDeg = offset * stepDeg;
  const angleRad = (angleDeg * Math.PI) / 180;
  const x = radius * Math.sin(angleRad);
  const z = -radius * Math.cos(angleRad) + zShift;

  const absOffset = Math.abs(offset);
  const fadeStart = maxVisible - 0.7;
  const opacity = absOffset >= maxVisible ? 0 : absOffset <= fadeStart ? 1 : 1 - (absOffset - fadeStart) / 0.7;
  const isVisible = opacity > 0.02;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (stageInView && isVisible) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [stageInView, isVisible]);

  const zIndex = Math.round(10 + absOffset * 10) + (isHovered ? 100 : 0);

  return (
    <div
      onMouseEnter={() => {
        setIsHovered(true);
        onHoverChange(true);
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        onHoverChange(false);
      }}
      onClick={() => isVisible && onView(campaign)}
      role="button"
      tabIndex={isVisible ? 0 : -1}
      aria-hidden={!isVisible}
      onKeyDown={(e) => {
        if (isVisible && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onView(campaign);
        }
      }}
      aria-label={`Play ${campaign.title} (${campaign.platform}, ${campaign.views} views)`}
      className={`absolute top-1/2 left-1/2 group focus:outline-none will-change-transform ${
        isVisible ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'
      }`}
      style={{
        width: `${panelWidth}px`,
        height: `${panelHeight}px`,
        zIndex: isVisible ? zIndex : 1,
        opacity,
        transform: `translate(-50%, -50%) translate3d(${x.toFixed(2)}px, 0px, ${z.toFixed(2)}px) rotateY(${(-angleDeg).toFixed(2)}deg)`,
        transformStyle: 'preserve-3d',
      }}
    >
      <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-[#091337] border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.75)] group-hover:border-[#ffc201]/70 transition-colors duration-300">
        <video
          ref={videoRef}
          src={campaign.src}
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Subtle gradient vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/25 pointer-events-none" />

        {/* LIVE badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1 bg-black/55 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/15">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="font-label text-[8px] text-white tracking-wider">LIVE</span>
        </div>

        {/* Center Play button on hover */}
        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-11 h-11 rounded-full bg-white/95 flex items-center justify-center shadow-xl">
            <svg className="w-4 h-4 text-[#091337] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5 flex flex-col gap-1">
          <p className="text-[11px] sm:text-[12px] font-semibold text-white leading-tight line-clamp-1 drop-shadow">
            {campaign.title}
          </p>
          <div className="flex items-center justify-between gap-1">
            <span className={`inline-block font-label text-[8px] px-1.5 py-0.5 rounded-full border backdrop-blur-sm ${platformColors[campaign.platform] || 'bg-white/10 text-white border-white/20'}`}>
              {campaign.platform}
            </span>
            <span className="font-label text-[10px] text-white/90 font-semibold">{campaign.views}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── VideoReel Section (Continuous 3D Concave Panoramic Theater) ─── */
const VideoReel = () => {
  const [scrollPos, setScrollPos] = useState(3);
  const [viewing, setViewing] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const cardHoveredRef = useRef(false);
  const { ref: sectionRef, inView: stageInView } = useInView({ threshold: 0.05 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Continuous 60fps automatic motion along the 3D concave arc
  useEffect(() => {
    if (!stageInView || viewing) return;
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

      // Gently slow down on direct card hover so clicking is effortless, otherwise glide continuously
      const speed = cardHoveredRef.current ? 0.06 : 0.34;
      setScrollPos((prev) => (prev + dt * speed) % campaigns.length);
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [stageInView, viewing]);

  const maxVisible = isMobile ? 2.8 : 3.9;

  const getCircularOffset = (idx, center, total) => {
    let diff = idx - center;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const arcPanels = campaigns
    .map((campaign, idx) => ({
      campaign,
      offset: getCircularOffset(idx, scrollPos, campaigns.length),
    }))
    .filter(({ offset }) => Math.abs(offset) <= maxVisible + 0.3);

  return (
    <>
      <section
        id="campaigns"
        ref={sectionRef}
        className="relative bg-[#050814] text-white pt-16 pb-20 lg:pt-20 lg:pb-24 overflow-hidden select-none"
      >
        {/* Subtle ambient radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 55% at 50% 35%, rgba(80, 78, 216, 0.14), transparent 70%), radial-gradient(ellipse 55% 45% at 50% 60%, rgba(222, 13, 64, 0.08), transparent 70%)',
          }}
        />

        {/* ─── 3D Concave Panoramic Video Wall ─── */}
        <div className="relative w-full h-[340px] sm:h-[430px] lg:h-[490px] overflow-hidden">
          <div
            className="relative w-full h-full"
            style={{
              perspective: isMobile ? '360px' : '520px',
              perspectiveOrigin: '50% 50%',
              transformStyle: 'preserve-3d',
            }}
          >
            {arcPanels.map(({ offset, campaign }) => (
              <CurvedArcPanel
                key={campaign.id}
                campaign={campaign}
                offset={offset}
                maxVisible={maxVisible}
                onView={setViewing}
                onHoverChange={(hovered) => {
                  cardHoveredRef.current = hovered;
                }}
                stageInView={stageInView}
                compact={isMobile}
              />
            ))}
          </div>

          {/* Left / Right subtle edge fade */}
          <div
            className="absolute inset-y-0 left-0 w-10 sm:w-20 pointer-events-none z-30"
            style={{ background: 'linear-gradient(to right, #050814, transparent)' }}
          />
          <div
            className="absolute inset-y-0 right-0 w-10 sm:w-20 pointer-events-none z-30"
            style={{ background: 'linear-gradient(to left, #050814, transparent)' }}
          />
        </div>

        {/* ─── 3D Perspective Floor Grid + Centered Typography ─── */}
        <div className="relative -mt-14 sm:-mt-20 pt-16 sm:pt-20 pb-6 overflow-hidden">
          {/* 3D Perspective Floor Grid */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-[360px] pointer-events-none overflow-hidden"
            style={{
              perspective: '340px',
              perspectiveOrigin: '50% 0%',
              maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, white 20%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, white 20%, transparent 80%)',
            }}
          >
            <div
              className="w-[180%] -ml-[40%] h-[420px]"
              style={{
                transform: 'rotateX(72deg)',
                transformOrigin: '50% 0%',
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.12) 1px, transparent 1px)',
                backgroundSize: '64px 52px',
              }}
            />
          </div>

          {/* Header Content over the 3D Horizon Grid */}
          <div className="relative z-20 max-w-[900px] mx-auto px-6 text-center">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-label text-[12px] text-[#ffc201] tracking-[0.2em] mb-3 block font-bold"
            >
              CAMPAIGN REELS
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[36px] sm:text-[52px] lg:text-[64px] font-bold tracking-tight leading-[1.08] text-white mb-4"
            >
              See Real Campaigns
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-[15px] sm:text-[17px] text-gray-300 font-normal tracking-wide"
            >
              Real brands. Real creators. Real results.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Video Viewer Modal */}
      <AnimatePresence>
        {viewing && (
          <VideoViewer
            src={viewing.src}
            title={viewing.title}
            onClose={() => setViewing(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default VideoReel;
