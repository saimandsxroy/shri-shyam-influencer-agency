import { FiInstagram, FiYoutube, FiLinkedin, FiSmile, FiTrendingUp, FiCpu } from 'react-icons/fi';
import { useIsMobile, useContinuousGlide } from '../hooks/useCarouselStage';
import { AuroraBackdrop, SectionHeader, Stage3DCardWrapper } from '../components/Stage3DUI';

const buildBarGradient = (color) => `linear-gradient(90deg, transparent 5%, ${color} 50%, transparent 95%)`;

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
    gradientBar: buildBarGradient('#ff2a5f'),
    iconBg: 'from-[#ef4444] to-[#dc2626]',
    pillBg: 'bg-red-500/15 text-red-300 border-red-400/30',
  },
  {
    icon: FiLinkedin,
    title: 'LinkedIn Thought Leadership',
    desc: 'Connect B2B brands and fintech SaaS with verified industry experts, startup founders, and corporate influencers.',
    stat: 'High-quality B2B leads',
    accentColor: '#38bdf8',
    iconBg: 'from-[#0077b5] to-[#38bdf8]',
    pillBg: 'bg-sky-500/15 text-sky-300 border-sky-400/30',
  },
  {
    icon: FiSmile,
    title: 'Meme Marketing & Amplification',
    desc: 'Viral meme pages orchestration, cultural hijacking, and micro-content coordination to drive buzz and massive search query spikes.',
    stat: '3x Average virality rate',
    accentColor: '#ffc201',
    iconBg: 'from-[#f59e0b] to-[#ffc201]',
    pillBg: 'bg-amber-500/15 text-amber-300 border-amber-400/30',
  },
  {
    icon: FiTrendingUp,
    title: 'Celebrity Endorsements',
    desc: 'End-to-end celebrity tie-ups, negotiations, media rights, and mega scale branding campaigns with stars and athletes.',
    stat: '200+ Deals closed',
    accentColor: '#8b5cf6',
    iconBg: 'from-[#504ed8] to-[#a855f7]',
    pillBg: 'bg-violet-500/15 text-violet-300 border-violet-400/30',
  },
  {
    icon: FiCpu,
    title: 'AI Dashboard & Matchmaking',
    desc: 'Real-time campaign reporting tracking ROAS, demographics analysis, and smart influencer matches with no manual overhead.',
    stat: '100% Transparent logs',
    accentColor: '#10b981',
    iconBg: 'from-[#059669] to-[#10b981]',
    pillBg: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30',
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

      <h3 className="text-[18px] sm:text-[19px] font-bold tracking-tight text-white mb-2.5">
        {service.title}
      </h3>

      <p className="text-[13.5px] sm:text-[14px] text-gray-300 leading-[1.65] mb-5">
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
      className="relative bg-[#070b1e] py-20 lg:py-28 text-white overflow-hidden select-none border-t border-white/10"
    >
      <AuroraBackdrop
        accentColor={activeService.accentColor}
        primaryPos="15% 25%"
        primaryAlpha={0.28}
        primaryStop="68%"
        secondaryPos="85% 75%"
        secondaryAlpha={0.22}
        secondaryStop="68%"
        centerPos="50% 58%"
        centerAlpha="26"
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <SectionHeader
          wrapperClassName="text-center mb-10 lg:mb-14 max-w-3xl mx-auto"
          eyebrow="OUR PLATFORMS & SERVICES"
          titleDuration={0.6}
          titleClassName="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold tracking-tight leading-[1.1] text-white mb-5"
          title={
            <>
              Data-Driven Marketing Across{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff5f87] to-[#8b5cf6] underline decoration-[#de0d40] underline-offset-8">
                Every Channel.
              </span>
            </>
          }
          subtitle="We deploy targeted campaigns across premium platforms, connecting your brand with the creators your customers follow every single day."
        />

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
                  activeBoxShadow={`0 28px 65px rgba(0, 0, 0, 0.55), 0 0 38px ${service.accentColor}45`}
                  inactiveBoxShadow="0 16px 40px rgba(0, 0, 0, 0.45)"
                  barBackground={service.gradientBar || buildBarGradient(service.accentColor)}
                  glowColor={`${service.accentColor}2e`}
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
