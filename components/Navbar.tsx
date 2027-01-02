import Link from 'next/link';
import Image from 'next/image';
import { NavbarControls } from '@/components/NavbarControls';
import { navLinks } from '@/components/nav-links';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container relative flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2.5 font-semibold text-xl tracking-tight">
            <Image
              src="/images/logo.jpg"
              alt="SleepBetterHub"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover ring-1 ring-border"
            />
            <span>
              <span className="text-primary">Sleep</span>BetterHub
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                prefetch={false}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <NavbarControls />
      </div>
    </nav>
  );
}
