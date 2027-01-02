'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useId, useState } from 'react';
import { Menu, Moon, Sun, Search, X } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { navLinks } from '@/components/nav-links';

const iconBtn =
  'inline-flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring';

export function NavbarControls() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { theme, setTheme, resolvedTheme } = useTheme();
  const router = useRouter();
  const searchId = useId();
  const menuId = useId();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const handleSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const term = searchQuery.trim();
    if (!term) return;
    router.push(`/search?q=${encodeURIComponent(term)}`);
    setMenuOpen(false);
    setSearchOpen(false);
    setSearchQuery('');
  };

  const isDark = (resolvedTheme ?? theme) === 'dark';

  return (
    <div className="flex items-center gap-2">
      <div className="relative hidden sm:block">
        {searchOpen ? (
          <form onSubmit={handleSearch} className="flex items-center">
            <label className="sr-only" htmlFor={searchId}>
              Search products and guides
            </label>
            <input
              id={searchId}
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products and guides"
              className="w-64 rounded-md border bg-background px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              autoFocus
              onBlur={() => {
                if (!searchQuery) setSearchOpen(false);
              }}
            />
          </form>
        ) : (
          <button
            type="button"
            className={iconBtn}
            onClick={() => setSearchOpen(true)}
            aria-label="Search products and guides"
          >
            <Search className="h-4 w-4" />
          </button>
        )}
      </div>

      <button
        type="button"
        className={cn(iconBtn, 'relative')}
        onClick={() => setTheme(isDark ? 'light' : 'dark')}
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      </button>

      <Link href="/quiz" prefetch={false} className={cn(buttonVariants({ size: 'sm' }), 'hidden md:inline-flex')}>
        Take the Quiz
      </Link>

      <button
        type="button"
        className={cn(iconBtn, 'h-11 w-11 md:hidden')}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls={menuId}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {menuOpen ? (
        <div
          id={menuId}
          className="absolute right-4 top-16 z-50 w-72 rounded-xl border bg-background p-5 shadow-lg md:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="inline-flex min-h-11 items-center text-lg font-medium"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/quiz"
              prefetch={false}
              onClick={() => setMenuOpen(false)}
              className={cn(buttonVariants(), 'mt-2 w-full')}
            >
              Take the Sleep Quiz
            </Link>
            <form onSubmit={handleSearch} className="flex gap-2 border-t pt-4">
              <label className="sr-only" htmlFor={`${searchId}-mobile`}>
                Search products and guides
              </label>
              <input
                id={`${searchId}-mobile`}
                type="search"
                placeholder="Search products and guides"
                className="flex-1 rounded-md border px-3 py-2 text-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className={cn(buttonVariants({ size: 'sm' }))}>
                Go
              </button>
            </form>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
