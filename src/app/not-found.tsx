import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="font-serif-display text-7xl font-extrabold text-royal-gradient">404</p>
      <h1 className="mt-4 font-serif-display text-3xl font-extrabold text-slate-900 dark:text-white uppercase">
        Page not found
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75">
        This page does not exist. The upcoming events are a good place to go next.
      </p>
      <Link
        href="/upcoming-events"
        className="inline-block mt-6 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary"
      >
        Browse Upcoming Events
      </Link>
    </div>
  );
}
