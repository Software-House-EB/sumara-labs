import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

// Our own showreel (16:9). The video has its own title cards in the top corners
// and captions at the bottom centre, so the controls sit in the bottom corners.
const SOURCES = [{ src: '/videos/showreel.mp4', type: 'video/mp4' }];

export default function ShowreelSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const { t, lang } = useLanguage();

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section className="px-2 sm:px-4 md:px-8 xl:px-10 pb-10 lg:pb-16 bg-white">
      <div className="mx-auto w-full max-w-[1440px]">
        <div
          onClick={togglePlay}
          className="relative z-10 flex w-full cursor-pointer justify-center overflow-hidden rounded-[10px] md:rounded-[16px] aspect-video bg-zinc-100 group"
        >
          {/* Looping showreel video */}
          <video
            ref={videoRef}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            poster="/videos/showreel-poster.jpg"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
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
