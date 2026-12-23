import { FiInstagram, FiYoutube, FiLinkedin, FiSmile, FiTrendingUp, FiCpu } from 'react-icons/fi';
import { useIsMobile, useContinuousGlide } from '../hooks/useCarouselStage';
import { AuroraBackdrop, SectionHeader, Stage3DCardWrapper } from '../components/Stage3DUI';

const buildBarGradient = (color) => `linear-gradient(90deg, transparent 5%, ${color} 50%, transparent 95%)`;

const services = [
  {
    icon: FiInstagram,
    title: 'Instagram Campaigns & Reels',
    desc: 'Hyper-targeted influencer hiring, product advertising seedings, and brand collaboration reels engineered to trend and convert viewers into buyers.',
    stat: '3.8x Avg engagement lift',
    accentColor: '#e1306c',
    gradientBar: 'linear-gradient(90deg, transparent 5%, #833ab4 30%, #e1306c 55%, #fcb045 85%, transparent 98%)',
    iconBg: 'from-[#833ab4] via-[#fd1d1d] to-[#fcb045]',
    pillBg: 'bg-pink-500/10 text-pink-700 border-pink-400/35',
  },
  {
    icon: FiYoutube,
    title: 'YouTube Creator Integrations',
    desc: 'Dedicated product reviews, movie & short film trailer shoutouts, and brand storytelling with top Indian tech, gaming, and lifestyle creators.',
    stat: '100M+ Campaign reach',
    accentColor: '#ff0000',
    gradientBar: buildBarGradient('#ff2a5f'),
    iconBg: 'from-[#ef4444] to-[#dc2626]',
    pillBg: 'bg-red-500/10 text-red-700 border-red-400/35',
  },
  {
    icon: FiLinkedin,
    title: 'LinkedIn & Business Partnerships',
    desc: 'Connect B2B companies, SaaS founders, and fintech brands with verified industry leaders for strategic business partnerships and qualified pipeline.',
    stat: 'High-quality B2B leads',
    accentColor: '#0284c7',
    iconBg: 'from-[#0077b5] to-[#0284c7]',
    pillBg: 'bg-sky-500/10 text-sky-700 border-sky-400/35',
  },
  {
    icon: FiSmile,
    title: 'Meme, Film & Viral Amplification',
    desc: 'High-velocity meme networks and cultural campaigns for product launches, theatrical movie releases, and short film buzz.',
    stat: '3x Average virality rate',
    accentColor: '#f59e0b',
    iconBg: 'from-[#f59e0b] to-[#ffc201]',
    pillBg: 'bg-amber-500/15 text-amber-800 border-amber-400/40',
  },
  {
    icon: FiTrendingUp,
    title: 'Celebrity & OTT Endorsements',
    desc: 'End-to-end celebrity deals, cinema & OTT brand integrations, media rights, and large-scale talent partnerships with stars and creators.',
    stat: '200+ Deals closed',
    accentColor: '#FF6A00',
    iconBg: 'from-[#FF6A00] to-[#B81D06]',
    pillBg: 'bg-orange-500/12 text-[#B81D06] border-[#FF6A00]/35',
  },
  {
    icon: FiCpu,
    title: 'AI Dashboard & Influencer Hiring',
    desc: 'Vetted influencer hiring, demographic matchmaking, and real-time ROAS analytics for product ads and brand collaborations.',
    stat: '100% Transparent logs',
    accentColor: '#10b981',
    iconBg: 'from-[#059669] to-[#10b981]',
    pillBg: 'bg-emerald-500/10 text-emerald-700 border-emerald-400/35',
  },
];

const ServiceCardBody = ({ service }) => (
  <>
    <div className="relative z-10">
      <div
        className={`w-[54px] h-[54px] rounded-2xl bg-gradient-to-br ${service.iconBg} text-white flex items-center justify-center mb-5 shadow-lg`}
        style={{
          boxShadow: `0 10px 26px ${service.accentColor}55`,
        }}
      >
        <service.icon size={23} />
      </div>

      <h3 className="text-[18px] sm:text-[19px] font-bold tracking-tight text-[#240A03] mb-2.5">
        {service.title}
      </h3>

      <p className="text-[13.5px] sm:text-[14px] text-[#5A2C1B] leading-[1.65] mb-5">
        {service.desc}
      </p>
    </div>

    <div className="relative z-10">
      <span className={`inline-block font-label text-[10px] px-3.5 py-1 rounded-full font-semibold border ${service.pillBg}`}>
        {service.stat}
      </span>
    </div>
  </>
);

