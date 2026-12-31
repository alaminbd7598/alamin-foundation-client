import { CalendarCheck, HeartHandshake, ShieldCheck, Sparkles, Users } from 'lucide-react';

const FEATURES = [
  {
    icon: HeartHandshake,
    title: 'Grassroots Campaign Launch',
    text: 'Launch winter relief, lake cleanups, or food drives in your locality within minutes with structured scheduling.',
  },
  {
    icon: Users,
    title: 'Instant Volunteer Roster',
    text: 'Join or leave upcoming community initiatives with one click and see who else is coming.',
  },
  {
    icon: ShieldCheck,
    title: 'Protected Organizer Suite',
    text: 'Update schedules, refine descriptions, or manage your created events safely with JWT-verified creator ownership.',
  },
  {
    icon: CalendarCheck,
    title: 'Future-Verified Discovery',
    text: 'Automated chronological filtering ensures expired drives are hidden so volunteers always see active upcoming causes.',
  },
];

export function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-purple-100 dark:bg-purple-950/80 border border-purple-300 dark:border-purple-500/35 text-xs font-bold uppercase tracking-[0.18em] text-fuchsia-600 dark:text-amber-300">
          <Sparkles className="w-3.5 h-3.5" />
          Platform Features
        </span>
        <h2 className="mt-3 font-serif-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white uppercase">
          ENGINEERED FOR <span className="text-royal-gradient">COMMUNITY ACTION</span>
        </h2>
        <p className="mt-3 text-slate-600 dark:text-purple-200/75 text-sm sm:text-base">
          A streamlined ecosystem connecting compassionate organizers with volunteers across Mirpur
          and every neighborhood in Dhaka.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="card-3d-tilt p-6 rounded-2xl bg-white dark:bg-[#16082E]/90 border border-purple-200/80 dark:border-purple-500/30 shadow-md"
          >
            <div className="w-12 h-12 rounded-xl btn-luxury-primary flex items-center justify-center text-white mb-5">
              <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-serif-display text-lg font-bold text-slate-900 dark:text-white">
              {title}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75 leading-relaxed">
              {text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
