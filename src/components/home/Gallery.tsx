import { MapPin, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '@/data/community';

export function Gallery() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 border border-purple-300 dark:border-purple-500/35 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          Field Chronicles
        </span>
        <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white uppercase">
          HUMANITARIAN <span className="text-royal-gradient">ACTION GALLERY</span>
        </h2>
        <p className="mt-2 text-slate-600 dark:text-purple-200/75 text-sm sm:text-base">
          Documented moments from our recent winter blanket distributions, tree plantations, and
          lakeside cleanups.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {GALLERY_ITEMS.map((item) => (
          <div
            key={item.title}
            className="group relative h-72 rounded-2xl overflow-hidden border border-purple-300/70 dark:border-purple-500/35 shadow-lg"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120424]/95 via-[#120424]/40 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-fuchsia-600/80 text-white border border-amber-300/40 mb-2">
                {item.impact}
              </span>
              <h3 className="font-serif-display text-lg font-bold leading-snug text-white group-hover:text-amber-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-xs text-purple-200/85 flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{item.location}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
