import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

// Our own showreel (16:9, 60 fps). Source and render scripts live in the
// sumara-showreel project (scene2/). The controls sit in the bottom corners.
const SOURCES = [{ src: '/videos/showreel.mp4', type: 'video/mp4' }];

export default function ShowreelSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { t, lang } = useLanguage();

  // A pause chosen by the visitor wins over the automatic play on scroll
  const pausedByUser = useRef(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (isPlaying) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
    pausedByUser.current = isPlaying;
    setIsPlaying(!isPlaying);
  };

  // Pause while the video is off screen or the tab is hidden, resume when it is back
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let inView = false;
    const sync = () => {
      if (pausedByUser.current) return;
      const shouldPlay = inView && document.visibilityState === 'visible';
      if (shouldPlay && video.paused) video.play().then(() => setIsPlaying(true)).catch(() => {});
      if (!shouldPlay && !video.paused) {
        video.pause();
        setIsPlaying(false);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="pb-10 lg:pb-16 bg-white">
      {/* Slightly wider than the navbar and hero content */}
      <div className="section-container">
        <div
          onClick={togglePlay}
          className="relative z-10 -mx-2 sm:-mx-3 md:-mx-5 lg:-mx-6 xl:-mx-10 flex cursor-pointer justify-center overflow-hidden rounded-[10px] md:rounded-[16px] aspect-video bg-zinc-100 group"
        >
          {/* Looping showreel video */}
          <video
            ref={videoRef}
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster="/videos/showreel-poster.jpg"
            className="absolute inset-0 h-full w-full object-cover"
          >
            {SOURCES.map((source) => (
              <source key={source.src} {...source} />
            ))}
            Your browser does not support the video tag.
          </video>

          {/* Label & sound control */}
          <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between z-20 pointer-events-none">
            <span className="hidden lg:inline-block px-4 py-1.5 rounded-md text-xs font-mono font-medium text-white bg-black/40 backdrop-blur-md border border-white/10">
              {italicize(t.showreel.badge, lang)}
            </span>

            <button
              onClick={toggleMute}
              className="pointer-events-auto ml-auto w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white transition-all"
              aria-label={lang === 'en' ? 'Toggle sound' : 'Nyalakan atau matikan suara'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Center Play/Pause indicator on hover */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
              {isPlaying ? <Pause className="w-7 h-7" /> : <Play className="w-7 h-7 ml-1" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