const Services = () => {
  const isMobile = useIsMobile();
  const {
    sectionRef,
    position: orbitAngle,
    hoveredIdx,
    setTarget,
    getInteractiveCardProps,
  } = useContinuousGlide({
    snapThreshold: 0.01,
    snapSpeed: 6,
  });

  const bringToFront = (idx) => {
    const baseAngle = -(idx / services.length) * Math.PI * 2;
    const tau = Math.PI * 2;
    const k = Math.round((orbitAngle - baseAngle) / tau);
    setTarget(baseAngle + k * tau);
  };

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
      style={{ background: 'linear-gradient(180deg, #FFF3E2 0%, #FFE6C7 55%, #FFF5E8 100%)' }}
      className="relative py-20 lg:py-28 text-[#240A03] overflow-hidden select-none border-t border-[#240A03]/10"
    >
      <AuroraBackdrop
        accentColor={activeService.accentColor}
        primaryPos="15% 25%"
        primaryAlpha={0.14}
        primaryStop="68%"
        secondaryPos="85% 75%"
        secondaryAlpha={0.11}
        secondaryStop="68%"
        centerPos="50% 58%"
        centerAlpha="16"
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <SectionHeader
          wrapperClassName="text-center mb-10 lg:mb-14 max-w-3xl mx-auto"
          eyebrow="OUR PLATFORMS & SERVICES"
          eyebrowClassName="font-label text-[12px] text-[#D92B04] tracking-[0.18em] mb-4 block font-bold"
          titleDuration={0.6}
          titleClassName="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] text-[#240A03] mb-5"
          title={
            <>
              Data-Driven Marketing Across{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] underline decoration-[#FF6A00] underline-offset-8">
                Every Channel.
              </span>
            </>
          }
          subtitle="India's brand collaboration and meme marketing agency — from micro-influencer hiring and product ads to celebrity endorsements, movie promotions, and B2B partnerships."
        />

        {/* ─── 3D Continuous Elliptical Orbit Stage ─── */}
        <div className="relative w-full h-[430px] sm:h-[460px] lg:h-[490px]">
          {/* Glowing 3D Orbital Ring Floor */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[740px] lg:w-[920px] h-[300px] sm:h-[420px] rounded-full border border-[#FF6A00]/25 pointer-events-none"
            style={{
              transform: 'translate(-50%, -40%) rotateX(72deg)',
              boxShadow: `inset 0 0 70px ${activeService.accentColor}1c, 0 0 45px rgba(255, 106, 0, 0.14)`,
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

              return (
                <Stage3DCardWrapper
                  key={service.title}
                  interactionProps={getInteractiveCardProps(
                    idx,
                    bringToFront,
                    `${service.title} — ${service.stat}`
                  )}
                  transform={`translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`}
                  zIndex={zIndex}
                  opacity={opacity}
                  isActive={idx === frontIdx || hoveredIdx === idx}
                  cardClassName="group w-[265px] sm:w-[320px] lg:w-[350px] min-h-[290px] sm:min-h-[315px] rounded-2xl p-6 sm:p-7 transition-all duration-300 flex flex-col justify-between"
                  activeBoxShadow={`0 24px 56px rgba(36, 10, 3, 0.14), 0 0 32px ${service.accentColor}26`}
                  inactiveBoxShadow="0 14px 36px rgba(36, 10, 3, 0.08)"
                  barBackground={service.gradientBar || buildBarGradient(service.accentColor)}
                  glowColor={`${service.accentColor}22`}
                  glowHeightClass="h-28"
                  glowOpacityClass="opacity-80"
                >
                  <ServiceCardBody service={service} />
                </Stage3DCardWrapper>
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
                  ? 'bg-gradient-to-r from-[#FF6A00] to-[#B81D06] text-white border-transparent shadow-md'
                  : 'bg-white/80 text-[#5A2C1B] border-[#240A03]/12 hover:border-[#FF6A00]/45 hover:text-[#240A03]'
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
