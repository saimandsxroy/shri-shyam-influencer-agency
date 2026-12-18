import testimonials from '../data/testimonials.json';
import { useIsMobile, useContinuousGlide } from '../hooks/useCarouselStage';
import { AuroraBackdrop, SectionHeader, Stage3DCardWrapper } from '../components/Stage3DUI';

const getInitials = (name) => name.split(' ').map((w) => w[0]).join('');

const getCircularOffset = (idx, center, total) => {
  let diff = idx - center;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
};

const TestimonialCardBody = ({ testimonial }) => (
  <>
    {/* Decorative Quote Mark */}
    <span
      aria-hidden="true"
      className="absolute top-4 right-6 font-serif text-[72px] leading-none text-white/[0.06] pointer-events-none select-none"
    >
      &ldquo;
    </span>

    {/* Stars */}
    <div className="relative z-10 flex gap-1 mb-4" aria-label={`${testimonial.rating} out of 5 stars`}>
      {Array.from({ length: testimonial.rating }).map((_, i) => (
        <span key={i} className="text-[#ffc201] text-[17px] drop-shadow-[0_0_8px_rgba(255,194,1,0.5)]">
          ★
        </span>
      ))}
    </div>

    {/* Quote */}
    <p className="relative z-10 text-[15px] sm:text-[16px] italic text-gray-200 leading-[1.75] mb-6">
      &ldquo;{testimonial.quote}&rdquo;
    </p>

    {/* Divider */}
    <div className="relative z-10 w-full h-px bg-white/10 mb-4" />

    {/* Author */}
    <div className="relative z-10 flex items-center gap-3.5">
      <div
        className={`w-11 h-11 rounded-full bg-gradient-to-br ${testimonial.avatarBg} flex items-center justify-center shadow-lg flex-shrink-0`}
      >
        <span className="text-[13px] font-bold text-white">
          {getInitials(testimonial.name)}
        </span>
      </div>
      <div>
        <p className="text-[15px] font-bold text-white leading-tight">{testimonial.name}</p>
        <p className="font-label text-[10px] text-gray-400 tracking-wider mt-0.5">{testimonial.role}</p>
      </div>
    </div>
  </>
);

const Testimonials = () => {
  const isMobile = useIsMobile();
  const {
    sectionRef,
    position: flowPos,
    hoveredIdx,
    setTarget,
    getInteractiveCardProps,
  } = useContinuousGlide({
    wrapLength: testimonials.length,
    snapThreshold: 0.008,
    snapSpeed: 6.5,
  });

  const focusCard = (idx) => {
    const offset = getCircularOffset(idx, flowPos, testimonials.length);
    setTarget(flowPos + offset);
  };

  let frontIdx = 0;
  let minDist = 99;
  testimonials.forEach((_, idx) => {
    const d = Math.abs(getCircularOffset(idx, flowPos, testimonials.length));
    if (d < minDist) {
      minDist = d;
      frontIdx = idx;
    }
  });

  const activeTestimonial = testimonials[frontIdx];
  const spreadX = isMobile ? 195 : 320;

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#080d22] py-20 lg:py-28 text-white overflow-hidden select-none border-t border-white/10"
    >
      <AuroraBackdrop
        accentColor={activeTestimonial.accent}
        primaryPos="20% 25%"
        primaryAlpha={0.24}
        secondaryPos="80% 75%"
        secondaryAlpha={0.2}
      />

      <div className="max-w-[1280px] mx-auto px-6 relative z-10">
        <SectionHeader
          eyebrow="CLIENT LOVE"
          titleDuration={0.6}
          title={
            <>
              Trusted by India&apos;s Fastest
              <br className="hidden sm:block" />{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc201] via-[#ff5f87] to-[#8b5cf6]">
                Growing Brands
              </span>
            </>
          }
        />

        {/* ─── 3D Continuous Coverflow Stage ─── */}
        <div className="relative w-full h-[350px] sm:h-[370px] lg:h-[390px]">
          <div
            aria-hidden="true"
            className="absolute left-1/2 bottom-4 -translate-x-1/2 w-[300px] sm:w-[760px] h-24 rounded-full blur-3xl pointer-events-none opacity-45"
            style={{ background: `radial-gradient(circle, ${activeTestimonial.accent}, transparent 70%)` }}
          />

          <div
            className="relative w-full h-full"
            style={{
              perspective: isMobile ? '900px' : '1300px',
              perspectiveOrigin: '50% 50%',
              transformStyle: 'preserve-3d',
            }}
          >
            {testimonials.map((t, idx) => {
              const offset = getCircularOffset(idx, flowPos, testimonials.length);
              const absOffset = Math.abs(offset);

              const x = offset * spreadX;
              const z = -absOffset * (isMobile ? 90 : 120) + (hoveredIdx === idx ? 35 : 0);
              const y = absOffset * 10 + (hoveredIdx === idx ? -8 : 0);
              const rotateY = Math.max(-42, Math.min(42, -offset * 22));
              const scale = Math.max(0.74, 1.05 - absOffset * 0.13) + (hoveredIdx === idx ? 0.04 : 0);
              const opacity = Math.max(0.38, 1 - absOffset * 0.24);
              const zIndex = Math.round(60 - absOffset * 15) + (hoveredIdx === idx ? 20 : 0);

              return (
                <Stage3DCardWrapper
                  key={t.name}
                  interactionProps={getInteractiveCardProps(
                    idx,
                    focusCard,
                    `Testimonial from ${t.name}, ${t.role}`
                  )}
                  transform={`translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`}
                  zIndex={zIndex}
                  opacity={opacity}
                  isActive={idx === frontIdx || hoveredIdx === idx}
                  cardClassName="w-[290px] sm:w-[360px] lg:w-[400px] rounded-3xl p-6 sm:p-8 transition-colors duration-300"
                  activeBoxShadow={`0 30px 70px rgba(0, 0, 0, 0.6), 0 0 38px ${t.accent}38`}
                  inactiveBoxShadow="0 18px 40px rgba(0, 0, 0, 0.45)"
                  barBackground={`linear-gradient(90deg, transparent 6%, ${t.accent} 50%, transparent 94%)`}
                  glowColor={`${t.accent}28`}
                  glowHeightClass="h-24"
                  glowOpacityClass="opacity-75"
                >
                  <TestimonialCardBody testimonial={t} />
                </Stage3DCardWrapper>
              );
            })}
          </div>
        </div>

        {/* Interactive Client Dots */}
        <div className="flex justify-center items-center gap-2 mt-6 relative z-20">
          {testimonials.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => focusCard(idx)}
              aria-label={`Focus testimonial from ${t.name}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === frontIdx ? 'w-7 bg-[#ffc201]' : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
