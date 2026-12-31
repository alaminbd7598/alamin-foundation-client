'use client';

import { MapPin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HERO_ACTIVITIES } from '@/data/community';

export function ActivitySlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentActivity = HERO_ACTIVITIES[activeSlide];

  useEffect(() => {
    const timer = setInterval(
      () => setActiveSlide((prev) => (prev + 1) % HERO_ACTIVITIES.length),
      4000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="lg:col-span-5 perspective-container relative">
      <div className="card-3d-tilt relative rounded-2xl overflow-hidden border border-purple-300 dark:border-purple-500/40 bg-[#15072C] shadow-2xl">
        <img
          key={currentActivity.image}
          src={currentActivity.image}
          alt={currentActivity.title}
          className="w-full h-64 sm:h-72 object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#100322] via-[#100322]/40 to-transparent" />

        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-fuchsia-600/95 text-white border border-amber-300/40 shadow-sm">
            {currentActivity.type}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h2 className="font-serif-display text-lg sm:text-xl font-bold leading-snug text-white line-clamp-2">
            {currentActivity.title}
          </h2>
          <div className="mt-2 flex items-center justify-between text-xs text-purple-200/90">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              {currentActivity.location}
            </span>
            <div className="flex items-center gap-1.5">
              {HERO_ACTIVITIES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`View activity slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx
                      ? 'w-6 bg-amber-400'
                      : 'w-2 bg-purple-400/50 hover:bg-purple-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
