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
  { href: '/blog/sleep-masks-and-dry-eyes', label: 'Dry eyes' },
  { href: '/blog/sleep-masks-with-cpap', label: 'CPAP caution' },
  { href: '/blog/sleep-masks-for-lash-extensions', label: 'Lash extensions' },
  { href: '/blog/sleep-masks-and-migraines', label: 'Migraines' },
  { href: '/blog/weighted-sleep-mask', label: 'Weighted masks' },
  { href: '/blog/silk-vs-contoured-foam-sleep-masks', label: 'Silk vs foam' },
  { href: '/blog/how-to-wash-silk-foam-sleep-masks', label: 'Washing silk and foam' },
  { href: '/blog/blackout-sleep-masks-shift-workers-summer', label: 'Shift work and summer light' },
  { href: '/blog/sleep-masks-and-children', label: 'Children and babies' },
  { href: '/blog/sleep-mask-with-earplugs-or-headphones', label: 'Mask with earplugs or headphones' },
  { href: '/blog/sleep-masks-and-contact-lenses', label: 'Contact lenses' },
  { href: '/blog/sleep-masks-and-hearing-aids', label: 'Hearing aids' },
  { href: '/blog/sleep-mask-and-sunrise-alarm', label: 'Sunrise alarm' },
  { href: '/blog/when-to-replace-a-sleep-mask', label: 'When to replace a mask' },
  { href: '/blog/sleep-masks-and-a-blocked-nose', label: 'Blocked nose' },
  { href: '/blog/sleep-mask-and-a-partners-light', label: 'A partner’s light' },
  { href: '/blog/sleep-masks-and-conjunctivitis', label: 'Conjunctivitis' },
  { href: '/blog/sleep-masks-after-cataract-surgery', label: 'After cataract surgery' },
  { href: '/blog/sleep-masks-and-a-stye', label: 'A stye' },
];

export function SleepMaskClusterNav({ currentPath }: { currentPath: string }) {
  const links = LINKS.filter((link) => link.href !== currentPath);
  return (
    <nav aria-label="Sleep mask guides" className="mt-10 rounded-2xl border bg-card p-5">
      <h2 className="text-lg font-semibold tracking-tight">More sleep mask guides</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        These pages are research-based. This site has not worn the masks. Darken the room first.
      </p>
      <ul className="mt-4 grid gap-1 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-11 max-w-full items-center break-words text-sm font-medium text-primary underline underline-offset-2"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
