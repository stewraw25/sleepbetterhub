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
      { href: '/blog/blackout-curtains-uk', label: 'Blackout curtains and blinds' },
    ],
  },
  {
    title: 'Fit and sleeping position',
    links: [
      { href: '/blog/best-sleep-mask-for-side-sleepers', label: 'Side sleepers' },
      { href: '/blog/best-sleep-mask-uk', label: 'Back sleepers, stomach sleepers, strap and nose seal' },
      { href: '/blog/sleep-masks-for-lash-extensions', label: 'Lash extensions' },
    ],
  },
  {
    title: 'Rooms, light and noise',
    links: [
      { href: '/blog/shift-worker-daytime-sleep', label: 'Shift work and daylight' },
      { href: '/blog/sunrise-alarm-clocks-uk', label: 'Sunrise alarm' },
      { href: '/blog/sleeping-with-a-partner-who-snores', label: 'A partner’s light or snoring' },
      { href: '/blog/best-sleep-mask-for-travel', label: 'Travel and shared rooms' },
      { href: '/blog/sleep-headphones-uk', label: 'Mask with earplugs or headphones' },
    ],
  },
  {
    title: 'Care and replacement',
    links: [
      { href: '/blog/how-to-wash-a-sleep-mask', label: 'How to wash and when to replace a mask' },
      { href: '/blog/weighted-sleep-mask', label: 'Weighted masks' },
    ],
  },
  {
    title: 'Eye, ear and health cautions',
    links: [
      { href: '/blog/sleep-masks-and-children', label: 'Children and babies' },
      { href: '/blog/sleep-masks-and-dry-eyes', label: 'Dry eyes, lenses, conjunctivitis, a stye, cataract surgery' },
      { href: '/blog/best-earplugs-uk', label: 'Earplugs and hearing aids' },
      { href: '/blog/how-to-stop-mouth-breathing-at-night', label: 'Blocked nose' },
      { href: '/blog/sleep-masks-with-cpap', label: 'CPAP caution' },
      { href: '/blog/sleep-masks-and-migraines', label: 'Migraines' },
    ],
  },
];

const relatedBySlug: Record<string, string[]> = {
  'best-sleep-mask-uk': [
    'best-sleep-mask-for-side-sleepers',
    'blackout-curtains-uk',
    'how-to-wash-a-sleep-mask',
  ],
  'best-sleep-mask-for-side-sleepers': [
    'best-sleep-mask-uk',
    'sleep-masks-for-lash-extensions',
    'how-to-wash-a-sleep-mask',
  ],
  'best-sleep-mask-for-travel': [
    'best-sleep-mask-uk',
    'sleep-headphones-uk',
    'how-to-wash-a-sleep-mask',
  ],
  'how-to-wash-a-sleep-mask': [
    'best-sleep-mask-uk',
    'sleep-masks-and-dry-eyes',
    'sleep-masks-for-lash-extensions',
  ],
  'sleep-masks-for-lash-extensions': [
    'best-sleep-mask-for-side-sleepers',
    'how-to-wash-a-sleep-mask',
    'sleep-masks-and-dry-eyes',
  ],
  'sleep-masks-and-migraines': [
    'best-sleep-mask-uk',
    'blackout-curtains-uk',
    'sleep-masks-and-dry-eyes',
  ],
  'weighted-sleep-mask': [
    'best-sleep-mask-uk',
    'best-sleep-mask-for-side-sleepers',
    'how-to-wash-a-sleep-mask',
  ],
  'sleep-masks-and-dry-eyes': [
    'best-sleep-mask-uk',
    'how-to-wash-a-sleep-mask',
    'sleep-masks-and-migraines',
  ],
  'sleep-masks-with-cpap': [
    'best-sleep-mask-uk',
    'mouth-tape-with-cpap',
    'sleep-masks-and-dry-eyes',
  ],
  'sleep-masks-and-children': [
    'kids-blackout-and-night-lights',
    'best-sleep-mask-uk',
    'blackout-curtains-uk',
  ],
};

export function relatedSleepMaskSlugs(slug: string): string[] {
  return relatedBySlug[slug] ?? [];
}
