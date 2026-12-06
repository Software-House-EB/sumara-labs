import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

// Our own showreel (16:9, 60 fps). Source and render scripts live in the
// sumara-showreel project (scene3/, render3.mjs + audio3.py). The controls sit in the bottom corners.
const SOURCES = [{ src: '/videos/showreel.mp4', type: 'video/mp4' }];

export default function ShowreelSection() {
  const videoRef = useRef(null);
  const boxRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const { t, lang } = useLanguage();

  // A pause chosen by the visitor wins over the automatic play on scroll
  const pausedByUser = useRef(false);
  // A mute chosen by the visitor wins over the automatic sound
  const mutedByUser = useRef(false);
  // Browsers block sound until the visitor interacts with the page. While that
  // is the case the video plays muted and the sound starts on the first gesture.
  const soundBlocked = useRef(false);
  const stopWaiting = useRef(() => {});

  const applyMuted = (muted) => {
    const video = videoRef.current;
    if (video) video.muted = muted;
    setIsMuted(muted);
  };

  const unblockSound = () => {
    stopWaiting.current();
    soundBlocked.current = false;
    if (!mutedByUser.current) applyMuted(false);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    // First click on a video that plays muted only because sound was blocked: turn the sound on
    if (soundBlocked.current && !video.paused) {
      unblockSound();
      return;
    }
    if (isPlaying) {
      video.pause();
    } else {
      video.muted = mutedByUser.current;
      setIsMuted(video.muted);
      video.play().catch(() => {});
    }
    pausedByUser.current = isPlaying;
    setIsPlaying(!isPlaying);
  };

  // Play with sound while the video is on screen; pause and mute when it leaves
  // the screen or the tab is hidden
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;
    let inView = false;

    const GESTURES = ['pointerdown', 'keydown', 'touchstart'];
    const onGesture = (e) => {
      // Clicks on the video itself are handled by togglePlay / toggleMute
      if (boxRef.current && boxRef.current.contains(e.target)) return;
      if (inView && !video.paused) unblockSound();
    };
    stopWaiting.current = () => GESTURES.forEach((g) => window.removeEventListener(g, onGesture, true));
    const waitForGesture = () => GESTURES.forEach((g) => window.addEventListener(g, onGesture, { capture: true, passive: true }));

    const playWithSound = () => {
      const wantSound = !mutedByUser.current;
      video.muted = !wantSound;
      video.play()
        .then(() => {
          setIsPlaying(true);
          setIsMuted(video.muted);
          if (wantSound) {
            soundBlocked.current = false;
            stopWaiting.current();
          }
        })
        .catch(() => {
          if (!wantSound) return;
          // Sound not allowed yet: play muted and wait for the first interaction
          video.muted = true;
          setIsMuted(true);
          soundBlocked.current = true;
          stopWaiting.current();
          waitForGesture();
          video.play().then(() => setIsPlaying(true)).catch(() => {});
        });
    };

    const sync = () => {
      const shouldPlay = inView && document.visibilityState === 'visible';
      if (!shouldPlay) {
        if (!video.paused) {
          video.pause();
          setIsPlaying(false);
        }
        video.muted = true;
        setIsMuted(true);
        return;
      }
      if (!pausedByUser.current && video.paused) playWithSound();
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
      stopWaiting.current();
    };
  }, []);

  const toggleMute = (e) => {
    e.stopPropagation();
    const muted = !isMuted;
    mutedByUser.current = muted;
    if (!muted) {
      soundBlocked.current = false;
      stopWaiting.current();
    }
    applyMuted(muted);
  };

  return (
    <section className="pb-10 lg:pb-16 bg-white">
      {/* Slightly wider than the navbar and hero content */}
      <div className="section-container">
        <div
          ref={boxRef}
          onClick={togglePlay}
          className="relative z-10 -mx-2 sm:-mx-3 md:-mx-5 lg:-mx-6 xl:-mx-10 flex cursor-pointer justify-center overflow-hidden rounded-[10px] md:rounded-[16px] aspect-video bg-zinc-100 group"
        >
          {/* Looping showreel video */}
          <video
            ref={videoRef}
            loop
            muted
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
