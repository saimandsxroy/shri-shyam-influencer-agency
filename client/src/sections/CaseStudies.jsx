import { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { HiX } from 'react-icons/hi';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';

const caseStudies = [
  {
    brand: 'boAt Lifestyle',
    campaign: 'RockerZ 255 Pro Launch',
    video: '/WhatsApp Video 2026-06-10 at 10.39.16 (2).mp4',
    poster: '/WhatsApp Image 2026-06-10 at 10.39.19 (1).jpeg',
    metrics: [
      { value: '12M+', label: 'Reach' },
      { value: '8.4%', label: 'Engagement' },
      { value: '340%', label: 'Sales Lift' },
    ],
    platforms: ['YouTube', 'Instagram'],
    influencers: 48,
    days: 30,
    accent: '#D92B04',
    topLine: 'linear-gradient(90deg, transparent 6%, #D92B04 45%, #FF6A00 80%, transparent 95%)',
    glow: 'rgba(217, 43, 4, 0.24)',
  },
  {
    brand: 'Nykaa',
    campaign: 'Festive Sale 2024',
    video: '/WhatsApp Video 2026-06-10 at 10.39.17.mp4',
    poster: '/WhatsApp Image 2026-06-10 at 10.39.19 (2).jpeg',
    metrics: [
      { value: '28M+', label: 'Reach' },
      { value: '6.2%', label: 'Engagement' },
      { value: '₹4.2Cr', label: 'Revenue' },
    ],
    platforms: ['Reels', 'YouTube'],
    influencers: 120,
    days: 45,
    accent: '#ec4899',
    topLine: 'linear-gradient(90deg, transparent 6%, #ec4899 45%, #ffc201 80%, transparent 95%)',
    glow: 'rgba(236, 72, 153, 0.22)',
  },
  {
    brand: 'Mamaearth',
    campaign: 'Onion Hair Care Series',
    video: '/WhatsApp Video 2026-06-10 at 10.39.13.mp4',
    poster: '/WhatsApp Image 2026-06-10 at 10.39.20.jpeg',
    metrics: [
      { value: '45M+', label: 'Reach' },
      { value: '3m 24s', label: 'Watch Time' },
      { value: '18,000+', label: 'New Customers' },
    ],
    platforms: ['YouTube', 'Facebook'],
    influencers: 85,
    days: 60,
    accent: '#10b981',
    topLine: 'linear-gradient(90deg, transparent 6%, #10b981 45%, #38bdf8 80%, transparent 95%)',
    glow: 'rgba(16, 185, 129, 0.20)',
  },
];

/* ─── Fullscreen Video Viewer ─── */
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
      <button onClick={onClose} className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors" aria-label="Close">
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
        <video src={src} controls autoPlay playsInline className="w-full h-full max-h-[85vh] object-contain bg-black rounded-2xl" />
      </motion.div>
    </motion.div>
  );
};

