import {useEffect, useState, type ReactNode} from 'react';
import {Link, useLocation} from 'react-router-dom';
import {Github, Linkedin, Mail, Menu, Moon, Sun, X} from 'lucide-react';
import {AnimatePresence, motion} from 'framer-motion';
import {siteConfig} from '../config/site';
import {useTheme} from '../lib/theme';

export function Layout({children}: {children: ReactNode}) {
  const location = useLocation();
  const {theme, resolvedTheme, setTheme, cycleTheme} = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isNavActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname === href || location.pathname.startsWith(`${href}/`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="font-display text-[17px] font-semibold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent)]"
          >
            {siteConfig.name}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[var(--muted)]"
          >
            {siteConfig.navLinks.map((link) => {
              const active = isNavActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[var(--ink)]' : 'hover:text-[var(--ink)]'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[var(--accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={cycleTheme}
              aria-label={`Switch to ${resolvedTheme === 'dark' ? 'light' : 'dark'} theme`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer"
            >
              {resolvedTheme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} />
              )}
            </button>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-hover)] whitespace-nowrap shrink-0"
            >
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-[var(--ink)] transition-colors hover:bg-[var(--surface)] cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile navigation"
              initial={{opacity: 0, y: -8}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -8}}
              transition={{duration: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="md:hidden border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 sm:px-6"
            >
              <div className="flex flex-col gap-1">
                {[{label: 'Home', href: '/'}, ...siteConfig.navLinks, {label: 'Contact', href: '/contact'}].map(
                  (link) => {
                    const active = isNavActive(link.href);
                    return (
                      <Link
                        key={link.href}
                        to={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                          active
                            ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                            : 'text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--ink)]'
                        }`}
                      >
                        {link.label}
                      </Link>
                    );
                  }
                )}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1.5">
              <p className="font-display text-sm font-semibold text-[var(--ink)]">
                {siteConfig.name}
              </p>
              <p className="text-sm text-[var(--muted)]">
                Full Stack Developer based between Arusha, Tanzania and Pune, India.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Send email to Ibrahim Shelukindo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
                >
                  <Mail className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
                >
                  <Github className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)]"
                >
                  <Linkedin className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </a>
              </div>

              <div
                role="group"
                aria-label="Theme preference"
                className="inline-flex items-center rounded-lg border border-[var(--border)] bg-[var(--surface)] p-0.5 text-xs font-medium"
              >
                {(['light', 'dark', 'system'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTheme(option)}
                    className={`rounded-md px-2.5 py-1 capitalize transition-colors cursor-pointer ${
                      theme === option
                        ? 'bg-[var(--accent-soft)] text-[var(--ink)]'
                        : 'text-[var(--muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {siteConfig.name}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
