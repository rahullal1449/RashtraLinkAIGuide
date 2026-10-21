import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MapPin,
  Sparkles,
  Camera
} from 'lucide-react';
import { STATE_GALLERIES } from '../../data/stateGalleries';

export const StateCarousel = ({ state, destinations = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const timerRef = useRef(null);

  // Retrieve curated photos for this state or construct from destinations/banner
  const curated = STATE_GALLERIES[state.slug] || [];

  const slides = curated.length > 0
    ? curated
    : [
        {
          title: `${state.name} Capital — ${state.capital}`,
          caption: state.overview || `Administrative capital and premier cultural hub of ${state.name}.`,
          imageUrl: state.bannerImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80',
        },
        ...destinations.slice(0, 4).map((d) => ({
          title: d.name,
          caption: d.description || `Iconic landmark and heritage destination in ${state.name}.`,
          imageUrl: d.imageUrl || state.bannerImage || 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        })),
      ];

  const total = slides.length;

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  };

  useEffect(() => {
    if (isPlaying && total > 1) {
      timerRef.current = setInterval(() => {
        nextSlide();
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIndex, total]);

  if (total === 0) return null;

  const current = slides[currentIndex];

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-xl bg-slate-950 text-white select-none group"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Background Images with crossfade */}
      <div className="relative h-80 sm:h-96 md:h-[440px] w-full overflow-hidden">
        {slides.map((item, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = state.bannerImage || 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80';
                }}
                className={`w-full h-full object-cover transform transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-105' : 'scale-100'
                }`}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/25" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/30" />
            </div>
          );
        })}
      </div>

      {/* Top Banner Controls & Badge */}
      <div className="absolute top-4 sm:top-6 left-4 sm:left-6 right-4 sm:right-6 z-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-saffron-600/90 text-white shadow-md backdrop-blur-md flex items-center space-x-1.5 border border-saffron-400/30">
            <Camera className="w-3.5 h-3.5" />
            <span>{state.name} Visual Gallery</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 backdrop-blur-md text-white border border-white/20">
            {currentIndex + 1} of {total} Perspectives
          </span>
        </div>

        {/* Play / Pause Toggle */}
        <button
          onClick={() => setIsPlaying((p) => !p)}
          className="p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 transition-all"
          title={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Bottom Title & Description Overlay */}
      <div className="absolute bottom-5 sm:bottom-6 left-5 sm:left-6 right-5 sm:right-6 z-20 space-y-1.5">
        <div className="flex items-center space-x-2 text-xs text-saffron-400 font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5" />
          <span>{state.name}</span>
        </div>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white drop-shadow-md leading-tight">
          {current.title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-200 max-w-2xl line-clamp-2 leading-relaxed drop-shadow">
          {current.caption}
        </p>

        {/* Slide navigation dot indicators */}
        <div className="flex items-center space-x-1.5 pt-2">
          {slides.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                dotIdx === currentIndex ? 'w-7 bg-saffron-500' : 'w-2 bg-white/50 hover:bg-white'
              }`}
              title={`Go to slide ${dotIdx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Navigation Arrow Buttons */}
      {total > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white border border-white/20 transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 sm:p-2.5 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-md text-white border border-white/20 transition-all opacity-0 group-hover:opacity-100 transform hover:scale-110"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      )}
    </div>
  );
};
