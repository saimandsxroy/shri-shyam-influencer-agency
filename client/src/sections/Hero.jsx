import { useState, useEffect, startTransition } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX } from 'react-icons/hi';
import SmartVideo from '../components/SmartVideo';

const clientBrands = [
  'ONEPLUS', 'GROWW', 'MEESHO', 'AMAZON', 'PAYTM',
  'BOAT', 'NYKAA', 'ZOMATO', 'MAMAEARTH', 'MYNTRA', 'FLIPKART',
];

const stats = [
  { number: '1,000+', label: 'Verified Creators' },
  { number: '200+', label: 'Brands Scaled' },
  { number: '₹1.5Cr+', label: 'Campaign Budget Executed' },
];

// All existing campaign reels arranged as [brand, src] tuples for both opposite-scrolling tilted rows
const campaignRows = [
  [
    ['Kurkure', '/WhatsApp Video 2026-06-10 at 10.39.13 (1).mp4'],
    ['Featured Campaign 1', '/front-campaign.mp4'],
    ['Featured Campaign 2', '/front-campaign-2.mp4'],
    ['Featured Campaign 3', '/front-campaign-3.mp4'],
    ['Featured Campaign 4', '/front-campaign-4.mp4'],
    ['Santoor', '/WhatsApp Video 2026-06-10 at 10.39.16 (2).mp4'],
    ['Paytm', '/WhatsApp Video 2026-06-10 at 10.39.14 (1).mp4'],
    ['India Gate', '/WhatsApp Video 2026-06-10 at 10.39.14 (2).mp4'],
    ['Joy', '/WhatsApp Video 2026-06-10 at 10.39.17.mp4'],
    ['Flipkart', '/WhatsApp Video 2026-06-10 at 22.39.47.mp4'],
    ['Myntra', '/WhatsApp Video 2026-06-10 at 22.39.47 (1).mp4'],
  ],
  [
    ['Tira', '/WhatsApp Video 2026-06-10 at 10.39.13.mp4'],
    ['Featured Campaign 3', '/front-campaign-3.mp4'],
    ['Featured Campaign 4', '/front-campaign-4.mp4'],
    ['Featured Campaign 2', '/front-campaign-2.mp4'],
    ['Featured Campaign 1', '/front-campaign.mp4'],
    ['Maggi', '/WhatsApp Video 2026-06-10 at 10.39.14.mp4'],
    ['Google Gemini', '/WhatsApp Video 2026-06-10 at 10.39.16.mp4'],
    ['Flipkart Minutes', '/WhatsApp Video 2026-06-10 at 10.39.16 (1).mp4'],
    ['boAt', '/WhatsApp Video 2026-06-10 at 22.39.24.mp4'],
    ['Groww', '/WhatsApp Video 2026-06-10 at 22.39.48.mp4'],
  ],
];

const HeroVideoCard = ({ brand, src, priority = false, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect({ brand, src })}
    aria-label={`Watch ${brand} campaign reel with sound`}
    className="group relative flex-shrink-0 w-[108px] sm:w-[132px] lg:w-[148px] aspect-[9/13] rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#240A03] border border-[#240A03]/15 shadow-[0_16px_34px_rgba(36,10,3,0.22)] brightness-[0.94] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:brightness-105 hover:scale-[1.07] hover:-translate-y-2 hover:z-30 hover:border-[#FF6A00]/75 hover:shadow-[0_24px_50px_rgba(217,43,4,0.32)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
  >
    <SmartVideo
      src={src}
      variant="hero"
      priority={priority}
      title={`${brand} Influencer Campaign`}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />

    {/* Subtle warm veil at rest; clears cleanly to light up on hover */}
    <div
      aria-hidden="true"
      className="absolute inset-0 bg-[#FFF3E2]/10 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"
    />

    {/* Brand tag + Sound prompt on hover */}
    <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-1.5 opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
      <span className="px-2.5 py-1 rounded-full bg-[#240A03]/90 backdrop-blur-md border border-white/15 text-[10px] font-semibold text-white shadow-sm truncate">
        {brand}
      </span>
      <span className="w-7 h-7 rounded-full bg-white text-[#240A03] flex items-center justify-center flex-shrink-0 shadow-md">
        <svg className="w-3 h-3 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </div>
  </button>
);

