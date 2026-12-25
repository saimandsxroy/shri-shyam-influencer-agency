import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiTrendingUp, FiCpu, FiUsers, FiAward, FiShield, FiSmile } from 'react-icons/fi';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';

const features = [
  {
    icon: FiCpu,
    title: 'AI-Driven Platform & Dashboard',
    desc: 'Real-time campaign performance analytics, predictive engagement scoring, and automated creator matchmaking tools.',
    accent: 'from-[#FF6A00] to-[#FFB020]',
    topLine: 'linear-gradient(90deg, transparent 8%, #FFB020 50%, transparent 92%)',
    topGlow: 'rgba(255, 176, 32, 0.28)',
    waveColor: '#FFB020',
  },
  {
    icon: FiTrendingUp,
    title: 'Verified Sales & ROAS Focus',
    desc: 'We look beyond vanity metrics. Our strategies focus on authentic brand integrations that drive actual sales lift and conversions.',
    accent: 'from-[#D92B04] to-[#FF6A00]',
    topLine: 'linear-gradient(90deg, transparent 8%, #FF6A00 50%, transparent 92%)',
    topGlow: 'rgba(255, 106, 0, 0.26)',
    waveColor: '#FF6A00',
  },
  {
    icon: FiUsers,
    title: 'Vetted Demographic Matchmaking',
    desc: 'Smart matchmaking based on audience demographics, age, location, and interests to reach the exact buyer profile.',
    accent: 'from-[#FFB020] to-[#E84208]',
    topLine: 'linear-gradient(90deg, transparent 8%, #FFB020 50%, transparent 92%)',
    topGlow: 'rgba(255, 176, 32, 0.24)',
    waveColor: '#FFB020',
  },
  {
    icon: FiAward,
    title: '8+ Years Campaign Experience',
    desc: 'Dedicated team of brand managers and execution experts who have structured thousands of high-converting campaigns.',
    accent: 'from-[#B81D06] to-[#FF6A00]',
    topLine: 'linear-gradient(90deg, transparent 8%, #D92B04 50%, transparent 92%)',
    topGlow: 'rgba(217, 43, 4, 0.26)',
    waveColor: '#D92B04',
  },
  {
    icon: FiShield,
    title: 'Transparent Reporting & Vetting',
    desc: 'Zero fake followers. Fully audited influencer profiles, contract guarantees, and clear pricing models.',
    accent: 'from-[#FFB020] to-[#D92B04]',
    topLine: 'linear-gradient(90deg, transparent 8%, #FB923C 50%, transparent 92%)',
    topGlow: 'rgba(251, 146, 60, 0.28)',
    waveColor: '#FB923C',
  },
  {
    icon: FiSmile,
    title: 'Enduring Partnerships',
    desc: 'Dedicated support managers and full-service campaign support from brief writing to final creator output.',
    accent: 'from-[#FF6A00] to-[#FFB020]',
    topLine: 'linear-gradient(90deg, transparent 8%, #10b981 50%, transparent 92%)',
    topGlow: 'rgba(16, 185, 129, 0.22)',
    waveColor: '#10b981',
  },
];