/* ─── 3D Case Study Video Panel ─── */
const CaseStudyVideo = ({ src, poster, inViewport, onView, accent, tiltDirection }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (inViewport) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [inViewport]);

  return (
    <div className="perspective-1400">
      <div
        className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:[transform:rotateY(0deg)_rotateX(0deg)]"
        style={{
          transform: `rotateY(${tiltDirection * 8}deg) rotateX(2deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        <Tilt3DCard
          maxTilt={7}
          scaleOnHover={1.02}
          sheenColor="rgba(255, 106, 0, 0.14)"
          className="relative w-full rounded-[22px] overflow-hidden bg-[#240A03] border border-[#240A03]/15 cursor-pointer group"
          style={{
            aspectRatio: '16/10',
            boxShadow: `0 20px 50px rgba(36, 10, 3, 0.18), 0 0 32px ${accent}22`,
          }}
          onClick={onView}
        >
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            muted
            loop
            playsInline
            preload={inViewport ? 'metadata' : 'none'}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

          {/* Top-left floating pill */}
          <DepthLayer depth={24} className="absolute top-3.5 left-3.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 font-label text-[9px] text-white tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ffc201] animate-pulse" />
              CASE STUDY REEL
            </span>
          </DepthLayer>

          {/* Center floating play orb */}
          <DepthLayer depth={36} className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/25">
            <div className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <svg className="w-6 h-6 text-[#240A03] ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </DepthLayer>
        </Tilt3DCard>
      </div>
    </div>
  );
};

/* ─── 3D Case Study Showcase Card ─── */
const CaseStudyItem = ({ study, index, onView }) => {
  const isEven = index % 2 === 1;
  const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: false });

  const textPanel = (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -36 : 36 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-center relative z-10"
    >
      <div className="flex items-center justify-between gap-4 mb-3">
        <span
          className="inline-flex items-center gap-2 font-label text-[11px] tracking-[0.14em] font-bold px-3.5 py-1 rounded-full bg-[#FFF3E2] border border-[#240A03]/12"
          style={{
            color:
              study.accent === '#10b981'
                ? '#047857'
                : study.accent === '#ec4899'
                ? '#be185d'
                : '#D92B04',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: study.accent }} />
          {study.brand.toUpperCase()}
        </span>
        <span className="font-mono text-[12px] text-[#240A03]/35 font-bold tracking-widest">
          0{index + 1} / 0{caseStudies.length}
        </span>
      </div>

      <h3 className="text-[26px] sm:text-[34px] font-bold text-[#240A03] tracking-tight mb-6 leading-tight">
        {study.campaign}
      </h3>

      {/* 3D KPI Metric Tiles */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-6">
        {study.metrics.map((m) => (
          <div
            key={m.label}
            className="relative overflow-hidden rounded-2xl bg-white border border-[#240A03]/10 p-3.5 sm:p-4 hover:-translate-y-1 hover:border-[#FF6A00]/40 transition-all duration-300 shadow-md"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: study.topLine }}
            />
            <span className="block text-[20px] sm:text-[26px] lg:text-[28px] font-bold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-r from-[#240A03] via-[#B81D06] to-[#FF6A00]">
              {m.value}
            </span>
            <span className="font-label text-[9px] text-[#7A3E24] mt-1.5 block tracking-wider">
              {m.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-7">
        {study.platforms.map((p) => (
          <span key={p} className="font-label text-[10px] text-[#5A2C1B] bg-[#FFF5E8] border border-[#240A03]/12 rounded-full px-3.5 py-1 font-semibold">
            {p}
          </span>
        ))}
        <span className="font-label text-[10px] text-[#7A3E24] font-semibold ml-1">
          · {study.influencers} Influencers · {study.days} Days
        </span>
      </div>

      <div>
        <button
          onClick={() => onView(study)}
          className="inline-flex items-center gap-2 text-[13px] font-bold tracking-wide text-white bg-gradient-to-r from-[#FF6A00] to-[#D92B04] hover:shadow-[0_10px_28px_rgba(217,43,4,0.38)] px-6 py-3 rounded-xl transition-all duration-300 cursor-pointer group"
        >
          <span>View Full Case Study</span>
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </motion.div>
  );

  const videoPanel = (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? 36 : -36 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10"
    >
      <CaseStudyVideo
        src={study.video}
        poster={study.poster}
        inViewport={inView}
        onView={() => onView(study)}
        accent={study.accent}
        tiltDirection={isEven ? -1 : 1}
      />
    </motion.div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.65 }}
      className={`relative overflow-hidden rounded-[32px] p-6 sm:p-10 lg:p-12 bg-gradient-to-b from-white/95 to-[#FFF7EC]/95 border border-[#240A03]/10 shadow-[0_24px_60px_rgba(36,10,3,0.10)] ${
        index > 0 ? 'mt-10 lg:mt-12' : ''
      }`}
    >
      {/* Luminous Top-Edge Gradient Light Bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
        style={{ background: study.topLine }}
      />
      {/* Ambient Radial Aura */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-40 pointer-events-none opacity-75"
        style={{
          background: `radial-gradient(ellipse 60% 80% at 50% 0%, ${study.glow}, transparent 75%)`,
        }}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        {isEven ? (
          <>
            {textPanel}
            {videoPanel}
          </>
        ) : (
          <>
            {videoPanel}
            {textPanel}
          </>
        )}
      </div>
    </motion.div>
  );
};

/* ─── Case Studies Section ─── */
const CaseStudies = () => {
  const [viewing, setViewing] = useState(null);

  return (
    <>
      <section
        id="case-studies"
        style={{ background: 'linear-gradient(180deg, #FFF3E2 0%, #FFE4C2 55%, #FFF5E8 100%)' }}
        className="py-20 lg:py-28 text-[#240A03] relative overflow-hidden border-t border-[#240A03]/10"
      >
        {/* Ambient Background Glows */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#FF6A00]/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#D92B04]/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-[1200px] mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="font-label text-[12px] text-[#D92B04] tracking-[0.18em] mb-4 block font-bold"
            >
              CASE STUDIES
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1]"
            >
              <span className="block text-[#240A03]">
                Campaigns That Delivered
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06]">
                Real ROI.
              </span>
            </motion.h2>
          </div>

          {caseStudies.map((study, i) => (
            <CaseStudyItem key={study.brand} study={study} index={i} onView={setViewing} />
          ))}
        </div>
      </section>

      {/* Video Viewer Modal */}
      <AnimatePresence>
        {viewing && (
          <VideoViewer
            src={viewing.video}
            title={`${viewing.brand} — ${viewing.campaign}`}
            onClose={() => setViewing(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default CaseStudies;
