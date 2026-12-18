import { useRef, useEffect } from 'react';
import { useInView } from 'react-intersection-observer';

/**
 * Viewport-aware video player that skips loading offscreen media and pauses
 * playback when scrolled out of view or when the browser tab is hidden.
 */
const SmartVideo = ({
  src,
  poster,
  className = '',
  threshold = 0.12,
  title,
}) => {
  const videoRef = useRef(null);
  const { ref: inViewRef, inView } = useInView({
    threshold,
    rootMargin: '200px 0px',
  });

  const setRefs = (node) => {
    videoRef.current = node;
    inViewRef(node);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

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
  }, [inView]);

  return (
    <video
      ref={setRefs}
      src={src}
      poster={poster}
      title={title}
      muted
      loop
      playsInline
      preload={inView ? 'metadata' : 'none'}
      className={className}
    />
  );
};

export default SmartVideo;
