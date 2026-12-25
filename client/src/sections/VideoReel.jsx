import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaYoutube,
  FaInstagram,
  FaSpotify,
  FaLinkedinIn,
  FaPodcast,
  FaMicrophoneAlt,
} from 'react-icons/fa';
import { HiX, HiOutlinePlay, HiOutlineArrowRight } from 'react-icons/hi';
import { FiMic, FiHeadphones } from 'react-icons/fi';

const PODCAST_STYLES = `
  @keyframes podcast-orbit-cw {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes podcast-orbit-ccw {
    from { transform: rotate(0deg); }
    to { transform: rotate(-360deg); }
  }
  @keyframes podcast-float-y {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-6px); }
  }
  @keyframes podcast-wave-pulse {
    0% {
      transform: scale(0.96);
      opacity: 0.72;
    }
    70% {
      transform: scale(1.78);
      opacity: 0;
    }
    100% {
      transform: scale(1.78);
      opacity: 0;
    }
  }
  @keyframes podcast-eq-bar {
    0%, 100% { transform: scaleY(0.32); }
    50% { transform: scaleY(1); }
  }

  .podcast-orbit-inner {
    animation: podcast-orbit-cw 25s linear infinite;
  }
  .podcast-counter-inner {
    animation: podcast-orbit-ccw 25s linear infinite;
  }
  .podcast-orbit-middle {
    animation: podcast-orbit-ccw 35s linear infinite;
  }
  .podcast-counter-middle {
    animation: podcast-orbit-cw 35s linear infinite;
  }
  .podcast-orbit-outer {
    animation: podcast-orbit-cw 45s linear infinite;
  }
  .podcast-counter-outer {
    animation: podcast-orbit-ccw 45s linear infinite;
  }
  .podcast-float-node {
    animation: podcast-float-y 3s ease-in-out infinite;
  }
  .podcast-sound-wave {
    animation: podcast-wave-pulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  }
  .podcast-sound-wave-delayed {
    animation: podcast-wave-pulse 2.8s cubic-bezier(0.22, 1, 0.36, 1) 1.4s infinite;
  }
  .podcast-eq-bar {
    transform-origin: center bottom;
    animation: podcast-eq-bar 1.05s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    .podcast-orbit-inner,
    .podcast-counter-inner,
    .podcast-orbit-middle,
    .podcast-counter-middle,
    .podcast-orbit-outer,
    .podcast-counter-outer,
    .podcast-float-node,
    .podcast-sound-wave,
    .podcast-sound-wave-delayed,
    .podcast-eq-bar {
      animation: none !important;
    }
  }
`;

// Actual uploaded podcast personality portraits preserved with face-centered framing.
// Optional name, designation, and episodeUrl are rendered only when provided.
const podcastPersonalities = [
  {
    id: 'guest-1',
    img: '/podcasts/guest-1.webp',
    width: 400,
    height: 400,
    alt: 'Featured Podcast Host Portrait',
    name: '',
    designation: '',
    episodeUrl: '',
    ring: 'inner',
    angleDeg: 320,
    accent: '#D92B04',
    ringGradient: 'from-[#D92B04] via-[#FF6A00] to-[#FFB020]',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'guest-2',
    img: '/podcasts/guest-2.webp',
    width: 328,
    height: 328,
    alt: 'Featured Entrepreneur & Podcaster Portrait',
    name: '',
    designation: '',
    episodeUrl: '',
    ring: 'middle',
    angleDeg: 30,
    accent: '#FF6A00',
    ringGradient: 'from-[#FF6A00] via-[#FFB020] to-[#D92B04]',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'guest-3',
    img: '/podcasts/guest-3.webp',
    width: 303,
    height: 303,
    alt: 'Featured Business Speaker Portrait',
    name: '',
    designation: '',
    episodeUrl: '',
    ring: 'middle',
    angleDeg: 210,
    accent: '#FFB020',
    ringGradient: 'from-[#FFB020] via-[#FF6A00] to-[#B81D06]',
    imgClass: 'object-cover object-top',
  },
  {
    id: 'guest-5',
    img: '/podcasts/guest-5.webp',
    width: 297,
    height: 297,
    alt: 'Featured IPS Officer Podcast Guest Portrait',
    name: '',
    designation: '',
    episodeUrl: '',
    ring: 'outer',
    angleDeg: 115,
    accent: '#B81D06',
    ringGradient: 'from-[#B81D06] via-[#E84208] to-[#FFB020]',
    imgClass: 'object-cover object-top',
  },
];

