import { useState, useEffect, startTransition } from 'react';

const publications = [
  {
    name: 'Forbes',
    logoSrc: '/media/forbes.png',
    webpSrc: '/media/forbes.webp',
    width: 347,
    height: 262,
    cardStyle: 'bg-gradient-to-b from-white to-[#FFF8EE]',
    imgClass: 'max-h-[48px] sm:max-h-[54px] w-auto object-contain scale-[1.22] mix-blend-multiply',
    articleUrl: null,
  },
  {
    name: 'ABP News',
    logoSrc: '/media/abp-news.png',
    webpSrc: '/media/abp-news.webp',
    width: 345,
    height: 310,
    cardStyle: 'bg-[#ea1c24]',
    imgClass: 'max-h-[68px] sm:max-h-[76px] w-auto object-contain',
    articleUrl: null,
  },
  {
    name: 'The Economic Times',
    logoSrc: '/media/economic-times.jpg',
    webpSrc: '/media/economic-times.webp',
    width: 322,
    height: 297,
    cardStyle: 'bg-[#eb2033]',
    imgClass: 'max-h-[64px] sm:max-h-[72px] w-auto object-contain',
    articleUrl: null,
  },
  {
    name: 'The Times of India',
    logoSrc: '/media/times-of-india.jpg',
    webpSrc: '/media/times-of-india.webp',
    width: 250,
    height: 217,
    cardStyle: 'bg-[#c80808]',
    imgClass: 'max-h-[66px] sm:max-h-[74px] w-auto object-contain rounded-lg',
    articleUrl: null,
  },
  {
    name: 'The Hindu',
    logoSrc: '/media/the-hindu.png',
    webpSrc: '/media/the-hindu.webp',
    width: 431,
    height: 222,
    cardStyle: 'bg-gradient-to-b from-white to-[#FFF8EE]',
    imgClass: 'max-h-[58px] sm:max-h-[64px] w-auto object-contain scale-[1.06] mix-blend-multiply',
    articleUrl: null,
  },
  {
    name: 'Press Trust of India',
    logoSrc: '/media/pti.png',
    webpSrc: '/media/pti.webp',
    width: 327,
    height: 245,
    cardStyle: 'bg-gradient-to-b from-white to-[#FFF8EE]',
    imgClass: 'max-h-[64px] sm:max-h-[70px] w-auto object-contain scale-[1.14] mix-blend-multiply',
    articleUrl: null,
  },
];

const marqueeItems = [...publications, ...publications, ...publications, ...publications];

const MediaLogoCard = ({ publication }) => {
  const cardClasses = [
    'group/card relative flex-shrink-0 w-[184px] sm:w-[214px] h-[84px] sm:h-[94px] rounded-2xl',
    publication.cardStyle,
    'border border-[#240A03]/10 shadow-[0_8px_22px_rgba(36,10,3,0.08)] px-4 py-2 flex items-center justify-center overflow-hidden',
    'transition-all duration-300 ease-out',
    'hover:scale-110 hover:border-[#FF6A00]/55 hover:shadow-[0_18px_36px_rgba(255,106,0,0.28)] hover:z-20',
  ].join(' ');

  const cardInner = (
    <>
      {/* Subtle glossy top edge highlight */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none rounded-2xl"
        style={{
          background:
            'linear-gradient(135deg, rgba(255,255,255,0.24) 0%, transparent 48%, rgba(36,10,3,0.04) 100%)',
        }}
      />
      <picture className="relative z-10 flex items-center justify-center">
        <source srcSet={publication.webpSrc} type="image/webp" />
        <img
          src={publication.logoSrc}
          alt={publication.name}
          width={publication.width}
          height={publication.height}
          loading="lazy"
          decoding="async"
          className={`${publication.imgClass} select-none`}
        />
      </picture>
    </>
  );

  if (publication.articleUrl) {
    return (
      <a
        href={publication.articleUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${publication.name} media coverage`}
        className={`${cardClasses} focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6A00]`}
      >
        {cardInner}
      </a>
    );
  }

  return (
    <div aria-label={publication.name} title={publication.name} className={cardClasses}>
      {cardInner}
    </div>
  );
};

const MediaPress = () => {
  const [loopReady, setLoopReady] = useState(false);
  useEffect(() => {
    startTransition(() => setLoopReady(true));
  }, []);
  const trackItems = loopReady ? marqueeItems : publications;

  return (
    <section
      id="media-press"
      style={{
        background: 'linear-gradient(180deg, #FFF3E2 0%, #FFE8CB 50%, #FFF3E2 100%)',
      }}
      className="relative py-7 sm:py-8 min-h-[260px] max-h-[300px] flex flex-col justify-center overflow-hidden border-t border-b border-[#240A03]/[0.08]"
    >
      {/* Subtle warm radial flame aura */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255, 106, 0, 0.11), transparent 72%)',
        }}
      />

      {/* Centered Editorial Heading */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center mb-3">
        <div className="inline-flex items-center gap-2.5 mb-1">
          <span className="w-6 h-px bg-[#D92B04]/45" aria-hidden="true" />
          <span className="font-label text-[10px] text-[#D92B04] font-bold tracking-[0.22em]">
            PRESS &amp; PUBLICATIONS
          </span>
          <span className="w-6 h-px bg-[#D92B04]/45" aria-hidden="true" />
        </div>
        <h2 className="text-[24px] sm:text-[28px] font-bold tracking-tight text-[#240A03] leading-tight">
          Media &amp;{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6A00] to-[#B81D06]">
            Press
          </span>
        </h2>
      </div>

      {/* Smooth Infinite Horizontal Marquee with True Alpha Edge Fades */}
      <div
        className="relative w-full overflow-hidden group"
        style={{
          maskImage: 'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 9%, black 91%, transparent 100%)',
        }}
      >
        <div
          className="flex items-center gap-5 sm:gap-7 py-4 w-max animate-marquee group-hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
          style={{ animationDuration: '34s' }}
        >
          {trackItems.map((publication, idx) => (
            <MediaLogoCard key={`${publication.name}-${idx}`} publication={publication} />
          ))}
        </div>
      </div>

      {/* Compact Action Pill */}
      <div className="relative z-10 text-center mt-1.5">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-white/75 backdrop-blur-sm border border-[#240A03]/10 font-label text-[10px] font-semibold tracking-[0.14em] text-[#5A2C1B] hover:text-[#D92B04] hover:border-[#FF6A00]/45 hover:bg-white shadow-sm transition-all duration-300"
        >
          Explore Media Coverage →
        </a>
      </div>
    </section>
  );
};

export default MediaPress;
