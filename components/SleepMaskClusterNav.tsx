import Link from 'next/link';

const LINKS = [
  { href: '/sleep-mask-selector', label: 'Sleep mask selector' },
  { href: '/blog/best-sleep-mask-uk', label: 'How to choose a sleep mask in the UK' },
  { href: '/blog/best-sleep-mask-for-side-sleepers', label: 'Side sleepers' },
  { href: '/blog/sleep-masks-for-back-sleepers', label: 'Back sleepers' },
  { href: '/blog/sleep-masks-for-stomach-sleepers', label: 'Stomach sleepers' },
  { href: '/blog/sleep-mask-light-leaks-nose-bridge', label: 'Light leaks at the nose' },
  { href: '/blog/sleep-mask-strap-pressure', label: 'Strap pressure' },
  { href: '/blog/sleep-mask-keeps-slipping-off', label: 'Mask keeps slipping off' },
  { href: '/blog/sleep-masks-and-glasses', label: 'If you wear glasses' },
  { href: '/blog/sleep-mask-vs-blackout-curtains', label: 'Mask vs blackout curtains' },
  { href: '/blog/best-sleep-mask-for-travel', label: 'Travel' },
  { href: '/blog/how-to-wash-a-sleep-mask', label: 'How to wash a sleep mask' },
  { href: '/blog/sleeping-face-mask-vs-skincare', label: 'Sleeping face mask vs sleep mask' },
];

export function SleepMaskClusterNav({ currentPath }: { currentPath: string }) {
  const links = LINKS.filter((link) => link.href !== currentPath);
  return (
    <nav aria-label="Sleep mask guides" className="mt-10 rounded-2xl border bg-card p-5">
      <h2 className="text-lg font-semibold tracking-tight">More sleep mask guides</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        These pages are research-based. This site has not worn the masks. Darken the room first.
      </p>
      <ul className="mt-4 grid gap-2 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm font-medium text-primary underline underline-offset-2">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
