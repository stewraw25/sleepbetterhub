export type SleepMaskHubLink = {
  href: string;
  label: string;
};

export type SleepMaskHubGroup = {
  title: string;
  links: SleepMaskHubLink[];
};

/** Grouped sleep-mask hub. Research-based pages; this site has not worn the masks. */
export const sleepMaskHubGroups: SleepMaskHubGroup[] = [
  {
    title: 'Start here',
    links: [
      { href: '/sleep-mask-selector', label: 'Sleep mask selector' },
      { href: '/blog/best-sleep-mask-uk', label: 'How to choose a sleep mask in the UK' },
      { href: '/blog/sleep-mask-vs-blackout-curtains', label: 'Mask vs blackout curtains' },
      { href: '/blog/blackout-curtains-uk', label: 'Blackout curtains and blinds' },
    ],
  },
  {
    title: 'Fit and sleeping position',
    links: [
      { href: '/blog/best-sleep-mask-for-side-sleepers', label: 'Side sleepers' },
      { href: '/blog/sleep-masks-for-back-sleepers', label: 'Back sleepers' },
      { href: '/blog/sleep-masks-for-stomach-sleepers', label: 'Stomach sleepers' },
      { href: '/blog/sleep-mask-light-leaks-nose-bridge', label: 'Light leaks at the nose' },
      { href: '/blog/sleep-mask-strap-pressure', label: 'Strap pressure' },
      { href: '/blog/sleep-mask-keeps-slipping-off', label: 'Mask keeps slipping off' },
      { href: '/blog/sleep-masks-and-glasses', label: 'If you wear glasses' },
      { href: '/blog/sleep-masks-for-lash-extensions', label: 'Lash extensions' },
    ],
  },
  {
    title: 'Rooms, light and noise',
    links: [
      { href: '/blog/blackout-sleep-masks-shift-workers-summer', label: 'Shift work and summer light' },
      { href: '/blog/sleep-mask-and-sunrise-alarm', label: 'Sunrise alarm' },
      { href: '/blog/sleep-mask-and-a-partners-light', label: 'A partner’s light' },
      { href: '/blog/sleep-masks-for-shared-rooms-and-halls', label: 'Shared rooms and halls' },
      { href: '/blog/best-sleep-mask-for-travel', label: 'Travel' },
      { href: '/blog/sleep-mask-with-earplugs-or-headphones', label: 'Mask with earplugs or headphones' },
    ],
  },
  {
    title: 'Care and replacement',
    links: [
      { href: '/blog/how-to-wash-a-sleep-mask', label: 'How to wash a sleep mask' },
      { href: '/blog/how-to-wash-silk-foam-sleep-masks', label: 'Washing silk and foam' },
      { href: '/blog/when-to-replace-a-sleep-mask', label: 'When to replace a mask' },
      { href: '/blog/silk-vs-contoured-foam-sleep-masks', label: 'Silk vs foam' },
      { href: '/blog/sleeping-face-mask-vs-skincare', label: 'Sleeping face mask vs sleep mask' },
      { href: '/blog/weighted-sleep-mask', label: 'Weighted masks' },
    ],
  },
  {
    title: 'Eye, ear and health cautions',
    links: [
      { href: '/blog/sleep-masks-and-children', label: 'Children and babies' },
      { href: '/blog/sleep-masks-and-contact-lenses', label: 'Contact lenses' },
      { href: '/blog/sleep-masks-and-hearing-aids', label: 'Hearing aids' },
      { href: '/blog/sleep-masks-and-dry-eyes', label: 'Dry eyes' },
      { href: '/blog/sleep-masks-and-conjunctivitis', label: 'Conjunctivitis' },
      { href: '/blog/sleep-masks-and-a-stye', label: 'A stye' },
      { href: '/blog/sleep-masks-after-cataract-surgery', label: 'After cataract surgery' },
      { href: '/blog/sleep-masks-and-a-blocked-nose', label: 'Blocked nose' },
      { href: '/blog/sleep-masks-with-cpap', label: 'CPAP caution' },
      { href: '/blog/sleep-masks-and-migraines', label: 'Migraines' },
    ],
  },
];

