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
    accent: 'from-[#504ed8] to-[#6d6af0]',
    topLine: 'linear-gradient(90deg, transparent 8%, #a855f7 50%, transparent 92%)',
    topGlow: 'rgba(168, 85, 247, 0.28)',
    waveColor: '#8b5cf6',
  },
  {
    icon: FiTrendingUp,
    title: 'Verified Sales & ROAS Focus',
    desc: 'We look beyond vanity metrics. Our strategies focus on authentic brand integrations that drive actual sales lift and conversions.',
    accent: 'from-[#de0d40] to-[#ff2a5f]',
    topLine: 'linear-gradient(90deg, transparent 8%, #38bdf8 50%, transparent 92%)',
    topGlow: 'rgba(56, 189, 248, 0.25)',
    waveColor: '#38bdf8',
  },
  {
    icon: FiUsers,
    title: 'Vetted Demographic Matchmaking',
    desc: 'Smart matchmaking based on audience demographics, age, location, and interests to reach the exact buyer profile.',
    accent: 'from-[#ffc201] to-[#ffd447]',
    topLine: 'linear-gradient(90deg, transparent 8%, #ffc201 50%, transparent 92%)',
    topGlow: 'rgba(255, 194, 1, 0.24)',
    waveColor: '#ffc201',
  },
  {
    icon: FiAward,
    title: '8+ Years Campaign Experience',
    desc: 'Dedicated team of brand managers and execution experts who have structured thousands of high-converting campaigns.',
    accent: 'from-[#504ed8] to-[#de0d40]',
    topLine: 'linear-gradient(90deg, transparent 8%, #de0d40 50%, transparent 92%)',
    topGlow: 'rgba(222, 13, 64, 0.25)',
    waveColor: '#de0d40',
  },
  {
    icon: FiShield,
    title: 'Transparent Reporting & Vetting',
    desc: 'Zero fake followers. Fully audited influencer profiles, contract guarantees, and clear pricing models.',
    accent: 'from-[#ffc201] to-[#ff2a5f]',
    topLine: 'linear-gradient(90deg, transparent 8%, #a855f7 50%, transparent 92%)',
    topGlow: 'rgba(168, 85, 247, 0.28)',
    waveColor: '#a855f7',
  },
  {
    icon: FiSmile,
    title: 'Enduring Partnerships',
    desc: 'Dedicated support managers and full-service campaign support from brief writing to final creator output.',
    accent: 'from-[#6d6af0] to-[#ffd447]',
    topLine: 'linear-gradient(90deg, transparent 8%, #10b981 50%, transparent 92%)',
    topGlow: 'rgba(16, 185, 129, 0.24)',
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
      className="bg-[#091337] text-white py-20 lg:py-28 relative overflow-hidden"
    >
      <span id="why-us" className="sr-only" aria-hidden="true" />

      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(80,78,216,0.20),transparent_60%)] pointer-events-none" />
      <div className="absolute top-[30%] left-[-10%] w-96 h-96 bg-[#de0d40]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1200px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label text-[12px] text-[#ffc201] tracking-[0.15em] mb-4 block"
          >
            WHY BRANDS PARTNER WITH US
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] mb-6"
          >
            We Don&apos;t Just Book Creators.<br className="hidden sm:block" /> We{' '}
            <span className="text-[#ffc201]">Scale Brands.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-[16px] text-gray-300 font-normal leading-[1.6]"
          >
            The Hidden Fox Co. bridges the gap between creative storytelling and hard analytical ROI. Here is why India&apos;s fastest-growing businesses choose us:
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
                initial={{ opacity: 0, rotateX: -24, y: 40 }}
                whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                animate={{
                  y: isHighlighted ? -10 : 0,
                  rotateY: isHighlighted ? 0 : restRotateY,
                  scale: isHighlighted ? 1.025 : 1,
                }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ transformStyle: 'preserve-3d' }}
                className="h-full"
              >
                <Tilt3DCard
                  maxTilt={8}
                  sheenColor="rgba(255, 255, 255, 0.10)"
                  className={`group relative h-full overflow-hidden rounded-2xl p-8 bg-gradient-to-b from-[#171f42] to-[#0c132e] border transition-all duration-500 ${
                    isHighlighted
                      ? 'border-white/25'
                      : 'border-white/[0.08] hover:border-white/[0.2]'
                  }`}
                  style={{
                    boxShadow: isHighlighted
                      ? `0 28px 65px rgba(0,0,0,0.55), 0 0 34px ${item.topGlow}`
                      : '0 20px 48px rgba(0,0,0,0.42)',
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
                      <div className="w-full h-full bg-[#091337] rounded-[10.5px] flex items-center justify-center text-white">
                        <item.icon size={22} className="text-[#ffc201]" />
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-bold tracking-widest text-white/30">
                      0{i + 1}
                    </span>
                  </DepthLayer>

                  {/* Title & Description */}
                  <DepthLayer depth={18} className="relative z-10">
                    <h3
                      className={`text-[18px] font-semibold tracking-tight mb-3 transition-colors duration-300 ${
                        isHighlighted ? 'text-[#ffc201]' : 'text-white group-hover:text-[#ffc201]'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-gray-300/85 leading-[1.7] group-hover:text-gray-200 transition-colors duration-300">
                      {item.desc}
                    </p>
                  </DepthLayer>
                </Tilt3DCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
