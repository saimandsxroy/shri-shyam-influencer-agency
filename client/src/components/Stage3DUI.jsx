import { motion } from 'framer-motion';

/**
 * Multi-layered dynamic warm flame & peach aurora backdrop used by 3D stage sections.
 */
export const AuroraBackdrop = ({
  accentColor,
  primaryPos = '20% 25%',
  primaryAlpha = 0.14,
  primaryStop = '70%',
  secondaryPos = '80% 75%',
  secondaryAlpha = 0.11,
  secondaryStop = '70%',
  centerPos = '50% 55%',
  centerAlpha = '16',
  centerStop = '70%',
}) => (
  <div
    aria-hidden="true"
    className="absolute inset-0 pointer-events-none transition-all duration-700"
    style={{
      background: `radial-gradient(ellipse 60% 50% at ${primaryPos}, rgba(255, 106, 0, ${primaryAlpha}), transparent ${primaryStop}), radial-gradient(ellipse 55% 45% at ${secondaryPos}, rgba(217, 43, 4, ${secondaryAlpha}), transparent ${secondaryStop}), radial-gradient(ellipse 50% 45% at ${centerPos}, ${accentColor}${centerAlpha}, transparent ${centerStop})`,
    }}
  />
);

/**
 * Shared animated section eyebrow, title, and optional subtitle.
 */
export const SectionHeader = ({
  eyebrow,
  eyebrowClassName = 'font-label text-[12px] text-[#D92B04] tracking-[0.18em] mb-4 block font-bold',
  title,
  titleClassName = 'text-[36px] sm:text-[44px] lg:text-[50px] font-semibold tracking-tight leading-[1.1] text-[#240A03]',
  titleY = 20,
  titleDuration,
  subtitle,
  subtitleClassName = 'text-[16px] text-[#5A2C1B]',
  wrapperClassName = 'text-center mb-12 lg:mb-16',
}) => (
  <div className={wrapperClassName}>
    <motion.span
      initial={{ opacity: 0.92 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 'some' }}
      className={eyebrowClassName}
    >
      {eyebrow}
    </motion.span>

    <motion.h2
      initial={{ opacity: 0.92, y: titleY }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={titleDuration ? { delay: 0.06, duration: titleDuration } : { delay: 0.06 }}
      className={titleClassName}
    >
      {title}
    </motion.h2>

    {subtitle && (
      <motion.p
        initial={{ opacity: 0.92 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ delay: 0.1 }}
        className={subtitleClassName}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

/**
 * Top luminous gradient edge bar with optional soft radial ambient glow.
 */
export const TopLuminousAccent = ({
  barBackground,
  barClassName = 'absolute top-0 left-0 right-0 h-[2.5px]',
  glowColor,
  glowHeightClass = 'h-24',
  glowOpacityClass = 'opacity-75',
}) => (
  <>
    <div aria-hidden="true" className={barClassName} style={{ background: barBackground }} />
    {glowColor && (
      <div
        aria-hidden="true"
        className={`absolute inset-x-0 top-0 ${glowHeightClass} pointer-events-none ${glowOpacityClass}`}
        style={{
          background: `radial-gradient(ellipse 70% 80% at 50% 0%, ${glowColor}, transparent 75%)`,
        }}
      />
    )}
  </>
);

/**
 * Interactive 3D-positioned frosted glass card wrapper for orbital/coverflow stages.
 */
export const Stage3DCardWrapper = ({
  interactionProps,
  transform,
  zIndex,
  opacity,
  isActive,
  cardClassName,
  activeBoxShadow,
  inactiveBoxShadow,
  barBackground,
  glowColor,
  glowHeightClass,
  glowOpacityClass,
  children,
}) => (
  <div
    {...interactionProps}
    className="absolute top-1/2 left-1/2 cursor-pointer focus:outline-none will-change-transform"
    style={{
      zIndex,
      opacity,
      transform,
      transformStyle: 'preserve-3d',
    }}
  >
    <div
      className={`relative bg-gradient-to-b from-white/95 to-[#FFF6EA]/95 backdrop-blur-xl border overflow-hidden ${cardClassName} ${
        isActive ? 'border-[#FF6A00]/55' : 'border-[#240A03]/10'
      }`}
      style={{
        boxShadow: isActive ? activeBoxShadow : inactiveBoxShadow,
      }}
    >
      <TopLuminousAccent
        barBackground={barBackground}
        glowColor={glowColor}
        glowHeightClass={glowHeightClass}
        glowOpacityClass={glowOpacityClass}
      />
      {children}
    </div>
  </div>
);
