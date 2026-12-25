import { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Interactive CSS 3D tilt container with cursor-following specular sheen.
 * Automatically disables pointer tilt on touch devices and prefers-reduced-motion.
 */
const Tilt3DCard = ({
  children,
  className = '',
  maxTilt = 7,
  perspective = 1000,
  scaleOnHover = 1.015,
  sheenColor = 'rgba(255, 255, 255, 0.14)',
  glare = true,
  onClick,
  ...rest
}) => {
  const cardRef = useRef(null);
  const [enabled, setEnabled] = useState(true);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24, mass: 0.6 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24, mass: 0.6 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%']);
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%']);
  // Always invoke hooks unconditionally before any early returns or conditional JSX
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, ${sheenColor}, transparent 60%)`
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (coarsePointer || reducedMotion) {
      setEnabled(false);
    }
  }, []);

  const handleMouseMove = (e) => {
    if (!enabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (enabled) setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: `${perspective}px` }} className="h-full">
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        style={{
          transformStyle: 'preserve-3d',
          rotateX: enabled ? rotateX : 0,
          rotateY: enabled ? rotateY : 0,
        }}
        whileHover={enabled ? { scale: scaleOnHover } : undefined}
        transition={{ scale: { duration: 0.25, ease: 'easeOut' } }}
        className={`relative will-change-transform ${className}`}
        {...rest}
      >
        {children}

        {glare && enabled && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
            style={{
              opacity: hovered ? 1 : 0,
              background: glareBackground,
              transform: 'translateZ(1px)',
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

/**
 * Elevates child UI elements along the Z axis inside a Tilt3DCard.
 */
export const DepthLayer = ({ children, depth = 24, className = '' }) => (
  <div
    className={className}
    style={{
      transform: `translateZ(${depth}px)`,
      transformStyle: 'preserve-3d',
    }}
  >
    {children}
  </div>
);

export default Tilt3DCard;