const HeroVideoRow = ({ videos, reverse = false, onSelect }) => {
  const [loopReady, setLoopReady] = useState(false);

  useEffect(() => {
    startTransition(() => setLoopReady(true));
  }, []);

  const minTrackCount = Math.max(videos.length, 12);
  const trackSet = [...videos, ...videos.slice(0, minTrackCount - videos.length)];
  const items = loopReady ? [...trackSet, ...trackSet] : trackSet;
  return (
    <div className="w-full overflow-visible">
      <div
        className={`flex w-max gap-3.5 sm:gap-4 lg:gap-5 hover:[animation-play-state:paused] ${
          loopReady ? (reverse ? 'animate-marquee-reverse' : 'animate-marquee') : ''
        }`}
      >
        {items.map(([brand, src], idx) => (
          <HeroVideoCard
            key={`${brand}-${reverse ? 'rev' : 'fwd'}-${idx}`}
            brand={brand}
            src={src}
            priority={idx < 3}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

const HeroVideoModal = ({ video, onClose }) => {
  useEffect(() => {
    if (!video) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-[#160703]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] rounded-3xl overflow-hidden bg-black border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="absolute top-3.5 inset-x-3.5 z-20 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1 rounded-full bg-[#240A03]/90 border border-white/15 text-white text-[11px] font-semibold shadow-md">
                {video.brand} · Campaign Reel
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="pointer-events-auto w-9 h-9 rounded-full bg-black/65 hover:bg-black/85 border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <HiX size={18} />
              </button>
            </div>
            <video
              src={video.src}
              controls
              autoPlay
              loop
              playsInline
              className="w-full max-h-[82vh] object-contain bg-black"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Hero = () => {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section
      id="home"
      className="relative min-h-screen text-[#240A03] overflow-x-clip flex flex-col justify-between"
      style={{
        background: 'linear-gradient(135deg, #FFF5E8 0%, #FFE4C2 50%, #F9CD9B 100%)',
      }}
    >
      {/* Warm Fox Ember & Molten Scarlet Diagonal Sweep */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 92% 72%, rgba(217, 43, 4, 0.22), transparent 70%), radial-gradient(ellipse 52% 46% at 84% 26%, rgba(255, 106, 0, 0.20), transparent 68%), radial-gradient(ellipse 50% 45% at 15% 15%, rgba(255, 176, 32, 0.22), transparent 70%)',
        }}
      />

      {/* ─── TOP EDITORIAL HEADER BAND ─── */}
      <div className="max-w-[1320px] w-full mx-auto px-5 sm:px-8 pt-[104px] sm:pt-28 pb-4 sm:pb-6 relative z-30">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
          {/* Giant Italic Serif Headline */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <h1
              className="italic font-normal tracking-[-0.03em] leading-[0.92] text-[#240A03] text-[52px] sm:text-[66px] lg:text-[82px]"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              on loop
              <span className="sr-only">
                {' '}— Influencer Marketing Agency in India &amp; Patna by The Hidden Fox Co.
              </span>
            </h1>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#240A03]/10 text-[11px] sm:text-[12px] font-semibold text-[#5A2C1B] backdrop-blur-md shadow-sm transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#D92B04] animate-pulse" />
              <span>thehiddenfoxco.com</span>
            </a>
          </motion.div>

          {/* Right Editorial Caption + Compact Action Links */}
          <motion.div
            initial={{ opacity: 1, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[405px]"
          >
            <p className="text-[13px] sm:text-[14.5px] text-[#5A2C1B] leading-[1.55] mb-3 font-medium">
              Influencer marketing agency in Patna, Bihar serving India — micro to celebrity hiring, Instagram, YouTube, LinkedIn, meme &amp; OTT brand collaborations. Tap any reel to play.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white text-[11px] font-semibold tracking-wider uppercase shadow-[0_6px_18px_rgba(217,43,4,0.3)] hover:shadow-[0_8px_24px_rgba(217,43,4,0.45)] transition-all duration-300"
              >
                <span>Start a Campaign</span>
                <span>→</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center px-4 py-1.5 rounded-full bg-white/80 hover:bg-white border border-[#240A03]/12 text-[#240A03] text-[11px] font-semibold tracking-wider uppercase transition-colors duration-300"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ─── CENTER STAGE: DUAL TILTED MARQUEE ROWS + FOREGROUND FOUNDER PORTRAIT ─── */}
      <div className="relative flex-1 w-full flex flex-col justify-center overflow-hidden pt-4 pb-2 min-h-[540px] sm:min-h-[620px] lg:min-h-[665px]">
        {/* Soft Left & Right Warm Peach Edge Fade */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, #FFF3E2 0%, rgba(255,243,226,0.78) 5%, transparent 14%, transparent 86%, rgba(250,210,162,0.82) 95%, #F9CD9B 100%)',
          }}
        />

        {/* Two Opposite-Scrolling Slightly Tilted Horizontal Video Rows with Distinct Gap */}
        <div className="relative z-0 w-[114vw] -ml-[7vw] -rotate-[2.4deg] flex flex-col gap-20 sm:gap-28 lg:gap-36 py-2">
          <HeroVideoRow videos={campaignRows[0]} onSelect={setActiveVideo} />
          <HeroVideoRow videos={campaignRows[1]} reverse onSelect={setActiveVideo} />
        </div>

        {/* Center Foreground Founder Portrait (centered via flex so Framer Motion transform never shifts it) */}
        <div className="absolute inset-x-0 bottom-0 z-20 pointer-events-none flex justify-center items-end">
          <motion.div
            initial={{ opacity: 1, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex justify-center items-end w-[430px] sm:w-[570px] lg:w-[680px]"
          >
            {/* Subtle radial amber rim backlight behind hair & black coat */}
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-6 bottom-8 rounded-full blur-3xl opacity-80 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at 50% 42%, rgba(255, 106, 0, 0.28), transparent 68%)',
              }}
            />
            <picture className="relative z-10 w-full flex justify-center items-end">
              <source media="(max-width: 639px)" srcSet="/founder-cutout-v2-sm.webp" type="image/webp" />
              <source srcSet="/founder-cutout-v2.webp" type="image/webp" />
              <img
                src="/founder-cutout-v2.png"
                alt="Vivek Mehta, Founder of The Hidden Fox Co. Influencer Marketing Agency"
                width="1095"
                height="761"
                fetchpriority="high"
                loading="eager"
                decoding="sync"
                className="w-full h-auto max-h-[355px] sm:max-h-[445px] lg:max-h-[485px] object-contain object-bottom select-none"
                style={{
                  filter: 'drop-shadow(0 20px 42px rgba(36, 10, 3, 0.3))',
                }}
              />
            </picture>
          </motion.div>
        </div>

        {/* Soft Bottom Fade Behind Portrait, Softening Background Reels Into #FFF3E2 */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 sm:h-32 z-[15] pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, #FFF3E2 10%, rgba(255, 243, 226, 0.88) 46%, rgba(255, 243, 226, 0.35) 78%, transparent 100%)',
          }}
        />
      </div>

      {/* ─── SUBTLE EDITORIAL AGENCY PROOF & PARTNER STRIP ─── */}
      <div className="relative z-30 border-t border-[#240A03]/10 bg-[#FFF3E2]/92 backdrop-blur-sm">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2">
            {stats.map((stat, i) => (
              <div key={stat.label} className="flex items-center gap-2">
                <span className="text-[15px] sm:text-[16px] font-bold text-[#240A03] tracking-tight">
                  {stat.number}
                </span>
                <span className="font-label text-[9.5px] text-[#8B4D32] tracking-[0.12em] font-semibold">
                  {stat.label}
                </span>
                {i < stats.length - 1 && (
                  <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#240A03]/20 ml-4" />
                )}
              </div>
            ))}
          </div>

          <div className="w-full lg:max-w-[520px] overflow-hidden relative">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...clientBrands, ...clientBrands].map((brand, i) => (
                <span
                  key={`${brand}-${i}`}
                  className="font-label text-[10px] text-[#8B4D32] hover:text-[#D92B04] tracking-[0.22em] font-semibold mx-5 transition-colors"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Sound Lightbox Modal */}
      <HeroVideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  );
};

export default Hero;
