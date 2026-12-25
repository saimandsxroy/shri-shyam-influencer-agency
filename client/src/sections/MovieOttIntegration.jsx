import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FaPlay, FaFilm } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import Tilt3DCard, { DepthLayer } from '../components/Tilt3DCard';

const highlights = [
  'Movie & Short Film Promotions',
  'OTT & Docuseries Placements',
  'Celebrity & Creator Amplification',
];

const ottSlides = [
  {
    src: '/movie-ott/super-founders.jpg',
    webpSrc: '/movie-ott/super-founders.webp',
    width: 1024,
    height: 456,
    alt: 'Super Founders — Movie & OTT Brand Integration',
    label: 'Super Founders Feature',
  },
  {
    src: '/movie-ott/super-founders-hall-of-fame.jpg',
    webpSrc: '/movie-ott/super-founders-hall-of-fame.webp',
    width: 1024,
    height: 586,
    alt: 'Super Founders Hall of Fame — Stories of 14 Innovative Indian Brands',
    label: 'Hall of Fame Spotlight',
  },
];

const MovieOttIntegration = () => {
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % ottSlides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const stepSlide = (delta) => {
    setActiveSlide((prev) => (prev + delta + ottSlides.length) % ottSlides.length);
  };

  return (
    <section
      id="movie-ott"
      style={{
        background:
          'linear-gradient(180deg, #FFF3E2 0%, #FFE4C2 55%, #FFF3E2 100%)',
      }}
      className="relative py-16 sm:py-20 lg:py-24 text-[#240A03] overflow-hidden border-t border-[#240A03]/10"
    >
      {/* Ambient Warm Fiery Orange Glows */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 62% 55% at 72% 50%, rgba(255, 106, 0, 0.16), transparent 68%), radial-gradient(ellipse 45% 45% at 18% 35%, rgba(217, 43, 4, 0.08), transparent 65%)',
        }}
      />

      <div className="max-w-[1220px] mx-auto px-6 relative z-10">
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0.95, y: 20, scale: 0.99 }
          }
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-white/95 via-[#FFF8EF]/95 to-[#FFEBD1]/95 backdrop-blur-xl border border-[#FF6A00]/25 shadow-[0_24px_65px_rgba(36,10,3,0.12),0_0_40px_rgba(255,106,0,0.08)] p-7 sm:p-10 lg:p-12"
        >
          {/* Top Luminous Gradient Edge Bar */}
          <div
            aria-hidden="true"
            className="absolute top-0 left-0 right-0 h-[2.5px] pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 6%, #FFB020 35%, #FF6A00 68%, transparent 94%)',
            }}
          />

          {/* Soft Warm Interior Accent Glow */}
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 w-96 h-96 bg-[#FF6A00]/15 blur-[110px] rounded-full pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* LEFT COLUMN (5 cols): Crisp Editorial Messaging & CTAs */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF6A00]/10 border border-[#FF6A00]/25">
                <FaFilm className="text-[#D92B04] w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-label text-[10px] text-[#D92B04] font-bold tracking-[0.2em]">
                  MOVIE &amp; OTT INTEGRATION
                </span>
              </div>

              <h2
                className="text-[38px] sm:text-[46px] lg:text-[52px] font-bold leading-[1.06] tracking-tight text-[#240A03]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Beyond the
                <span className="block italic text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] font-semibold mt-0.5 pb-1">
                  Big Screen.
                </span>
              </h2>

              <p className="text-[14.5px] sm:text-[15.5px] text-[#5A2C1B] leading-[1.7]">
                Connecting brands with compelling stories across movie advertising, short films, entertainment, and OTT platforms for high-recall cultural impact.
              </p>

              {/* Feature Chips */}
              <div className="flex flex-wrap gap-2 pt-0.5">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="font-label text-[9.5px] font-semibold text-[#5A2C1B] bg-white border border-[#240A03]/10 rounded-full px-3 py-1.5 shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#FF6A00] via-[#E84208] to-[#B81D06] hover:brightness-110 hover:shadow-[0_12px_30px_rgba(217,43,4,0.35)] text-white text-[13.5px] font-semibold px-6 py-3.5 rounded-full hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  <FaPlay size={11} />
                  <span>Explore Movie &amp; OTT Integration</span>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-[#240A03]/15 hover:border-[#FF6A00]/60 bg-white/80 hover:bg-white text-[#240A03] text-[13.5px] font-semibold transition-all duration-300 shadow-sm"
                >
                  Learn More
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN (7 cols): Interactive 3D Auto-Sliding Cinema Screen Frame */}
            <div className="lg:col-span-7 relative">
              {/* Warm Cinema Backlight Behind Screen */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[28px] bg-gradient-to-r from-[#FF6A00]/28 via-[#D92B04]/22 to-[#FFB020]/25 blur-2xl opacity-75 pointer-events-none"
              />

              <Tilt3DCard
                maxTilt={5}
                perspective={1200}
                scaleOnHover={1.01}
                sheenColor="rgba(255, 176, 32, 0.14)"
                className="group relative rounded-[22px] sm:rounded-[26px] p-1.5 sm:p-2 bg-gradient-to-b from-[#2B1006] to-[#160703] border border-[#FF6A00]/35 hover:border-[#FF6A00] shadow-[0_26px_65px_rgba(36,10,3,0.28),0_0_38px_rgba(255,106,0,0.18)] hover:shadow-[0_30px_75px_rgba(36,10,3,0.34),0_0_58px_rgba(255,106,0,0.38)] transition-all duration-500"
              >
                <DepthLayer depth={16}>
                  <div className="relative rounded-[16px] sm:rounded-[20px] overflow-hidden bg-[#120703] aspect-[16/9]">
                    {/* Continuous 2-Slide Horizontal Track */}
                    <motion.div
                      animate={{ x: activeSlide === 0 ? '0%' : '-50%' }}
                      transition={{
                        duration: prefersReducedMotion ? 0.25 : 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex w-[200%] h-full will-change-transform"
                    >
                      {ottSlides.map((slide) => (
                        <div
                          key={slide.src}
                          className="w-1/2 h-full flex-shrink-0 flex items-center justify-center overflow-hidden"
                        >
                          <motion.img
                            src={slide.webpSrc || slide.src}
                            alt={slide.alt}
                            width={slide.width}
                            height={slide.height}
                            loading="lazy"
                            decoding="async"
                            animate={
                              prefersReducedMotion
                                ? undefined
                                : { scale: [1, 1.03, 1] }
                            }
                            transition={
                              prefersReducedMotion
                                ? undefined
                                : { duration: 10, repeat: Infinity, ease: 'easeInOut' }
                            }
                            className="w-full h-full object-contain select-none"
                          />
                        </div>
                      ))}
                    </motion.div>

                    {/* Prev / Next Navigation Controls on Hover */}
                    <button
                      type="button"
                      onClick={() => stepSlide(-1)}
                      aria-label="Previous OTT slide"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-[#FF6A00] text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300 backdrop-blur-sm"
                    >
                      <FiChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSlide(1)}
                      aria-label="Next OTT slide"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/55 hover:bg-[#FF6A00] text-white border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 focus:opacity-100 transition-all duration-300 backdrop-blur-sm"
                    >
                      <FiChevronRight size={18} />
                    </button>
                  </div>
                </DepthLayer>
              </Tilt3DCard>

              {/* Interactive Slide Dots Below Screen */}
              <div className="flex items-center justify-center gap-2 mt-4">
                {ottSlides.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${slide.label}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeSlide
                        ? 'w-7 bg-[#FF6A00] shadow-[0_0_10px_rgba(255,106,0,0.5)]'
                        : 'w-2 bg-[#240A03]/25 hover:bg-[#240A03]/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MovieOttIntegration;
