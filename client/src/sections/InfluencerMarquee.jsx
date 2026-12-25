import { useState, useMemo, useRef, useEffect, startTransition } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiSearch, FiCheck, FiPlus, FiBriefcase, FiArrowRight, FiX } from 'react-icons/fi';
import { FaInstagram, FaYoutube, FaLinkedinIn, FaTwitter } from 'react-icons/fa';

const categories = [
  { id: 'all', name: 'All Niche Categories', emoji: '🌟' },
  { id: 'beauty', name: 'Beauty & Fashion', emoji: '💄' },
  { id: 'tech', name: 'Tech & Gadgets', emoji: '📱' },
  { id: 'finance', name: 'Finance & Fintech', emoji: '💰' },
  { id: 'gaming', name: 'Gaming & Esport', emoji: '🎮' },
  { id: 'food', name: 'Food & Travel', emoji: '🍕' },
];

const tiers = [
  { id: 'all', name: 'All Tiers' },
  { id: 'micro', name: 'Micro (10K-100K)' },
  { id: 'mid', name: 'Mid-Tier (100K-500K)' },
  { id: 'mega', name: 'Mega (500K+)' },
];

const creatorsDb = [
  { name: 'Jyoti Upadhyay', niche: 'beauty', platform: 'Instagram', followers: '50K', engagement: '7.6%', tier: 'micro', reach: '38K', image: '/creators/jyoti_cropped.webp', width: 278, height: 346, handle: '@jyoti_upadhyay' },
  { name: 'Ashutosh Dubey', niche: 'beauty', platform: 'Instagram', followers: '834K', engagement: '6.7%', tier: 'mega', reach: '480K', image: '/creators/ashutosh.webp', width: 542, height: 640, handle: '@ashutosh_dubey' },
  { name: 'Pratham', niche: 'beauty', platform: 'Instagram', followers: '437K', engagement: '8.1%', tier: 'mid', reach: '280K', image: '/creators/pratham.webp', width: 596, height: 596, handle: '@pratham_official' },
  { name: 'Shivi Chaudhary', niche: 'beauty', platform: 'Instagram', followers: '20K', engagement: '9.2%', tier: 'micro', reach: '14K', image: '/creators/shivi.webp', width: 387, height: 331, handle: '@shivi_chaudhary' },
  { name: 'Surbhi Singh', niche: 'beauty', platform: 'Instagram', followers: '6K', engagement: '10.5%', tier: 'micro', reach: '4.2K', image: '/creators/surbhi.webp', width: 640, height: 626, handle: '@surbhi_singh' },
  { name: 'Naina Juneja', niche: 'beauty', platform: 'Instagram', followers: '7K', engagement: '9.8%', tier: 'micro', reach: '4.5K', image: '/creators/naina.webp', width: 426, height: 409, handle: '@naina_juneja' },
  { name: 'Dr. Priyadarsini Sinha', niche: 'beauty', platform: 'Instagram', followers: '26K', engagement: '8.4%', tier: 'micro', reach: '18K', image: '/creators/priya.webp', width: 625, height: 625, handle: '@dr_priyadarsini' },
  { name: 'Bhoomi Sharma', niche: 'beauty', platform: 'Instagram', followers: '3M', engagement: '7.5%', tier: 'mega', reach: '1.8M', image: '/creators/bhoomi.webp', width: 640, height: 640, handle: '@bhoomi_sharma' },
  { name: 'Alishaa rajput', niche: 'beauty', platform: 'Instagram', followers: '5M', engagement: '8.2%', tier: 'mega', reach: '3.1M', image: '/creators/alishaa.webp', width: 367, height: 367, handle: '@alishaa_rajput' },
  { name: 'Mihir', niche: 'beauty', platform: 'Instagram', followers: '1M', engagement: '7.9%', tier: 'mega', reach: '680K', image: '/creators/mihir.webp', width: 420, height: 550, handle: '@mihir' },

  { name: 'Techoob', niche: 'tech', platform: 'YouTube', followers: '2M', engagement: '5.8%', tier: 'mega', reach: '1.2M', image: '/creators/techoob.webp', width: 466, height: 473, handle: 'Techoob' },
  { name: 'Dilip Sahani', niche: 'tech', platform: 'Instagram', followers: '326K', engagement: '7.3%', tier: 'mid', reach: '210K', image: '/creators/dilip.webp', width: 479, height: 476, handle: '@dilip_sahani' },
  { name: 'Manjeet Yadav', niche: 'tech', platform: 'Instagram', followers: '562K', engagement: '8.4%', tier: 'mega', reach: '340K', image: '/creators/manjeet.webp', width: 640, height: 621, handle: '@manjeet_yadav' },
  { name: 'Uraj kumar', niche: 'tech', platform: 'YouTube', followers: '27K', engagement: '8.1%', tier: 'micro', reach: '18K', image: '/creators/uraj.webp', width: 472, height: 457, handle: 'Uraj Tech' },
  { name: 'Shubham kumar', niche: 'tech', platform: 'YouTube', followers: '23K', engagement: '9.2%', tier: 'micro', reach: '15K', image: '/creators/shubham.webp', width: 471, height: 474, handle: 'Shubham Tech' },
  { name: 'Saaquib Neyazi', niche: 'tech', platform: 'Instagram', followers: '333K', engagement: '7.8%', tier: 'mid', reach: '210K', image: '/creators/saaquib.webp', width: 640, height: 640, handle: '@saaquib_neyazi' },
];

