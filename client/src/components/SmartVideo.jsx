import { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import videoVariants from '../data/videoVariants.json';

export const getVideoPoster = (src) => {
  if (!src) return undefined;
  return videoVariants[src]?.poster || `/posters/${src.replace(/^\//, '').replace(/\.[^.]+$/, '.webp')}`;
};

let cachedMediaCaps = null;
function detectClientMediaCaps() {
  if (typeof window === 'undefined') {
    return { ready: false, isMobile: false, skipVideo: false, supportsVp9: false };
  }
  const isMobile = window.matchMedia?.('(max-width: 767px)').matches ?? window.innerWidth < 768;
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const saveData = typeof navigator !== 'undefined' && navigator.connection?.saveData === true;
  if (!cachedMediaCaps) {
    let supportsVp9 = false;
    try {
      const testVid = document.createElement('video');
      supportsVp9 = testVid.canPlayType('video/webm; codecs="vp9"') === 'probably';
    } catch {
      supportsVp9 = false;
    }
    cachedMediaCaps = { supportsVp9 };
  }
  return {
    ready: true,
    isMobile,
    skipVideo: reducedMotion || saveData,
    supportsVp9: cachedMediaCaps.supportsVp9,
  };
}

function selectVariantUrl(src, variant, caps) {
  const entry = videoVariants[src];
  if (!entry) return src;
  if (caps.isMobile) {
    return entry.mobileMp4 || entry.desktopMp4 || src;
  }
  if (variant === 'stage' && entry.stageMp4) {
    return entry.stageMp4;
  }
  if (caps.supportsVp9 && entry.desktopWebm) {
    return entry.desktopWebm;
  }
  return entry.desktopMp4 || src;
}

/**
 * Viewport-aware, device-adaptive video player.
 * Renders a lightweight WebP poster immediately, selects a single mobile or
 * desktop FastStart clip on the client (never downloading both), crossfades
 * smoothly once playback begins, and pauses cleanly when offscreen or hidden.
 */
const SmartVideo = ({
  src,
  poster,
  variant = 'hero',
  priority = false,
  className = '',
  threshold = 0.05,
  title,
}) => {
  const videoRef = useRef(null);
  const [caps, setCaps] = useState({ ready: false, isMobile: false, skipVideo: false, supportsVp9: false });
  const [canAttach, setCanAttach] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const { ref: inViewRef, inView } = useInView({
    threshold,
    rootMargin: priority ? '60px 20px' : '120px 40px',
  });

  const resolvedPoster = poster || getVideoPoster(src);
  const resolvedSrc = caps.ready && !caps.skipVideo ? selectVariantUrl(src, variant, caps) : undefined;

  useEffect(() => {
    const updateCaps = () => setCaps(detectClientMediaCaps());
    updateCaps();
    window.addEventListener('resize', updateCaps, { passive: true });
    return () => window.removeEventListener('resize', updateCaps);
  }, []);

  useEffect(() => {
    if (!caps.ready || caps.skipVideo) return;
    if (priority) {
      // Stagger slightly past initial hero frame so portrait LCP paints first, then start FastStart preview fast
      const rafId = window.requestAnimationFrame(() => {
        setCanAttach(true);
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    let idleId;
    let timerId;
    const activate = () => setCanAttach(true);
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(activate, { timeout: 600 });
    } else {
      timerId = setTimeout(activate, 150);
    }
    return () => {
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      if (timerId) clearTimeout(timerId);
    };
  }, [caps.ready, caps.skipVideo, priority]);

  const shouldAttach = Boolean(canAttach && inView && resolvedSrc && !hasError);

  useEffect(() => {
    setIsReady(false);
    setHasError(false);
  }, [resolvedSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldAttach) return;

    const syncPlayback = () => {
      if (inView && !document.hidden) {
        if (video.readyState >= 2) setIsReady(true);
        video.play().catch(() => {
          // Keep crisp poster visible cleanly if autoplay is blocked by browser battery/data policy
        });
      } else {
        video.pause();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [inView, shouldAttach, resolvedSrc]);

  return (
    <div ref={inViewRef} className="relative w-full h-full overflow-hidden bg-[#240A03]">
      {resolvedPoster && (inView || canAttach) && (
        <img
          src={resolvedPoster}
          alt=""
          aria-hidden="true"
          width="320"
          height="568"
          loading={priority ? 'eager' : 'lazy'}
          fetchpriority="low"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none select-none transition-opacity duration-300 ${
            isReady && !hasError ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}
      {!caps.skipVideo && (
        <video
          ref={videoRef}
          src={shouldAttach ? resolvedSrc : undefined}
          poster={shouldAttach ? resolvedPoster : undefined}
          title={title}
          autoPlay={shouldAttach}
          muted
          loop
          playsInline
          preload={shouldAttach ? 'auto' : 'none'}
          onLoadedData={() => setIsReady(true)}
          onPlaying={() => setIsReady(true)}
          onError={() => {
            setHasError(true);
            setIsReady(false);
          }}
          className={`${className} transition-opacity duration-300 ${
            isReady && !hasError ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
};

export default SmartVideo;
