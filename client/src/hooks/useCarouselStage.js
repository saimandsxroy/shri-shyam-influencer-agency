import { useRef, useState, useEffect, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';

/**
 * Tracks responsive mobile viewport width against a configurable breakpoint.
 */
export function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < breakpoint);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [breakpoint]);

  return isMobile;
}

/**
 * Drives a smooth, visibility-aware requestAnimationFrame glide loop
 * with hover slow-down and click-to-focus snapping for 3D carousel stages.
 */
export function useContinuousGlide({
  wrapLength = null,
  snapThreshold = 0.01,
  snapSpeed = 6,
  activeSpeed = 0.24,
  hoverSpeed = 0.04,
  threshold = 0.08,
} = {}) {
  const [position, setPosition] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const hoveredRef = useRef(false);
  const targetRef = useRef(null);
  const { ref: sectionRef, inView } = useInView({ threshold });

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

      setPosition((prev) => {
        if (targetRef.current !== null) {
          const diff = targetRef.current - prev;
          if (Math.abs(diff) < snapThreshold) {
            const target = targetRef.current;
            targetRef.current = null;
            return wrapLength ? ((target % wrapLength) + wrapLength) % wrapLength : target;
          }
          return prev + diff * Math.min(1, dt * snapSpeed);
        }

        const speed = hoveredRef.current ? hoverSpeed : activeSpeed;
        const next = prev + dt * speed;
        return wrapLength ? next % wrapLength : next;
      });

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(animId);
  }, [inView, wrapLength, snapThreshold, snapSpeed, activeSpeed, hoverSpeed]);

  const setTarget = useCallback((targetValue) => {
    targetRef.current = targetValue;
  }, []);

  const getInteractiveCardProps = useCallback(
    (idx, onSelect, ariaLabel) => ({
      role: 'button',
      tabIndex: 0,
      'aria-label': ariaLabel,
      onMouseEnter: () => {
        setHoveredIdx(idx);
        hoveredRef.current = true;
      },
      onMouseLeave: () => {
        setHoveredIdx(null);
        hoveredRef.current = false;
      },
      onClick: () => onSelect(idx),
      onKeyDown: (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(idx);
        }
      },
    }),
    []
  );

  return {
    sectionRef,
    position,
    hoveredIdx,
    setTarget,
    getInteractiveCardProps,
  };
}