const WhyChooseUs = () => {
  const [pulseIdx, setPulseIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const { ref: sectionRef, inView } = useInView({ threshold: 0.15 });

  // Traveling 3D spotlight wave across the 6 cards when visible
  useEffect(() => {
    if (!inView || hoveredIdx !== null) return;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const timer = setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % features.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [inView, hoveredIdx]);

  const activeIdx = hoveredIdx !== null ? hoveredIdx : pulseIdx;

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{ background: 'linear-gradient(180deg, #FFF5E8 0%, #FFE4C2 55%, #FFF3E2 100%)' }}
      className="text-[#240A03] py-20 lg:py-28 relative overflow-hidden"
    >
      <span id="why-us" className="sr-only" aria-hidden="true" />

      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,106,0,0.14),transparent_60%)] pointer-events-none" />
      <div className="absolute top-[30%] left-[-10%] w-96 h-96 bg-[#D92B04]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0.92 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            className="font-label text-[12px] text-[#D92B04] font-bold tracking-[0.15em] mb-4 block"
          >
            WHY BRANDS PARTNER WITH US
          </motion.span>

          <motion.h2
            initial={{ opacity: 0.92, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.06, duration: 0.5 }}
            className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] text-[#240A03] mb-6"
          >
            We Don&apos;t Just Book Creators.<br className="hidden sm:block" /> We{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] to-[#B81D06]">Scale Brands.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0.92, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="text-[16px] text-[#5A2C1B] font-normal leading-[1.6]"
          >
            Headquartered in Patna, Bihar and serving brands across India, The Hidden Fox Co. bridges creative storytelling with measurable ROI. Here is why ambitious businesses choose our influencer marketing agency:
          </motion.p>
        </div>

        {/* 3x2 3D Kinetic Wave Grid (Clean, Zero Overlapping Text) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8 perspective-1400">
          {features.map((item, i) => {
            const isHighlighted = activeIdx === i;
            // Subtle alternating resting 3D slant that levels & lifts on spotlight/hover
            const restRotateY = i % 3 === 0 ? 4 : i % 3 === 2 ? -4 : 0;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.95, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: Math.min(i * 0.04, 0.16), duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <motion.div
                  animate={{
                    y: isHighlighted ? -10 : 0,
                    rotateY: isHighlighted ? 0 : restRotateY,
                    scale: isHighlighted ? 1.025 : 1,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="h-full"
                >
                <Tilt3DCard
                  maxTilt={8}
                  sheenColor="rgba(255, 106, 0, 0.10)"
                  className={`group relative h-full overflow-hidden rounded-2xl p-8 bg-gradient-to-b from-white/95 to-[#FFF7EC]/95 border transition-all duration-500 ${
                    isHighlighted
                      ? 'border-[#FF6A00]/45'
                      : 'border-[#240A03]/10 hover:border-[#FF6A00]/30'
                  }`}
                  style={{
                    boxShadow: isHighlighted
                      ? `0 24px 55px rgba(36,10,3,0.12), 0 0 28px ${item.topGlow}`
                      : '0 14px 36px rgba(36,10,3,0.07)',
                  }}
                >
                  {/* Luminous Top-Edge Gradient Light Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-500 pointer-events-none ${
                      isHighlighted ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
                    }`}
                    style={{ background: item.topLine }}
                  />

                  {/* Soft Top-Center Ambient Radial Glow */}
                  <div
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-28 pointer-events-none transition-opacity duration-500 ${
                      isHighlighted ? 'opacity-100' : 'opacity-55 group-hover:opacity-100'
                    }`}
                    style={{
                      background: `radial-gradient(ellipse 65% 85% at 50% 0%, ${item.topGlow}, transparent 75%)`,
                    }}
                  />

                  {/* Subtle Sparkline Wave Accent */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 48"
                    fill="none"
                    className={`absolute top-2.5 right-2.5 w-28 h-12 transition-opacity duration-500 pointer-events-none ${
                      isHighlighted ? 'opacity-45' : 'opacity-20 group-hover:opacity-40'
                    }`}
                  >
                    <path
                      d="M 4 36 Q 32 32 54 18 T 116 14"
                      stroke={item.waveColor}
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Top Row: Floating Icon + Index Number */}
                  <DepthLayer depth={34} className="relative z-10 flex items-center justify-between mb-6">
                    <div
                      className={`w-[54px] h-[54px] rounded-xl bg-gradient-to-br ${item.accent} p-[1.5px] flex items-center justify-center shadow-lg transition-transform duration-500 ${
                        isHighlighted ? 'scale-110' : 'group-hover:scale-105'
                      }`}
                    >
                      <div className="w-full h-full bg-[#FFF7EC] rounded-[10.5px] flex items-center justify-center">
                        <item.icon size={22} className="text-[#D92B04]" />
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold tracking-widest text-[#240A03]/30">
                      0{i + 1}
                    </span>
                  </DepthLayer>

                  {/* Title & Description */}
                  <DepthLayer depth={18} className="relative z-10">
                    <h3
                      className={`text-[18px] font-semibold tracking-tight mb-3 transition-colors duration-300 ${
                        isHighlighted ? 'text-[#D92B04]' : 'text-[#240A03] group-hover:text-[#D92B04]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#5A2C1B] leading-[1.7] group-hover:text-[#240A03] transition-colors duration-300">
                      {item.desc}
                    </p>
                  </DepthLayer>
                </Tilt3DCard>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
