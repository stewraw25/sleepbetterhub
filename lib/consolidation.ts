/**
 * URL consolidation.
 *
 * 28 December 2026: 115 sitemap URLs -> 83.
 * 30 December 2026: overlapping sleep-mask caution pages added on 28–29 December,
 * plus the January routine page, merged into the stronger URL that already covers
 * the question. Live sitemap after this pass is listed in docs/recovery-audit-2026-12-30.md.
 *
 * - MERGED_REDIRECTS: thin or overlapping pages that are 301-redirected to the stronger
 *   page that absorbed them. Keys are the old paths, values are the kept canonical paths.
 * - NOINDEX_PATHS: prune candidates kept live with `noindex, follow` and removed from the
 *   sitemap and llms.txt.
 *
 * The site runs on Vercel (Next.js), so redirects are real HTTP 301s from next.config.ts.
 */

export const MERGED_REDIRECTS: Record<string, string> = {
  '/reviews/eight-sleep-pillow-cover': '/reviews/eight-sleep-pod-6',
  '/reviews/tempur-pedic-adapt': '/blog/best-mattress-topper-uk',
  '/blog/cooling-sleep-mask': '/blog/best-sleep-mask-uk',
  '/reviews/eight-sleep-base': '/reviews/eight-sleep-pod-6',
  '/reviews/silentnight-135-tog-duvet': '/blog/what-tog-duvet',
  '/blog/contoured-sleep-mask': '/blog/best-sleep-mask-uk',
  '/guides/eight-sleep-f1': '/reviews/eight-sleep-pod-6',
  '/reviews/silentnight-impress-25-topper': '/blog/best-mattress-topper-uk',
  '/categories/earplugs': '/blog/best-earplugs-uk',
  '/reviews/silentnight-105-tog-duvet': '/blog/what-tog-duvet',
  '/blog/best-mouth-tape-2027': '/mouth-tape',
  '/blog/building-sleep-habits-that-stick': '/blog/bedtime-routine-uk',
  '/blog/mouth-tape-side-sleepers': '/mouth-tape',
  '/blog/mouth-taping-benefits-risks': '/blog/is-mouth-tape-safe',
  '/blog/mouth-taping-mistakes-2027': '/blog/is-mouth-tape-safe',
  '/blog/nasal-breathing-global-benefits': '/blog/how-to-stop-mouth-breathing-at-night',
  '/blog/silk-sleep-mask': '/blog/best-sleep-mask-uk',
  '/blog/sleep-hygiene-2027': '/blog/bedtime-routine-uk',
  '/categories/bedding': '/reviews/eight-sleep-pod-6',
  '/categories/nasal': '/blog/mouth-tape-vs-nasal-strips-for-snoring',
  '/categories/sleep-masks': '/blog/best-sleep-mask-uk',
  '/guides/bedroom-environment': '/categories',
  '/reviews/eight-sleep-blanket': '/reviews/eight-sleep-pod-6',
  '/reviews/silentnight-45-tog-duvet': '/blog/what-tog-duvet',
  '/reviews/silentnight-anti-allergy-protector': '/blog/best-mattress-protector-uk',
  '/reviews/silentnight-impress-5-topper': '/blog/best-mattress-topper-uk',
  '/reviews/silentnight-impress-7-topper': '/blog/best-mattress-topper-uk',
  '/reviews/silentnight-supersoft-protector': '/blog/best-mattress-protector-uk',
  '/reviews/silentnight-waterproof-protector': '/blog/best-mattress-protector-uk',
  // 30 December 2026: overlapping mask and routine URLs.
  '/blog/side-sleeper-sleep-masks-flat-vs-contoured': '/blog/best-sleep-mask-for-side-sleepers',
  '/blog/sleep-masks-for-back-sleepers': '/blog/best-sleep-mask-uk',
  '/blog/sleep-masks-for-stomach-sleepers': '/blog/best-sleep-mask-uk',
  '/blog/sleep-mask-light-leaks-nose-bridge': '/blog/best-sleep-mask-uk',
  '/blog/sleep-mask-strap-pressure': '/blog/best-sleep-mask-uk',
  '/blog/sleep-mask-keeps-slipping-off': '/blog/best-sleep-mask-uk',
  '/blog/sleep-masks-and-glasses': '/blog/best-sleep-mask-uk',
  '/blog/silk-vs-contoured-foam-sleep-masks': '/blog/best-sleep-mask-uk',
  '/blog/sleeping-face-mask-vs-skincare': '/blog/best-sleep-mask-uk',
  '/blog/sleep-mask-vs-blackout-curtains': '/blog/blackout-curtains-uk',
  '/blog/how-to-wash-silk-foam-sleep-masks': '/blog/how-to-wash-a-sleep-mask',
  '/blog/when-to-replace-a-sleep-mask': '/blog/how-to-wash-a-sleep-mask',
  '/blog/blackout-sleep-masks-shift-workers-summer': '/blog/shift-worker-daytime-sleep',
  '/blog/sleep-mask-and-sunrise-alarm': '/blog/sunrise-alarm-clocks-uk',
  '/blog/sleep-mask-and-a-partners-light': '/blog/sleeping-with-a-partner-who-snores',
  '/blog/sleep-masks-for-shared-rooms-and-halls': '/blog/best-sleep-mask-for-travel',
  '/blog/sleep-mask-with-earplugs-or-headphones': '/blog/sleep-headphones-uk',
  '/blog/how-to-clean-sleep-earplugs': '/blog/best-earplugs-uk',
  '/blog/sleep-masks-and-contact-lenses': '/blog/sleep-masks-and-dry-eyes',
  '/blog/sleep-masks-and-conjunctivitis': '/blog/sleep-masks-and-dry-eyes',
  '/blog/sleep-masks-and-a-stye': '/blog/sleep-masks-and-dry-eyes',
  '/blog/sleep-masks-after-cataract-surgery': '/blog/sleep-masks-and-dry-eyes',
  '/blog/sleep-masks-and-hearing-aids': '/blog/best-earplugs-uk',
  '/blog/sleep-masks-and-a-blocked-nose': '/blog/how-to-stop-mouth-breathing-at-night',
  '/blog/january-sleep-routine-uk': '/blog/bedtime-routine-uk',
};

export const NOINDEX_PATHS: readonly string[] = [
  '/blog/sleep-guides-for-us-readers',
  '/categories/gadgets',
  '/categories/supplements',
];

const mergedBlogSlugs = new Set(
  Object.keys(MERGED_REDIRECTS)
    .filter((p) => p.startsWith('/blog/'))
    .map((p) => p.slice('/blog/'.length)),
);
const mergedProductSlugs = new Set(
  Object.keys(MERGED_REDIRECTS)
    .filter((p) => p.startsWith('/reviews/'))
    .map((p) => p.slice('/reviews/'.length)),
);

export function isMergedBlogSlug(slug: string): boolean {
  return mergedBlogSlugs.has(slug);
}

export function isMergedProductSlug(slug: string): boolean {
  return mergedProductSlugs.has(slug);
}

export function isNoindexBlogSlug(slug: string): boolean {
  return NOINDEX_PATHS.includes(`/blog/${slug}`);
}
