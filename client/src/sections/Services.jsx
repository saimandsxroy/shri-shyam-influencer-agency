import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiInstagram, FiYoutube, FiLinkedin, FiSmile, FiTrendingUp, FiCpu } from 'react-icons/fi';

const services = [
  {
    icon: FiInstagram,
    title: 'Instagram Campaigns & Reels',
    desc: 'Hyper-targeted influencer campaigns, product seedings, and video reels designed to trend and convert views into buyers.',
    stat: '3.8x Avg engagement lift',
    accentColor: '#e1306c',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #833ab4 30%, #e1306c 55%, #fcb045 85%, transparent 98%)',
    iconBg: 'from-[#833ab4] via-[#fd1d1d] to-[#fcb045]',
    pillBg: 'bg-pink-500/15 text-pink-300 border-pink-400/30',
  },
  {
    icon: FiYoutube,
    title: 'YouTube Creator Integrations',
    desc: 'Long-form dedicated reviews, product integrations, and storytelling with top-tier Indian tech, gaming, and lifestyle creators.',
    stat: '100M+ Campaign reach',
    accentColor: '#ff0000',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #ff2a5f 50%, transparent 95%)',
    iconBg: 'from-[#ef4444] to-[#dc2626]',
    pillBg: 'bg-red-500/15 text-red-300 border-red-400/30',
  },
  {
    icon: FiLinkedin,
    title: 'LinkedIn Thought Leadership',
    desc: 'Connect B2B brands and fintech SaaS with verified industry experts, startup founders, and corporate influencers.',
    stat: 'High-quality B2B leads',
    accentColor: '#38bdf8',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #38bdf8 50%, transparent 95%)',
    iconBg: 'from-[#0077b5] to-[#38bdf8]',
    pillBg: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  {
    icon: FiSmile,
    title: 'Meme Marketing & Amplification',
    desc: 'Viral meme pages orchestration, cultural hijacking, and micro-content coordination to drive buzz and massive search query spikes.',
    stat: '3x Average virality rate',
    accentColor: '#ffc201',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #ffc201 50%, transparent 95%)',
    iconBg: 'from-[#f59e0b] to-[#ffc201]',
    pillBg: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  {
    icon: FiTrendingUp,
    title: 'Celebrity Endorsements',
    desc: 'End-to-end celebrity tie-ups, negotiations, media rights, and mega scale branding campaigns with stars and athletes.',
    stat: '200+ Deals closed',
    accentColor: '#8b5cf6',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #8b5cf6 50%, transparent 95%)',
    iconBg: 'from-[#504ed8] to-[#a855f7]',
    pillBg: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  },
  {
    icon: FiCpu,
    title: 'AI Dashboard & Matchmaking',
    desc: 'Real-time campaign reporting tracking ROAS, demographics analysis, and smart influencer matches with no manual overhead.',
    stat: '100% Transparent logs',
    accentColor: '#10b981',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #10b981 50%, transparent 95%)',
    iconBg: 'from-[#059669] to-[#10b981]',
    pillBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
  },
];

const Services = () => {
  const [orbitAngle, setOrbitAngle] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  const hoveredRef = useRef(false);
  const targetAngleRef = useRef(null);
  const { ref: sectionRef, inView } = useInView({ threshold: 0.08 });

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  // Continuous smooth 3D elliptical rotation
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

      setOrbitAngle((prev) => {
        if (targetAngleRef.current !== null) {
          const diff = targetAngleRef.current - prev;
          if (Math.abs(diff) < 0.01) {
            const snapped = targetAngleRef.current;
            targetAngleRef.current = null;
            return snapped;
          }
          return prev + diff * Math.min(1, dt * 6);
        }

        const speed = hoveredRef.current ? 0.04 : 0.24;
        return prev + dt * speed;
      });

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [inView]);

  const bringToFront = (idx) => {
    const baseAngle = -(idx / services.length) * Math.PI * 2;
    const tau = Math.PI * 2;
    const k = Math.round((orbitAngle - baseAngle) / tau);
    targetAngleRef.current = baseAngle + k * tau;
  };

  // Determine which card is currently closest to front center
  let frontIdx = 0;
  let maxCos = -2;
  services.forEach((_, idx) => {
    const a = (idx / services.length) * Math.PI * 2 + orbitAngle;
    const c = Math.cos(a);
    if (c > maxCos) {
      maxCos = c;
      frontIdx = idx;
    }
  });

  const activeService = services[frontIdx];
  const radiusX = isMobile ? 130 : 410;
  const radiusZ = isMobile ? 110 : 230;
  const arcY = isMobile ? 22 : 42;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative bg-[#070b1e] py-20 lg:py-28 text-white overflow-hidden select-none border-t border-white/10"
    >
      {/* Dynamic Colorful Aurora Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 15% 25%, rgba(80, 78, 216, 0.28), transparent 68%), radial-gradient(ellipse 55% 45% at 85% 75%, rgba(222, 13, 64, 0.22), transparent 68%), radial-gradient(ellipse 50% 45% at 50% 58%, ${activeService.accentColor}26, transparent 70%)`,
        }}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 lg:mb-14 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-label text-[12px] text-[#ffc201] tracking-[0.18em] mb-4 block font-bold"
          >
            OUR PLATFORMS &amp; SERVICES
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] text-white mb-5"
          >
            Data-Driven Marketing Across{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff5f87] to-[#8b5cf6] underline decoration-[#de0d40] underline-offset-8">
              Every Channel.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] text-gray-300"
          >
            We deploy targeted campaigns across premium platforms, connecting your brand with the creators your customers follow every single day.
          </motion.p>
        </div>

        {/* ─── 3D Continuous Elliptical Orbit Stage ─── */}
        <div className="relative w-full h-[430px] sm:h-[460px] lg:h-[490px]">
          {/* Glowing 3D Orbital Ring Floor */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[740px] lg:w-[920px] h-[300px] sm:h-[420px] rounded-full border border-white/15 pointer-events-none"
            style={{
              transform: 'translate(-50%, -40%) rotateX(72deg)',
              boxShadow: `inset 0 0 70px ${activeService.accentColor}26, 0 0 50px rgba(80, 78, 216, 0.18)`,
            }}
          />

          <div
            className="relative w-full h-full"
            style={{
              perspective: isMobile ? '900px' : '1350px',
              perspectiveOrigin: '50% 48%',
              transformStyle: 'preserve-3d',
            }}
          >
            {services.map((service, idx) => {
              const angle = (idx / services.length) * Math.PI * 2 + orbitAngle;
              const cosA = Math.cos(angle);
              const sinA = Math.sin(angle);
              const depthNorm = (cosA + 1) / 2;

              const x = sinA * radiusX;
              const z = cosA * radiusZ;
              const y = -cosA * arcY + (hoveredIdx === idx ? -10 : 0);
              const rotateY = -sinA * (isMobile ? 18 : 26);
              const scale = (isMobile ? 0.72 : 0.74) + depthNorm * (isMobile ? 0.28 : 0.30);
              const opacity = 0.56 + depthNorm * 0.44;
              const zIndex = Math.round(20 + depthNorm * 60) + (hoveredIdx === idx ? 25 : 0);
              const isFront = idx === frontIdx;

              return (
                <div
                  key={service.title}
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    hoveredRef.current = true;
                  }}
                  onMouseLeave={() => {
                    setHoveredIdx(null);
                    hoveredRef.current = false;
                  }}
                  onClick={() => bringToFront(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      bringToFront(idx);
                    }
                  }}
                  aria-label={`${service.title} — ${service.stat}`}
                  className="absolute top-1/2 left-1/2 cursor-pointer focus:outline-none will-change-transform"
                  style={{
                    zIndex,
                    opacity,
                    transform: `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                    transformStyle: 'preserve-3d',
                  }}
                >
                  <div
                    className={`group relative w-[265px] sm:w-[320px] lg:w-[350px] min-h-[290px] sm:min-h-[315px] rounded-2xl p-6 sm:p-7 bg-gradient-to-b from-[#161e45]/95 to-[#0b112c]/95 backdrop-blur-xl border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                      isFront || hoveredIdx === idx
                        ? 'border-white/25'
                        : 'border-white/10'
                    }`}
                    style={{
                      boxShadow:
                        isFront || hoveredIdx === idx
                          ? `0 28px 65px rgba(0, 0, 0, 0.55), 0 0 38px ${service.accentColor}45`
                          : '0 16px 40px rgba(0, 0, 0, 0.45)',
                    }}
                  >
                    {/* Top Luminous Brand Gradient Bar */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[2.5px]"
                      style={{ background: service.gradientBar }}
                    />

                    {/* Soft Top-Center Ambient Glow */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-28 pointer-events-none opacity-80"
                      style={{
                        background: `radial-gradient(ellipse 70% 80% at 50% 0%, ${service.accentColor}2e, transparent 75%)`,
                      }}
                    />

                    <div className="relative z-10">
                      {/* Vibrant 3D Icon Orb */}
                      <div
                        className={`w-[54px] h-[54px] rounded-2xl bg-gradient-to-br ${service.iconBg} text-white flex items-center justify-center mb-5 shadow-lg`}
                        style={{
                          boxShadow: `0 10px 26px ${service.accentColor}55`,
                        }}
                      >
                        <service.icon size={23} />
                      </div>

                      {/* Title */}
                      <h3 className="text-[18px] sm:text-[19px] font-bold tracking-tight text-white mb-2.5">
                        {service.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[13.5px] sm:text-[14px] text-gray-300 leading-[1.65] mb-5">
                        {service.desc}
                      </p>
                    </div>

                    {/* Stat Pill */}
                    <div className="relative z-10">
                      <span className={`inline-block font-label text-[10px] px-3.5 py-1 rounded-full font-semibold border ${service.pillBg}`}>
                        {service.stat}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Interactive Service Quick-Select Pills */}
        <div className="flex flex-wrap justify-center gap-2.5 mt-4 relative z-20">
          {services.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => bringToFront(idx)}
              className={`px-3.5 py-1.5 rounded-full font-label text-[10px] font-semibold border transition-all duration-300 ${
                idx === frontIdx
                  ? 'bg-gradient-to-r from-[#de0d40] to-[#504ed8] text-white border-transparent shadow-lg'
                  : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/30 hover:text-white'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
