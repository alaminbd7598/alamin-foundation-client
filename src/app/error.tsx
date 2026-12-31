'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <h1 className="font-serif-display text-3xl font-extrabold text-slate-900 dark:text-white uppercase">
        Something went wrong
      </h1>
      <p className="mt-2 text-sm text-slate-600 dark:text-purple-200/75">
        We could not load this page. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 px-7 py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary cursor-pointer"
      >
        Try Again
      </button>
    </div>
  );
}