const orbitalSocialNodes = [
  {
    id: 'social-spotify',
    label: 'Spotify Podcasts',
    Icon: FaSpotify,
    ring: 'inner',
    angleDeg: 140,
    color: '#1DB954',
    glow: 'rgba(29, 185, 84, 0.35)',
    delay: '0.6s',
  },
  {
    id: 'social-youtube',
    label: 'YouTube Podcasts',
    Icon: FaYoutube,
    ring: 'middle',
    angleDeg: 120,
    color: '#ff4d4f',
    glow: 'rgba(255, 77, 79, 0.32)',
    delay: '1.1s',
  },
  {
    id: 'social-instagram',
    label: 'Instagram Reels',
    Icon: FaInstagram,
    ring: 'middle',
    angleDeg: 300,
    color: '#ff6b9d',
    glow: 'rgba(255, 107, 157, 0.32)',
    delay: '1.6s',
  },
  {
    id: 'social-mic',
    label: 'Studio Podcast Recording',
    Icon: FaMicrophoneAlt,
    ring: 'outer',
    angleDeg: 295,
    color: '#ffc201',
    glow: 'rgba(255, 194, 1, 0.34)',
    delay: '0.9s',
    featuredDark: true,
  },
  {
    id: 'social-linkedin',
    label: 'LinkedIn Creators',
    Icon: FaLinkedinIn,
    ring: 'outer',
    angleDeg: 25,
    color: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.32)',
    delay: '0.4s',
  },
  {
    id: 'social-apple',
    label: 'Apple Podcasts',
    Icon: FaPodcast,
    ring: 'outer',
    angleDeg: 205,
    color: '#ff5f87',
    glow: 'rgba(222, 13, 64, 0.34)',
    delay: '2.1s',
  },
];

const studioPlatforms = [
  { label: 'Spotify', Icon: FaSpotify, color: '#1DB954' },
  { label: 'YouTube', Icon: FaYoutube, color: '#ff4d4f' },
  { label: 'Apple Podcasts', Icon: FaPodcast, color: '#ff5f87' },
  { label: 'Instagram', Icon: FaInstagram, color: '#ff6b9d' },
];

const ringConfig = {
  inner: {
    sizeClass: 'w-[41%] h-[41%]',
    orbitClass: 'podcast-orbit-inner',
    counterClass: 'podcast-counter-inner',
    avatarClass: 'w-[54px] h-[54px] sm:w-[70px] sm:h-[70px] lg:w-[78px] lg:h-[78px]',
    socialClass: 'w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11',
    trackTint: 'border-[#D92B04]/30 bg-gradient-to-br from-[#FF6A00]/[0.05] via-transparent to-[#FFB020]/[0.06]',
    baseZ: 30,
  },
  middle: {
    sizeClass: 'w-[71%] h-[71%]',
    orbitClass: 'podcast-orbit-middle',
    counterClass: 'podcast-counter-middle',
    avatarClass: 'w-[58px] h-[58px] sm:w-[76px] sm:h-[76px] lg:w-[84px] lg:h-[84px]',
    socialClass: 'w-9 h-9 sm:w-11 sm:h-11 lg:w-12 lg:h-12',
    trackTint: 'border-[#FF6A00]/30 bg-gradient-to-tr from-[#D92B04]/[0.04] via-transparent to-[#FFB020]/[0.05]',
    baseZ: 20,
  },
  outer: {
    sizeClass: 'w-[100%] h-[100%]',
    orbitClass: 'podcast-orbit-outer',
    counterClass: 'podcast-counter-outer',
    avatarClass: 'w-[60px] h-[60px] sm:w-[80px] sm:h-[80px] lg:w-[88px] lg:h-[88px]',
    socialClass: 'w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12',
    trackTint: 'border-[#240A03]/22 bg-gradient-to-b from-white/30 via-transparent to-[#FF6A00]/[0.04]',
    baseZ: 10,
  },
};

