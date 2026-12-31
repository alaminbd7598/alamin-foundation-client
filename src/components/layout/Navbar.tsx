'use client';

import { Calendar, HeartHandshake, LogIn, LogOut, Moon, Settings, Sun } from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Avatar } from '@/components/ui/Photo';
import { useToast } from '@/context/ToastContext';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from '@/hooks/useTheme';
import { PRIVATE_LINKS } from './nav-links';
import { ProfileSettings } from './ProfileSettings';

const BRAND_SUBTITLE = 'SOCIAL DEVELOPMENT PLATFORM';
const menuItemStyle =
  'w-full flex items-center gap-3 px-4 py-3 sm:py-2.5 text-sm font-medium text-slate-700 dark:text-purple-100 hover:bg-purple-50 dark:hover:bg-purple-900/40 hover:text-fuchsia-600 dark:hover:text-fuchsia-300 transition-colors cursor-pointer';

export function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { user, loading, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const closeOutside = (event: MouseEvent) => {
      if (!dropdownRef.current?.contains(event.target as Node)) setDropdownOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    try {
      await logout();
      showToast('Logged out successfully. See you at the next community event!', 'info');
      router.push('/');
      router.refresh();
    } catch (error) {
      showToast((error as Error).message, 'error');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-purple-200/70 dark:border-purple-500/20 bg-[#FAF7FF]/90 dark:bg-[#0D041A]/90 backdrop-blur-xl transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="inline-flex items-center gap-2 sm:gap-3.5 group min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl btn-luxury-primary flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform duration-200 shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div className="inline-flex flex-col min-w-0">
              <span className="font-serif-display text-sm sm:text-xl font-extrabold tracking-normal sm:tracking-wide text-slate-900 dark:text-white block leading-none uppercase whitespace-nowrap">
                AL AMIN <span className="text-royal-gradient">FOUNDATION</span>
              </span>
              <span
                aria-label={BRAND_SUBTITLE}
                className="w-full flex items-center justify-between text-[8px] sm:text-[10.5px] font-bold uppercase text-purple-700 dark:text-purple-300/90 mt-1 leading-none whitespace-nowrap"
              >
                {BRAND_SUBTITLE.split('').map((char, idx) => (
                  <span key={idx}>{char === ' ' ? '\u00A0' : char}</span>
                ))}
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-2" aria-label="Main navigation">
            <Link
              href="/upcoming-events"
              aria-current={pathname === '/upcoming-events' ? 'page' : undefined}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-[0.14em] transition-all flex items-center gap-2 ${
                pathname === '/upcoming-events'
                  ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-900 dark:text-fuchsia-300 border border-purple-300 dark:border-purple-500/40 shadow-sm'
                  : 'text-slate-700 dark:text-purple-200/90 hover:text-purple-900 dark:hover:text-white hover:bg-purple-100/60 dark:hover:bg-purple-900/30'
              }`}
            >
              <Calendar className="w-4 h-4 text-fuchsia-500 dark:text-fuchsia-400" />
              Upcoming Events
            </Link>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-full border border-purple-200 dark:border-purple-500/30 bg-white/80 dark:bg-[#170930]/90 flex items-center justify-center text-purple-700 dark:text-purple-200 hover:border-fuchsia-400 transition-colors cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {loading ? (
              <div className="skeleton w-10 h-10 rounded-full bg-purple-200/60 dark:bg-purple-900/40" />
            ) : !user ? (
              <Link
                href="/login"
                className="px-4 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white btn-luxury-primary flex items-center gap-2"
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            ) : (
              <div className="flex items-center gap-2.5">
                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-label={`Account menu of ${user.name}`}
                    aria-expanded={dropdownOpen}
                    className="group relative flex items-center rounded-full p-0.5 border-2 border-fuchsia-500/70 hover:border-fuchsia-400 transition-all cursor-pointer shadow-md"
                  >
                    <Avatar src={user.photoURL} name={user.name} className="w-9 h-9 rounded-full" />
                    {!dropdownOpen && (
                      <span className="pointer-events-none absolute -bottom-9 right-0 whitespace-nowrap rounded-lg bg-[#1A0933] px-2.5 py-1 text-xs font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-lg z-50 border border-purple-500/30">
                        {user.name}
                      </span>
                    )}
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 mt-3 w-64 rounded-2xl bg-white dark:bg-[#16082E] border border-purple-200 dark:border-purple-500/35 shadow-2xl py-2 z-50">
                      <div className="px-4 py-3 border-b border-purple-100 dark:border-purple-500/20">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-purple-300/70 truncate mt-0.5">
                          {user.email}
                        </p>
                      </div>
                      <div className="py-1.5">
                        {PRIVATE_LINKS.map(({ href, label, icon: Icon }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={() => setDropdownOpen(false)}
                            className={menuItemStyle}
                          >
                            <Icon className="w-4 h-4 text-fuchsia-500 dark:text-fuchsia-400" />
                            {label}
                          </Link>
                        ))}
                        <button
                          type="button"
                          onClick={() => {
                            setDropdownOpen(false);
                            setSettingsOpen(true);
                          }}
                          className={menuItemStyle}
                        >
                          <Settings className="w-4 h-4 text-fuchsia-500 dark:text-fuchsia-400" />
                          Profile Settings
                        </button>
                      </div>
                      <div className="border-t border-purple-100 dark:border-purple-500/20 pt-1.5 sm:hidden">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          Logout
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider border border-purple-200 dark:border-purple-500/30 bg-white/80 dark:bg-[#1A0936] text-slate-700 dark:text-purple-200 hover:border-rose-400 hover:text-rose-600 dark:hover:text-rose-300 transition-all cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {settingsOpen && user && (
        <ProfileSettings user={user} onClose={() => setSettingsOpen(false)} />
      )}
    </>
  );
}
