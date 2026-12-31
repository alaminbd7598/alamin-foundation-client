import type { LucideIcon } from 'lucide-react';

export const inputStyle =
  'w-full pl-10 pr-4 py-3 rounded-xl bg-purple-50/50 dark:bg-[#0E041D] border border-purple-200 dark:border-purple-500/35 text-base sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-purple-300/45 focus:outline-none focus:border-fuchsia-500 aria-invalid:border-rose-500 transition-colors';

interface FieldProps {
  id: string;
  label: string;
  icon: LucideIcon;
  error?: string;
  children: React.ReactNode;
}

// Label, icon and error message around any input, select or textarea.
export function Field({ id, label, icon: Icon, error, children }: FieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-purple-200 mb-1.5"
      >
        {label}
      </label>
      <div className="relative">
        <Icon className="w-4 h-4 text-fuchsia-500 dark:text-amber-400 absolute left-3.5 top-4 pointer-events-none" />
        {children}
      </div>
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export function fieldProps(id: string, error?: string) {
  return {
    id,
    className: inputStyle,
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
  };
}