const relatedBySlug: Record<string, string[]> = {
  'best-sleep-mask-uk': [
    'sleep-mask-vs-blackout-curtains',
    'best-sleep-mask-for-side-sleepers',
    'sleep-masks-for-shared-rooms-and-halls',
  ],
  'best-sleep-mask-for-side-sleepers': [
    'sleep-mask-light-leaks-nose-bridge',
    'sleep-mask-strap-pressure',
    'side-sleeper-sleep-masks-flat-vs-contoured',
  ],
  'sleep-masks-for-back-sleepers': [
    'best-sleep-mask-uk',
    'sleep-mask-strap-pressure',
    'sleep-masks-and-glasses',
  ],
  'sleep-masks-for-stomach-sleepers': [
    'best-sleep-mask-for-side-sleepers',
    'sleep-mask-keeps-slipping-off',
    'best-sleep-mask-uk',
  ],
  'sleep-mask-light-leaks-nose-bridge': [
    'best-sleep-mask-for-side-sleepers',
    'when-to-replace-a-sleep-mask',
    'sleep-masks-and-a-blocked-nose',
  ],
  'sleep-mask-strap-pressure': [
    'sleep-mask-keeps-slipping-off',
    'sleep-masks-and-hearing-aids',
    'when-to-replace-a-sleep-mask',
  ],
  'sleep-mask-keeps-slipping-off': [
    'sleep-mask-strap-pressure',
    'when-to-replace-a-sleep-mask',
    'best-sleep-mask-for-side-sleepers',
  ],
  'sleep-masks-and-glasses': [
    'sleep-masks-and-contact-lenses',
    'sleep-mask-strap-pressure',
    'best-sleep-mask-uk',
  ],
  'sleep-mask-vs-blackout-curtains': [
    'blackout-curtains-uk',
    'blackout-sleep-masks-shift-workers-summer',
    'sleep-masks-for-shared-rooms-and-halls',
  ],
  'best-sleep-mask-for-travel': [
    'sleep-masks-for-shared-rooms-and-halls',
    'sleep-mask-with-earplugs-or-headphones',
    'how-to-wash-a-sleep-mask',
  ],
  'how-to-wash-a-sleep-mask': [
    'when-to-replace-a-sleep-mask',
    'how-to-wash-silk-foam-sleep-masks',
    'sleep-masks-and-conjunctivitis',
  ],
  'how-to-wash-silk-foam-sleep-masks': [
    'how-to-wash-a-sleep-mask',
    'silk-vs-contoured-foam-sleep-masks',
    'when-to-replace-a-sleep-mask',
  ],
  'silk-vs-contoured-foam-sleep-masks': [
    'best-sleep-mask-for-side-sleepers',
    'how-to-wash-silk-foam-sleep-masks',
    'best-sleep-mask-uk',
  ],
  'sleeping-face-mask-vs-skincare': [
    'best-sleep-mask-uk',
    'sleep-masks-for-lash-extensions',
    'how-to-wash-a-sleep-mask',
  ],
  'sleep-masks-for-lash-extensions': [
    'best-sleep-mask-for-side-sleepers',
    'how-to-wash-a-sleep-mask',
    'sleep-masks-and-a-stye',
  ],
  'sleep-masks-and-migraines': [
    'sleep-mask-strap-pressure',
    'blackout-curtains-uk',
    'sleep-masks-and-dry-eyes',
  ],
  'weighted-sleep-mask': [
    'best-sleep-mask-uk',
    'sleep-mask-strap-pressure',
    'best-sleep-mask-for-side-sleepers',
  ],
  'side-sleeper-sleep-masks-flat-vs-contoured': [
    'best-sleep-mask-for-side-sleepers',
    'sleep-mask-light-leaks-nose-bridge',
    'best-sleep-mask-uk',
  ],
  'blackout-sleep-masks-shift-workers-summer': [
    'shift-worker-daytime-sleep',
    'sleep-mask-and-sunrise-alarm',
    'sleep-mask-vs-blackout-curtains',
  ],
  'sleep-masks-and-dry-eyes': [
    'sleep-masks-and-conjunctivitis',
    'sleep-masks-and-contact-lenses',
    'sleep-masks-and-a-stye',
  ],
  'sleep-masks-with-cpap': [
    'best-sleep-mask-uk',
    'sleep-mask-strap-pressure',
    'sleep-masks-and-glasses',
  ],
  'sleep-masks-and-children': [
    'kids-blackout-and-night-lights',
    'sleep-mask-vs-blackout-curtains',
    'best-sleep-mask-uk',
  ],
  'sleep-mask-with-earplugs-or-headphones': [
    'best-earplugs-uk',
    'sleep-masks-for-shared-rooms-and-halls',
    'how-to-clean-sleep-earplugs',
  ],
  'sleep-masks-and-contact-lenses': [
    'sleep-masks-and-glasses',
    'sleep-masks-and-dry-eyes',
    'sleep-masks-and-conjunctivitis',
  ],
  'sleep-masks-and-hearing-aids': [
    'sleep-mask-strap-pressure',
    'sleep-mask-with-earplugs-or-headphones',
    'best-sleep-mask-uk',
  ],
  'sleep-mask-and-sunrise-alarm': [
    'sunrise-alarm-clocks-uk',
    'blackout-sleep-masks-shift-workers-summer',
    'sleep-mask-vs-blackout-curtains',
  ],
  'when-to-replace-a-sleep-mask': [
    'how-to-wash-a-sleep-mask',
    'sleep-mask-strap-pressure',
    'sleep-mask-light-leaks-nose-bridge',
  ],
  'sleep-masks-and-a-blocked-nose': [
    'how-to-sleep-with-a-cold',
    'sleep-mask-light-leaks-nose-bridge',
    'sleep-masks-and-conjunctivitis',
  ],
  'sleep-mask-and-a-partners-light': [
    'sleep-masks-for-shared-rooms-and-halls',
    'sleep-and-screens',
    'sleeping-with-a-partner-who-snores',
  ],
  'sleep-masks-and-conjunctivitis': [
    'sleep-masks-and-a-stye',
    'sleep-masks-and-dry-eyes',
    'sleep-masks-and-contact-lenses',
  ],
  'sleep-masks-after-cataract-surgery': [
    'sleep-masks-and-dry-eyes',
    'sleep-masks-and-conjunctivitis',
    'sleep-mask-vs-blackout-curtains',
  ],
  'sleep-masks-and-a-stye': [
    'sleep-masks-and-conjunctivitis',
    'sleep-masks-and-dry-eyes',
    'sleep-masks-and-contact-lenses',
  ],
  'sleep-masks-for-shared-rooms-and-halls': [
    'sleep-mask-and-a-partners-light',
    'sleep-mask-with-earplugs-or-headphones',
    'best-sleep-mask-for-travel',
  ],
};

export function relatedSleepMaskSlugs(slug: string): string[] {
  return relatedBySlug[slug] ?? [];
}