const getPolarStyle = (angleDeg) => {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    left: `${(50 + 50 * Math.cos(rad)).toFixed(3)}%`,
    top: `${(50 + 50 * Math.sin(rad)).toFixed(3)}%`,
  };
};

/* ─── Personality Orbit Node with Jewel Rim, Glow & Hover Tooltip ─── */
const PersonalityNode = ({
  guest,
  ringMeta,
  isPaused,
  activeId,
  onHoverStart,
  onHoverEnd,
  onSelect,
}) => {
  const isActive = activeId === guest.id;
  const isDimmed = activeId !== null && !isActive;
  const pauseStyle = { animationPlayState: isPaused ? 'paused' : 'running' };
  const displayName = guest.name || 'Featured Podcast Guest';

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto"
      style={{
        ...getPolarStyle(guest.angleDeg),
        zIndex: isActive ? 60 : 20,
      }}
    >
      {/* Counter-rotation wrapper keeps photo & tooltip upright while orbiting */}
      <div className={ringMeta.counterClass} style={pauseStyle}>
        {/* Subtle 6px vertical float every 3s */}
        <div className="podcast-float-node" style={pauseStyle}>
          <div
            className="relative flex flex-col items-center"
            onMouseEnter={() => onHoverStart(guest.id)}
            onMouseLeave={onHoverEnd}
            onFocus={() => onHoverStart(guest.id)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) onHoverEnd();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') onHoverEnd();
            }}
          >
            {/* Ambient colored halo behind each personality */}
            <div
              aria-hidden="true"
              className={`absolute -inset-2 rounded-full blur-md transition-opacity duration-300 pointer-events-none ${isActive ? 'opacity-85' : isDimmed ? 'opacity-0' : 'opacity-35'
                }`}
              style={{ background: guest.accent }}
            />

            <button
              type="button"
              onClick={() => onSelect(guest)}
              aria-label={
                guest.name
                  ? `${guest.name}${guest.designation ? `, ${guest.designation}` : ''} — Watch Podcast`
                  : `${guest.alt} — Explore Podcast`
              }
              className={`relative ${ringMeta.avatarClass} rounded-full p-[3px] bg-gradient-to-br ${guest.ringGradient
                } transition-all duration-300 ease-out focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF6A00]/40 ${isDimmed ? 'opacity-40 scale-95 saturate-50' : 'opacity-100'
                }`}
              style={{
                transform: isActive ? 'scale(1.2)' : 'scale(1)',
                boxShadow: isActive
                  ? `0 22px 46px rgba(36, 10, 3, 0.35), 0 0 0 6px ${guest.accent}28, 0 0 32px ${guest.accent}52`
                  : '0 14px 30px rgba(36, 10, 3, 0.2)',
              }}
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-white ring-2 ring-[#FFF3E2]">
                <img
                  src={guest.img}
                  alt={guest.alt}
                  width={guest.width}
                  height={guest.height}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full ${guest.imgClass}`}
                />
              </div>

              {/* Crisp Podcast Mic Corner Badge */}
              <span
                aria-hidden="true"
                className="absolute -bottom-0.5 -right-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#240A03] text-white border-2 border-[#FFF3E2] shadow-md flex items-center justify-center"
              >
                <FiMic className="text-[9px] sm:text-[10px] text-[#FFB020]" />
              </span>
            </button>

            {/* Floating Interactive Tooltip using available details only (pb-3.5 prevents hover gap) */}
            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.95 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="absolute bottom-full pb-3.5 left-1/2 -translate-x-1/2 z-[70]"
                >
                  <div className="relative w-max max-w-[230px] rounded-2xl bg-[#240A03]/95 backdrop-blur-xl border border-white/15 shadow-[0_24px_55px_rgba(36,10,3,0.42)] p-3.5 text-left text-white">
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-3.5 right-3.5 h-[2px] rounded-full"
                      style={{ background: guest.accent }}
                    />
                    {guest.name && (
                      <p className="text-[13.5px] font-bold text-white leading-snug">
                        {guest.name}
                      </p>
                    )}
                    {guest.designation && (
                      <p className="text-[11px] text-[#e7cfc4] leading-snug mt-0.5">
                        {guest.designation}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelect(guest);
                      }}
                      aria-label={`Watch Podcast${guest.name ? `: ${displayName}` : ''}`}
                      className={`w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] hover:brightness-110 text-white text-[11px] font-semibold tracking-wide shadow-md transition-all duration-200 ${guest.name || guest.designation ? 'mt-2.5' : ''
                        }`}
                    >
                      <HiOutlinePlay size={14} />
                      <span>Watch Podcast</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Social Icon Orbit Node ─── */
const SocialOrbitNode = ({ node, ringMeta, isPaused, isDimmed }) => {
  const pauseStyle = { animationPlayState: isPaused ? 'paused' : 'running' };

  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      style={{ ...getPolarStyle(node.angleDeg), zIndex: 15 }}
    >
      <div className={ringMeta.counterClass} style={pauseStyle}>
        <div
          className="podcast-float-node"
          style={{ ...pauseStyle, animationDelay: node.delay }}
        >
          <div
            title={node.label}
            aria-hidden="true"
            className={`${ringMeta.socialClass} rounded-full border flex items-center justify-center transition-all duration-300 ${node.featuredDark
              ? 'bg-[#240A03] border-[#FFB020]/55'
              : 'bg-white border-[#240A03]/10'
              } ${isDimmed ? 'opacity-40 scale-95' : 'opacity-100'}`}
            style={{
              boxShadow: `0 10px 24px ${node.glow}, 0 4px 12px rgba(36, 10, 3, 0.12)`,
            }}
          >
            <node.Icon
              className="text-[16px] sm:text-[18px]"
              style={{ color: node.featuredDark ? '#FFB020' : node.color }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Podcast Explorer / Episode Preview Modal ─── */
const PodcastModal = ({ modalState, guests, onClose, onSelectGuest }) => {
  useEffect(() => {
    if (!modalState) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [modalState, onClose]);

  return (
    <AnimatePresence>
      {modalState && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[150] bg-[#160703]/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[540px] rounded-3xl bg-[#220B04] text-white border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.65)] p-6 sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close podcast modal"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-[#D92B04] hover:border-transparent transition-colors"
            >
              <HiX size={18} />
            </button>

            {modalState.mode === 'explore' ? (
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[10.5px] font-semibold tracking-wider uppercase text-[#FFB020] mb-3">
                  <FiHeadphones size={13} />
                  <span>The Hidden Fox Podcast Universe</span>
                </div>
                <h3
                  className="text-[26px] sm:text-[30px] font-semibold tracking-tight leading-tight text-white"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Real Voices. Real Influence.
                </h3>
                <p className="text-[14px] text-[#e7cfc4] mt-2 leading-relaxed">
                  Unfiltered conversations connecting founders, creators, and public leaders across India. Select a portrait below or connect with our studio team to collaborate on upcoming episodes.
                </p>

                <div className="grid grid-cols-4 gap-3 my-6 max-w-[380px]">
                  {guests.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => onSelectGuest(g)}
                      aria-label={g.name || g.alt}
                      className="group relative aspect-square rounded-2xl overflow-hidden bg-[#140602] border-2 border-white/15 shadow-md hover:border-[#FFB020] hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFB020]"
                    >
                      <img
                        src={g.img}
                        alt={g.alt}
                        width={g.width}
                        height={g.height}
                        className={`w-full h-full ${g.imgClass}`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white text-[12px] font-semibold tracking-wide shadow-lg hover:brightness-110 transition-all"
                  >
                    <span>Book a Podcast Collaboration</span>
                    <HiOutlineArrowRight size={15} />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-[12px] font-semibold text-[#e7cfc4] hover:bg-white/10 transition-colors"
                  >
                    Back to Universe
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center gap-5">
                <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden bg-[#140602] border-2 border-white/15 shadow-lg flex-shrink-0">
                  <img
                    src={modalState.guest.img}
                    alt={modalState.guest.alt}
                    width={modalState.guest.width}
                    height={modalState.guest.height}
                    className={`w-full h-full ${modalState.guest.imgClass}`}
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/5 border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-[#FFB020] mb-2">
                    <FiMic size={11} />
                    <span>The Hidden Fox Podcast</span>
                  </span>
                  {modalState.guest.name && (
                    <h3 className="text-[20px] font-bold text-white">
                      {modalState.guest.name}
                    </h3>
                  )}
                  {modalState.guest.designation && (
                    <p className="text-[13px] text-[#e7cfc4] mt-0.5">
                      {modalState.guest.designation}
                    </p>
                  )}
                  <p className="text-[13.5px] text-[#e7cfc4] mt-2 leading-relaxed">
                    Full podcast episode streaming link is being published soon. Want to sponsor or appear on upcoming Hidden Fox Podcast conversations?
                  </p>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white text-[12px] font-semibold shadow-md hover:brightness-110 transition-all"
                  >
                    <span>Connect With Podcast Team</span>
                    <HiOutlineArrowRight size={14} />
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ─── VideoReel Section (Animated Podcast Universe) ─── */
const VideoReel = () => {
  const [activeGuestId, setActiveGuestId] = useState(null);
  const [modalState, setModalState] = useState(null);

  const isPaused = activeGuestId !== null || modalState !== null;

  const handleOpenEpisode = useCallback((guest) => {
    if (guest.episodeUrl) {
      window.open(guest.episodeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setModalState({ mode: 'guest', guest });
  }, []);

  const activeGuest = podcastPersonalities.find((g) => g.id === activeGuestId);
  const ringNames = ['inner', 'middle', 'outer'];

  return (
    <>
      <style>{PODCAST_STYLES}</style>

      <section
        id="campaigns"
        className="relative text-[#240A03] py-20 sm:py-24 lg:py-28 border-t border-[#240A03]/[0.08] overflow-x-clip overflow-y-visible select-none"
        style={{
          background: 'linear-gradient(180deg, #FFF3E2 0%, #FFE4C2 60%, #FAD6AA 100%)',
        }}
      >
        <span id="podcasts" className="sr-only" aria-hidden="true" />

        {/* Architectural Studio Grid & Multi-Tone Fox Flame Radial Glows */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-[0.35]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(36, 10, 3, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(36, 10, 3, 0.05) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
            maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 35%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 35%, transparent 95%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 46% 58% at 72% 50%, ${activeGuest ? `${activeGuest.accent}24` : 'rgba(255, 106, 0, 0.16)'
              }, transparent 68%), radial-gradient(ellipse 42% 48% at 88% 26%, rgba(217, 43, 4, 0.14), transparent 65%), radial-gradient(ellipse 44% 50% at 14% 72%, rgba(255, 176, 32, 0.16), transparent 65%)`,
          }}
        />

        <div className="max-w-[1300px] mx-auto px-5 sm:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
            {/* ─── LEFT COLUMN: Editorial Podcast Copy, Preview Strip & CTA ─── */}
            <motion.div
              initial={{ opacity: 0.95, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 text-center lg:text-left"
            >
              {/* On-Air Studio Pill with Live Mini Waveform */}
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 border border-[#240A03]/10 shadow-[0_6px_20px_rgba(36,10,3,0.06)] mb-6">
                <span className="w-2 h-2 rounded-full bg-[#D92B04] animate-pulse" />
                <span className="font-label text-[10.5px] font-bold tracking-[0.16em] text-[#240A03]">
                  THE HIDDEN FOX PODCAST UNIVERSE
                </span>
                <span aria-hidden="true" className="flex items-end gap-[2px] h-3 pl-1">
                  {[0, 0.2, 0.4].map((d, idx) => (
                    <span
                      key={idx}
                      className="podcast-eq-bar w-[2px] h-full rounded-full bg-[#FF6A00]"
                      style={{ animationDelay: `${d}s` }}
                    />
                  ))}
                </span>
              </div>

              <h2 className="text-[42px] sm:text-[54px] lg:text-[62px] font-bold tracking-tight leading-[1.03] text-[#240A03] mb-5">
                Real Voices.
                <span
                  className="block italic font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] mt-1 pb-1"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  Real Influence.
                </span>
              </h2>

              <p className="text-[15.5px] sm:text-[17px] text-[#5A2C1B] leading-[1.7] max-w-[465px] mx-auto lg:mx-0 mb-8">
                High-impact conversations bringing together India&apos;s sharpest founders, creators, thinkers, and public leaders in one interactive orbital studio.
              </p>

              {/* CTA + Interactive Face Stack */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-9">
                <button
                  type="button"
                  onClick={() => setModalState({ mode: 'explore' })}
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] text-white text-[13px] font-semibold tracking-wide shadow-[0_16px_36px_rgba(217,43,4,0.3)] hover:shadow-[0_18px_42px_rgba(217,43,4,0.45)] hover:brightness-105 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]"
                >
                  <FiHeadphones size={16} className="text-[#FFB020] group-hover:text-white transition-colors" />
                  <span>Explore Podcasts</span>
                  <HiOutlineArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  />
                </button>

                {/* Stacked Guest Avatars Interactive Hint */}
                <button
                  type="button"
                  onClick={() => setModalState({ mode: 'explore' })}
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/85 hover:bg-white border border-[#240A03]/10 shadow-sm transition-colors"
                >
                  <div className="flex -space-x-2">
                    {podcastPersonalities.map((g) => (
                      <img
                        key={g.id}
                        src={g.img}
                        alt=""
                        width="28"
                        height="28"
                        aria-hidden="true"
                        loading="lazy"
                        decoding="async"
                        className={`w-7 h-7 rounded-full border-2 border-white shadow-sm ${g.imgClass}`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#240A03]">
                    Hover orbit →
                  </span>
                </button>
              </div>

              {/* Studio Distribution Strip */}
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 p-2 rounded-2xl bg-white/80 backdrop-blur-md border border-[#240A03]/10 shadow-[0_12px_30px_rgba(36,10,3,0.06)]">
                {studioPlatforms.map(({ label, Icon, color }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FFF3E2]/90 border border-[#240A03]/[0.05] text-[11px] font-semibold text-[#240A03]"
                  >
                    <Icon size={13} style={{ color }} />
                    <span>{label}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* ─── RIGHT COLUMN: Three Concentric Dotted Orbital Rings ─── */}
            <motion.div
              initial={{ opacity: 0.95, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex justify-center items-center py-6 sm:py-8 overflow-visible"
            >
              <div
                className="relative w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] lg:w-[580px] lg:h-[580px] flex-shrink-0 overflow-visible"
                onClick={(e) => {
                  if (e.target === e.currentTarget) setActiveGuestId(null);
                }}
              >
                {/* Soft Warm Studio Disc Glow Behind the Universe */}
                <div
                  aria-hidden="true"
                  className="absolute inset-6 rounded-full pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.72) 0%, rgba(255, 176, 32, 0.14) 54%, transparent 74%)',
                  }}
                />

                {/* Three Concentric Dotted Orbital Rings */}
                {ringNames.map((ringName) => {
                  const ringMeta = ringConfig[ringName];
                  const guestsOnRing = podcastPersonalities.filter((g) => g.ring === ringName);
                  const socialsOnRing = orbitalSocialNodes.filter((s) => s.ring === ringName);
                  const ringHasActiveGuest = guestsOnRing.some((g) => g.id === activeGuestId);

                  return (
                    <div
                      key={ringName}
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${ringMeta.sizeClass} pointer-events-none`}
                      style={{ zIndex: ringHasActiveGuest ? 50 : ringMeta.baseZ }}
                    >
                      <div
                        className={`relative w-full h-full rounded-full border-2 border-dotted ${ringMeta.trackTint} ${ringMeta.orbitClass}`}
                        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                      >
                        {guestsOnRing.map((guest) => (
                          <PersonalityNode
                            key={guest.id}
                            guest={guest}
                            ringMeta={ringMeta}
                            isPaused={isPaused}
                            activeId={activeGuestId}
                            onHoverStart={setActiveGuestId}
                            onHoverEnd={() => setActiveGuestId(null)}
                            onSelect={handleOpenEpisode}
                          />
                        ))}

                        {socialsOnRing.map((social) => (
                          <SocialOrbitNode
                            key={social.id}
                            node={social}
                            ringMeta={ringMeta}
                            isPaused={isPaused}
                            isDimmed={activeGuestId !== null}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}

                {/* ─── CENTER PODCAST HUB WITH HIGH-CONTRAST EMBLEM, PULSING GLOW & SOUND WAVES ─── */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 pointer-events-none flex items-center justify-center">
                  {/* Animated Concentric Sound Waves */}
                  <span
                    aria-hidden="true"
                    className="podcast-sound-wave absolute w-[96px] h-[96px] sm:w-[116px] sm:h-[116px] lg:w-[128px] lg:h-[128px] rounded-full border-2 border-[#D92B04]/45"
                  />
                  <span
                    aria-hidden="true"
                    className="podcast-sound-wave-delayed absolute w-[96px] h-[96px] sm:w-[116px] sm:h-[116px] lg:w-[128px] lg:h-[128px] rounded-full border-2 border-[#FF6A00]/45"
                  />

                  {/* Soft Pulsing Glow Halo */}
                  <span
                    aria-hidden="true"
                    className="absolute w-[124px] h-[124px] sm:w-[154px] sm:h-[154px] rounded-full bg-gradient-to-tr from-[#D92B04]/30 via-[#FFB020]/28 to-[#FF6A00]/30 blur-xl animate-pulse"
                  />

                  {/* Sculpted Fox Espresso Outer Rim + White Logo Badge */}
                  <button
                    type="button"
                    onClick={() => setModalState({ mode: 'explore' })}
                    aria-label="Open The Hidden Fox Podcast Explorer"
                    className="pointer-events-auto group relative w-[86px] h-[86px] sm:w-[106px] sm:h-[106px] lg:w-[118px] lg:h-[118px] rounded-full p-[3px] bg-gradient-to-br from-[#FFB020] via-[#FF6A00] to-[#B81D06] shadow-[0_20px_50px_rgba(36,10,3,0.34)] hover:scale-105 transition-transform duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#FF6A00]/40"
                  >
                    <div className="w-full h-full rounded-full bg-[#240A03] flex flex-col items-center justify-center p-2">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-white p-1.5 shadow-inner flex items-center justify-center">
                        <picture className="w-full h-full flex items-center justify-center">
                          <source srcSet="/fox-logo.webp" type="image/webp" />
                          <img
                            src="/fox-logo.png"
                            alt="The Hidden Fox Podcast Logo"
                            width="56"
                            height="56"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain"
                          />
                        </picture>
                      </div>
                      {/* Illuminated Gold/Crimson Equalizer Bars */}
                      <div
                        aria-hidden="true"
                        className="flex items-end gap-[2.5px] h-3 mt-1.5"
                      >
                        {[0, 0.25, 0.5, 0.15, 0.4].map((delay, idx) => (
                          <span
                            key={idx}
                            className="podcast-eq-bar w-[2.5px] h-full rounded-full bg-gradient-to-t from-[#D92B04] to-[#FFB020]"
                            style={{ animationDelay: `${delay}s` }}
                          />
                        ))}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <PodcastModal
        modalState={modalState}
        guests={podcastPersonalities}
        onClose={() => setModalState(null)}
        onSelectGuest={handleOpenEpisode}
      />
    </>
  );
};

export default VideoReel;
