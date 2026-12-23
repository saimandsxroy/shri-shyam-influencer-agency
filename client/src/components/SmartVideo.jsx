import { useRef, useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

export const getVideoPoster = (src) => {
  if (!src) return undefined;
  return `/posters/${src.replace(/^\//, '').replace(/\.[^.]+$/, '.webp')}`;
};

/**
 * Viewport-aware video player that waits until post-load idle + viewport
 * entry before fetching video streams, protecting initial LCP & bandwidth.
 */
const SmartVideo = ({
  src,
  poster,
  className = '',
  threshold = 0.08,
  title,
}) => {
  const videoRef = useRef(null);
  const [canAttach, setCanAttach] = useState(false);
  const [hasPoster, setHasPoster] = useState(false);
  const [hasAttached, setHasAttached] = useState(false);
  const { ref: inViewRef, inView } = useInView({
    threshold,
    rootMargin: '80px 140px',
  });

  const resolvedPoster = poster || getVideoPoster(src);

  const setRefs = (node) => {
    videoRef.current = node;
    inViewRef(node);
  };

  useEffect(() => {
    let timerId;
    let idleId;

    const scheduleAttach = () => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(() => setCanAttach(true), { timeout: 900 });
      } else {
        timerId = setTimeout(() => setCanAttach(true), 250);
      }
    };

    if (typeof document === 'undefined' || document.readyState === 'complete') {
      scheduleAttach();
    } else {
      window.addEventListener('load', scheduleAttach, { once: true });
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('load', scheduleAttach);
        if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId);
      }
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  useEffect(() => {
    if (inView && !hasPoster) {
      setHasPoster(true);
    }
    if (canAttach && inView && !hasAttached) {
      setHasAttached(true);
    }
  }, [canAttach, inView, hasPoster, hasAttached]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasAttached) return;

    const syncPlayback = () => {
      if (inView && !document.hidden) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    syncPlayback();
    document.addEventListener('visibilitychange', syncPlayback);
    return () => document.removeEventListener('visibilitychange', syncPlayback);
  }, [inView, hasAttached]);

  return (
    <video
      ref={setRefs}
      src={hasAttached ? src : undefined}
      poster={hasPoster ? resolvedPoster : undefined}
      title={title}
      muted
      loop
      playsInline
      preload={hasAttached ? 'metadata' : 'none'}
      className={className}
    />
  );
};

export default SmartVideo;