const rowNiches = [
  { emoji: '🍕', name: 'Food', count: '85+ creators' },
  { emoji: '💄', name: 'Beauty', count: '120+ creators' },
  { emoji: '💪', name: 'Fitness', count: '60+ creators' },
  { emoji: '✈️', name: 'Travel', count: '45+ creators' },
  { emoji: '🎮', name: 'Gaming', count: '35+ creators' },
  { emoji: '👗', name: 'Fashion', count: '90+ creators' },
  { emoji: '💰', name: 'Finance', count: '30+ creators' },
  { emoji: '🎬', name: 'Entertainment', count: '75+ creators' },
  { emoji: '🧘', name: 'Wellness', count: '50+ creators' },
];

const PlatformIcon = ({ platform }) => {
  switch (platform?.toLowerCase()) {
    case 'instagram':
      return <FaInstagram className="text-[#e1306c]" />;
    case 'youtube':
      return <FaYoutube className="text-[#ff0000]" />;
    case 'linkedin':
      return <FaLinkedinIn className="text-[#0077b5]" />;
    case 'twitter':
      return <FaTwitter className="text-[#1da1f2]" />;
    default:
      return null;
  }
};

const getInitials = (name) => {
  return name.split(' ').map((w) => w[0]).join('');
};

/* ─── 3D Skewed Creator Card with Larger Hover & 3D Dwell Pop-Out ─── */
const SkewedCreatorCard = ({ creator, isDrafted, onToggleDraft }) => {
  const cardRef = useRef(null);
  const dwellTimerRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isDwell3D, setIsDwell3D] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const tiltX = useTransform(smoothY, [0, 1], [12, -12]);
  const tiltY = useTransform(smoothX, [0, 1], [-14, 14]);
  const sheenBg = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.22), transparent 58%)`
  );

  useEffect(() => {
    return () => {
      if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    // After holding cursor (~0.65s), pop into a larger interactive 3D showcase card
    dwellTimerRef.current = setTimeout(() => {
      setIsDwell3D(true);
    }, 650);
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set(Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1));
    mouseY.set(Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1));
  };

  const handleMouseLeave = () => {
    if (dwellTimerRef.current) clearTimeout(dwellTimerRef.current);
    setIsHovered(false);
    setIsDwell3D(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex-shrink-0 px-4 sm:px-5 py-14 relative"
      style={{
        perspective: '1100px',
        zIndex: isDwell3D ? 60 : isHovered ? 40 : 10,
      }}
    >
      <motion.div
        animate={{
          rotateY: isHovered ? 0 : -16,
          skewY: isHovered ? 0 : 7,
          y: isDwell3D ? -16 : isHovered ? -10 : 0,
          scale: isDwell3D ? 1.28 : isHovered ? 1.15 : 1,
        }}
        transition={{ type: 'spring', stiffness: 210, damping: 22 }}
        style={{
          transformStyle: 'preserve-3d',
          rotateX: isDwell3D ? tiltX : 0,
        }}
        className="relative"
      >
        <motion.div
          style={{
            transformStyle: 'preserve-3d',
            rotateY: isDwell3D ? tiltY : 0,
          }}
          className={`relative w-[225px] sm:w-[250px] h-[320px] sm:h-[355px] rounded-[22px] overflow-hidden bg-[#240A03] border transition-shadow duration-500 ${
            isDwell3D
              ? 'border-[#FFB020]/85 shadow-[0_32px_70px_rgba(36,10,3,0.32),0_0_38px_rgba(255,106,0,0.40)]'
              : isHovered
              ? 'border-[#FF6A00]/70 shadow-[0_24px_52px_rgba(217,43,4,0.26)]'
              : isDrafted
              ? 'border-[#FF6A00] ring-2 ring-[#FF6A00]/60 shadow-[0_18px_42px_rgba(255,106,0,0.28)]'
              : 'border-[#240A03]/15 shadow-[0_18px_40px_rgba(36,10,3,0.18)]'
          }`}
        >
          {/* Full-bleed Creator Portrait */}
          {creator.image ? (
            <img
              src={creator.image}
              alt={`${creator.name} — ${creator.niche} ${creator.platform} creator (${creator.followers} followers)`}
              width={creator.width}
              height={creator.height}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 ${
                isDwell3D ? 'scale-110' : isHovered ? 'scale-105' : 'scale-100'
              }`}
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#FFE4C2] to-[#FAD8AD]">
              <span className="text-[36px] font-bold text-[#240A03] tracking-widest uppercase">
                {getInitials(creator.name)}
              </span>
            </div>
          )}

          {/* Smooth dark gradient overlay at bottom */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(to top, rgba(22,7,3,0.96) 0%, rgba(22,7,3,0.78) 38%, rgba(22,7,3,0.12) 65%, transparent 100%)',
            }}
          />

          {/* Interactive 3D Glossy Specular Sheen during dwell */}
          {isDwell3D && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none z-20"
              style={{ background: sheenBg }}
            />
          )}

          {/* Top Row: Tier Badge + Platform Icon floating in Z-space */}
          <div
            className="absolute top-3 left-3 right-3 flex items-center justify-between z-20 transition-transform duration-500"
            style={{ transform: isDwell3D ? 'translateZ(30px)' : 'translateZ(0px)' }}
          >
            <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white font-label text-[8px] font-bold tracking-wider uppercase">
              {creator.tier}
            </span>
            <div className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center">
              <PlatformIcon platform={creator.platform} />
            </div>
          </div>

          {/* Bottom Creator Details + Stats + Draft CTA floating in Z-space */}
          <div
            className="absolute bottom-0 left-0 right-0 p-4 z-20 flex flex-col gap-2.5 transition-transform duration-500"
            style={{ transform: isDwell3D ? 'translateZ(26px)' : 'translateZ(0px)' }}
          >
            <div>
              <h3 className={`text-[16px] font-bold leading-tight truncate transition-colors ${isHovered ? 'text-[#FFB020]' : 'text-white'}`}>
                {creator.name}
              </h3>
              <p className="text-[11px] text-gray-300 truncate">{creator.handle}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-white/15 pt-2">
              <div>
                <span className="font-label text-[8px] text-gray-400 block tracking-wider uppercase">Followers</span>
                <span className="text-[14px] font-bold text-white">{creator.followers}</span>
              </div>
              <div>
                <span className="font-label text-[8px] text-gray-400 block tracking-wider uppercase">Engagement</span>
                <span className="text-[14px] font-bold text-[#FF7A00]">{creator.engagement}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggleDraft(creator)}
              className={`w-full py-2 rounded-xl text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all border ${
                isDrafted
                  ? 'bg-[#FF6A00] text-white border-[#FF6A00] hover:bg-[#E84208] shadow-[0_4px_12px_rgba(255,106,0,0.35)]'
                  : 'bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-[#D92B04] hover:border-[#D92B04]'
              }`}
            >
              {isDrafted ? (
                <>
                  <FiCheck size={13} className="stroke-[3]" />
                  <span>Drafted</span>
                </>
              ) : (
                <>
                  <FiPlus size={13} className="stroke-[2.5]" />
                  <span>Draft Campaign</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

const InfluencerMarquee = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTier, setActiveTier] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [draftedCreators, setDraftedCreators] = useState([]);
  const [loopReady, setLoopReady] = useState(false);

  useEffect(() => {
    startTransition(() => setLoopReady(true));
  }, []);

  const filteredCreators = useMemo(() => {
    return creatorsDb.filter((creator) => {
      const matchesCategory = activeCategory === 'all' || creator.niche === activeCategory;
      const matchesTier = activeTier === 'all' || creator.tier === activeTier;
      const matchesSearch =
        creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        creator.handle.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesTier && matchesSearch;
    });
  }, [activeCategory, activeTier, searchQuery]);

  const toggleDraft = (creator) => {
    setDraftedCreators((prev) => {
      const isAlreadyDrafted = prev.some((c) => c.name === creator.name);
      if (isAlreadyDrafted) {
        return prev.filter((c) => c.name !== creator.name);
      }
      return [...prev, creator];
    });
  };

  const handleRequestProposal = () => {
    const names = draftedCreators.map((c) => `${c.name} (${c.handle})`).join(', ');
    const brief = `Campaign Squad Request: ${names}`;
    try {
      sessionStorage.setItem('fox_draft_brief', brief);
    } catch {
      // Ignore storage quota issues
    }
    window.dispatchEvent(new CustomEvent('fox:draft-brief', { detail: brief }));

    const contactMessage = document.querySelector('textarea[name="message"]');
    if (contactMessage) {
      contactMessage.value = `Hi! I am interested in building a campaign with the following creators: ${names}. Please suggest proposals.`;
    }
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const shouldMarquee = filteredCreators.length >= 3 && !searchQuery.trim();
  const baseTrack =
    filteredCreators.length >= 6
      ? filteredCreators
      : [...filteredCreators, ...filteredCreators];
  const marqueeDuration = Math.max(24, baseTrack.length * 3.5);

  return (
    <section
      id="influencers"
      style={{ background: 'linear-gradient(180deg, #FFF3E2 0%, #FFE4C2 55%, #FFF5E8 100%)' }}
      className="py-16 lg:py-24 overflow-hidden text-[#240A03] relative border-t border-[#240A03]/10"
    >
      {/* Dynamic Colorful Fox Flame Aurora Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_18%_25%,rgba(255,106,0,0.13),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_82%_75%,rgba(217,43,4,0.11),transparent_65%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(255,176,32,0.10),transparent_55%)] pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.span
            initial={{ opacity: 0.95 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="font-label text-[12px] text-[#D92B04] tracking-[0.18em] mb-3 block font-bold"
          >
            CREATOR NETWORK DIRECTORY
          </motion.span>
          <motion.h2
            initial={{ opacity: 0.95, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            className="text-[32px] sm:text-[42px] lg:text-[48px] font-semibold tracking-tight text-center text-[#240A03]"
          >
            1,000+{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06]">
              Vetted Creators
            </span>{' '}
            at Your Fingertips
          </motion.h2>
          <p className="text-[15px] text-[#5A2C1B] max-w-2xl mx-auto mt-3.5 font-body">
            Search micro-influencer, mid-tier, and mega creator talent across India — filter by niche, preview engagement, and draft your campaign squad.
          </p>
        </div>

        {/* Frosted Warm Filter Toolbar Card */}
        <div className="relative overflow-hidden bg-gradient-to-b from-white/95 to-[#FFF7EC]/95 backdrop-blur-xl border border-[#240A03]/10 rounded-3xl p-5 sm:p-7 mb-2 shadow-[0_20px_50px_rgba(36,10,3,0.08)] space-y-5">
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2px] pointer-events-none"
            style={{ background: 'linear-gradient(90deg, transparent 8%, #FFB020 35%, #FF6A00 65%, transparent 92%)' }}
          />

          {/* Top Row: Search & Tier selector */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
            <div className="relative flex-1 max-w-md">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8B4D32]">
                <FiSearch size={18} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search creator name or handle"
                placeholder="Search creator name or handle..."
                className="w-full bg-[#FFF5E8] border border-[#240A03]/15 rounded-full pl-11 pr-5 py-3 text-[14px] text-[#240A03] placeholder-[#8B4D32] focus:border-[#FF6A00] focus:bg-white focus:outline-none transition-colors shadow-sm"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#8B4D32] hover:text-[#240A03]"
                >
                  <FiX size={16} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label text-[10px] text-[#7A3E24] font-bold mr-1 whitespace-nowrap tracking-wider">TIERS:</span>
              {tiers.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTier(t.id)}
                  className={`px-3.5 py-2 rounded-full font-label text-[10px] font-semibold transition-all border whitespace-nowrap ${
                    activeTier === t.id
                      ? 'bg-[#FF6A00] text-white border-[#FF6A00] shadow-[0_4px_15px_rgba(255,106,0,0.3)]'
                      : 'bg-[#FFF5E8] text-[#5A2C1B] border-[#240A03]/12 hover:bg-white hover:text-[#240A03]'
                  }`}
                >
                  {t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-[#240A03]/10 pt-5 relative z-10">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full font-label text-[10.5px] font-semibold border transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-[#FF6A00] to-[#B81D06] text-white border-transparent shadow-[0_4px_16px_rgba(217,43,4,0.28)]'
                      : 'bg-[#FFF5E8] text-[#5A2C1B] border-[#240A03]/12 hover:bg-white hover:text-[#240A03]'
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Moving 3D Skewed Creator Cards Stream (Left to Right) ─── */}
      <div className="relative w-full min-h-[450px] flex items-center">
        {filteredCreators.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center py-20 text-center px-6">
            <span className="text-[40px] mb-4">🔍</span>
            <h3 className="text-[18px] font-semibold text-[#240A03]">No creators found</h3>
            <p className="text-[14px] text-[#5A2C1B] mt-1">Try resetting your filters or adjusting your search term.</p>
          </div>
        ) : shouldMarquee ? (
          <div
            className="w-full overflow-hidden py-14 -my-8 select-none"
            style={{
              maskImage: 'linear-gradient(to right, transparent, white 6%, white 94%, transparent)',
              WebkitMaskImage: 'linear-gradient(to right, transparent, white 6%, white 94%, transparent)',
            }}
          >
            <div
              className="flex items-center animate-marquee-reverse hover:[animation-play-state:paused] whitespace-nowrap"
              style={{
                width: 'max-content',
                animationDuration: `${marqueeDuration}s`,
              }}
            >
              {(loopReady ? [...baseTrack, ...baseTrack] : filteredCreators).map((creator, idx) => (
                <SkewedCreatorCard
                  key={`${creator.name}-${idx}`}
                  creator={creator}
                  isDrafted={draftedCreators.some((c) => c.name === creator.name)}
                  onToggleDraft={toggleDraft}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-[1200px] mx-auto px-6 w-full flex flex-wrap justify-center gap-4 py-12">
            {filteredCreators.map((creator) => (
              <SkewedCreatorCard
                key={creator.name}
                creator={creator}
                isDrafted={draftedCreators.some((c) => c.name === creator.name)}
                onToggleDraft={toggleDraft}
              />
            ))}
          </div>
        )}
      </div>

      {/* Infinite scrolling niche marquee at bottom */}
      <div className="border-t border-b border-[#240A03]/10 py-5 overflow-hidden bg-white/55 backdrop-blur-sm mt-6">
        <div className="flex gap-4 animate-marquee whitespace-nowrap" style={{ width: 'max-content' }}>
          {[...rowNiches, ...rowNiches].map((item, i) => (
            <div
              key={i}
              className="flex-shrink-0 bg-white border border-[#240A03]/10 rounded-full px-6 py-3 min-w-[170px] flex items-center gap-3 shadow-sm hover:border-[#FF6A00]/50 transition-colors"
            >
              <span className="text-[20px]">{item.emoji}</span>
              <div>
                <p className="text-[13px] font-bold text-[#240A03] leading-none">{item.name}</p>
                <p className="font-label text-[9px] text-[#7A3E24] mt-0.5">{item.count}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Float Campaign Cart Bar */}
      <AnimatePresence>
        {draftedCreators.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 150 }}
            className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-[550px] bg-white/95 backdrop-blur-xl text-[#240A03] rounded-2xl shadow-[0_20px_50px_rgba(36,10,3,0.18)] border border-[#FF6A00]/30 px-5 py-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#B81D06] to-[#FF6A00] flex items-center justify-center text-white">
                <FiBriefcase size={18} />
              </div>
              <div>
                <p className="text-[14px] font-bold tracking-tight text-[#240A03]">Campaign Squad Drafted</p>
                <p className="text-[11px] text-[#5A2C1B] font-medium">
                  {draftedCreators.length} creator{draftedCreators.length > 1 ? 's' : ''} ready for proposal
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDraftedCreators([])}
                aria-label="Clear selected creators"
                className="p-2 text-[#7A3E24] hover:text-[#240A03] transition-colors"
                title="Clear selected creators"
              >
                <FiX size={16} />
              </button>
              <button
                onClick={handleRequestProposal}
                className="bg-gradient-to-r from-[#FF6A00] to-[#D92B04] hover:shadow-[0_4px_15px_rgba(217,43,4,0.35)] text-white font-label text-[10px] font-bold tracking-widest uppercase px-4 py-2.5 rounded-lg flex items-center gap-1.5 transition-all"
              >
                <span>Get Proposal</span>
                <FiArrowRight size={12} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default InfluencerMarquee;
