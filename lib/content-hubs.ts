export type HubId =
  | 'mouth-tape'
  | 'sleep-masks'
  | 'earplugs'
  | 'supplements'
  | 'bedroom'
  | 'gadgets'
  | 'guides';

export type ContentHub = {
  id: HubId;
  name: string;
  path: string;
};

export const hubs: Record<HubId, ContentHub> = {
  'mouth-tape': { id: 'mouth-tape', name: 'Mouth tape', path: '/mouth-tape' },
  'sleep-masks': { id: 'sleep-masks', name: 'Sleep masks', path: '/blog/best-sleep-mask-uk' },
  earplugs: { id: 'earplugs', name: 'Earplugs', path: '/blog/best-earplugs-uk' },
  supplements: { id: 'supplements', name: 'Supplements', path: '/blog/sleep-supplements-stack-2027' },
  bedroom: { id: 'bedroom', name: 'Bedroom environment', path: '/categories' },
  gadgets: { id: 'gadgets', name: 'Sleep gadgets', path: '/blog/sleep-trackers-what-they-mean' },
  guides: { id: 'guides', name: 'Guides', path: '/blog' },
};

const postHubs: Record<string, HubId> = {
  'is-mouth-tape-safe': 'mouth-tape',
  'best-mouth-tape-2027': 'mouth-tape',
  'mouth-tape-vs-nasal-strips-for-snoring': 'mouth-tape',
  'mouth-taping-benefits-risks': 'mouth-tape',
  'how-to-stop-mouth-breathing-at-night': 'mouth-tape',
  'mouth-tape-side-sleepers': 'mouth-tape',
  'mouth-taping-mistakes-2026': 'mouth-tape',
  'nasal-breathing-global-benefits': 'mouth-tape',
  'mouth-tape-with-cpap': 'mouth-tape',
  'best-sleep-mask-uk': 'sleep-masks',
  'best-sleep-mask-for-side-sleepers': 'sleep-masks',
  'contoured-sleep-mask': 'sleep-masks',
  'silk-sleep-mask': 'sleep-masks',
  'weighted-sleep-mask': 'sleep-masks',
  'best-sleep-mask-for-travel': 'sleep-masks',
  'cooling-sleep-mask': 'sleep-masks',
  'how-to-wash-a-sleep-mask': 'sleep-masks',
  'sleep-masks-for-lash-extensions': 'sleep-masks',
  'sleep-masks-and-migraines': 'sleep-masks',
  'side-sleeper-sleep-masks-flat-vs-contoured': 'sleep-masks',
  'blackout-sleep-masks-shift-workers-summer': 'sleep-masks',
  'silk-vs-contoured-foam-sleep-masks': 'sleep-masks',
  'how-to-wash-silk-foam-sleep-masks': 'sleep-masks',
  'sleep-mask-light-leaks-nose-bridge': 'sleep-masks',
  'sleep-masks-and-glasses': 'sleep-masks',
  'sleep-mask-keeps-slipping-off': 'sleep-masks',
  'sleep-masks-for-back-sleepers': 'sleep-masks',
  'sleep-mask-strap-pressure': 'sleep-masks',
  'sleep-mask-vs-blackout-curtains': 'sleep-masks',
  'sleep-masks-for-stomach-sleepers': 'sleep-masks',
  'sleeping-face-mask-vs-skincare': 'sleep-masks',
  'sleep-masks-and-dry-eyes': 'sleep-masks',
  'sleep-masks-with-cpap': 'sleep-masks',
  'sleep-masks-and-children': 'sleep-masks',
  'sleep-mask-with-earplugs-or-headphones': 'sleep-masks',
  'how-to-clean-sleep-earplugs': 'earplugs',
  'sleep-masks-and-contact-lenses': 'sleep-masks',
  'sleep-masks-and-hearing-aids': 'sleep-masks',
  'sleep-mask-and-sunrise-alarm': 'sleep-masks',
  'when-to-replace-a-sleep-mask': 'sleep-masks',
  'sleep-masks-and-a-blocked-nose': 'sleep-masks',
  'sleep-mask-and-a-partners-light': 'sleep-masks',
  'sleep-masks-and-conjunctivitis': 'sleep-masks',
  'sleep-masks-after-cataract-surgery': 'sleep-masks',
  'sleep-masks-and-a-stye': 'sleep-masks',
  'sleep-masks-for-shared-rooms-and-halls': 'sleep-masks',
  'best-earplugs-uk': 'earplugs',
  'best-earplugs-for-side-sleepers': 'earplugs',
  'sleep-supplements-stack-2026': 'supplements',
  'what-tog-duvet': 'bedroom',
  'best-pillow-for-side-sleepers': 'bedroom',
  'best-mattress-topper-uk': 'bedroom',
  'best-mattress-protector-uk': 'bedroom',
  'weighted-blankets-uk': 'bedroom',
  'hot-water-bottle-vs-electric-blanket': 'bedroom',
  'best-bedroom-temperature-uk': 'bedroom',
  'blackout-curtains-uk': 'bedroom',
  'white-noise-machines-uk': 'bedroom',
  'bedtime-routine-uk': 'bedroom',
  'sleep-hygiene-2026': 'bedroom',
  'shift-worker-daytime-sleep': 'bedroom',
  'kids-blackout-and-night-lights': 'bedroom',
  'hot-sleepers-temperature-solutions': 'bedroom',
  'sleeping-with-a-partner-who-snores': 'bedroom',
  'building-sleep-habits-that-stick': 'bedroom',
  'how-to-fall-asleep-fast-naturally': 'bedroom',
  'sleep-anxiety-remedies': 'bedroom',
  'sleep-myths-debunked-2026': 'bedroom',
  'sleep-trackers-what-they-mean': 'gadgets',
  'sleep-headphones-uk': 'gadgets',
  'sunrise-alarm-clocks-uk': 'gadgets',
  'sleep-guides-for-us-readers': 'guides',
  'how-much-sleep-do-i-need': 'guides',
  'caffeine-and-sleep': 'bedroom',
  'jet-lag-uk': 'guides',
  'january-sleep-routine-uk': 'bedroom',
  'clocks-go-forward-sleep-2027': 'bedroom',
  'best-pillow-for-back-sleepers': 'bedroom',
  'best-pillow-for-stomach-sleepers': 'bedroom',
  'how-often-to-replace-pillows-and-mattress': 'bedroom',
  'how-to-sleep-with-a-cold': 'bedroom',
  'waking-up-at-3am': 'guides',
  'menopause-and-sleep': 'guides',
  'napping-and-sleep': 'bedroom',
  'sleep-and-screens': 'bedroom',
  'teen-sleep': 'guides',
  'alcohol-and-sleep': 'bedroom',
  'exercise-and-sleep': 'bedroom',
};


const hubOrder: HubId[] = [
  'sleep-masks',
  'mouth-tape',
  'earplugs',
  'bedroom',
  'supplements',
  'gadgets',
  'guides',
];

export function hubForPost(slug: string): ContentHub {
  return hubs[postHubs[slug] ?? 'guides'];
}

export function listedHubs(): ContentHub[] {
  return hubOrder.map((id) => hubs[id]);
}
