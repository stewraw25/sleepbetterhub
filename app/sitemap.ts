import { MetadataRoute } from 'next';
import { allProducts } from '@/lib/products';
import { getPublishedPosts } from '@/lib/blog';
import { getSiteUrl } from '@/lib/site';
import { MERGED_REDIRECTS, NOINDEX_PATHS } from '@/lib/consolidation';
import type { Product } from '@/lib/products';

const MONTHS: Record<string, string> = {
  January: '01',
  February: '02',
  March: '03',
  April: '04',
  May: '05',
  June: '06',
  July: '07',
  August: '08',
  September: '09',
  October: '10',
  November: '11',
  December: '12',
};

/** Latest dated listing check already written on the product note. */
function productLastModified(product: Product): Date {
  const blob = [
    product.description,
    product.longDescription,
    product.seoDescription,
    product.linkNote,
    ...product.pros,
    ...product.cons,
  ]
    .filter(Boolean)
    .join(' ');
  const dates = [...blob.matchAll(/\b(\d{1,2}) (January|February|March|April|May|June|July|August|September|October|November|December) (2026)\b/g)].map(
    (match) => `${match[3]}-${MONTHS[match[2]]}-${match[1].padStart(2, '0')}`,
  );
  const latest = dates.sort().at(-1) || '2026-12-22';
  // Meta descriptions on these notes were rewritten on 29 December 2026.
  const revised = new Set([
    'somnifix',
    'hostage-tape',
    'zzztape',
    'mytape',
    'sayless',
    'nasal-dilator-pro',
    'oura-ring-4',
    'eight-sleep-pod-6',
    'silentnight-adjustable-pillow',
    'slumberdown-memory-foam-pillow',
    'manta-pro-sleep-mask',
    'myhalos-3d-sleep-mask',
    'umisleep-side-sleeper-mask',
    'magnesium-glycinate-sleep',
    'apigenin-50mg',
    'l-theanine-200mg',
  ]);
  const pageChange = revised.has(product.slug) ? '2026-12-29' : latest;
  return new Date(pageChange > latest ? pageChange : latest);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const staticPages: MetadataRoute.Sitemap = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/mouth-tape', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/how-we-research', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/editorial-policy', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/categories', priority: 0.6, changeFrequency: 'weekly' as const },
    { path: '/categories/mattresses', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/sleep-mask-selector', priority: 0.85, changeFrequency: 'weekly' as const },
    { path: '/contact', priority: 0.4, changeFrequency: 'yearly' as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date('2026-12-29'),
    changeFrequency,
    priority,
  }));

  const productPages: MetadataRoute.Sitemap = allProducts
    .filter((product) => !(`/reviews/${product.slug}` in MERGED_REDIRECTS))
    .map((product) => ({
    url: `${baseUrl}/reviews/${product.slug}`,
    lastModified: productLastModified(product),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = getPublishedPosts()
    .filter((post) => !NOINDEX_PATHS.includes(`/blog/${post.slug}`))
    .map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: 'monthly',
    priority: ['mouth-tape-vs-nasal-strips-for-snoring', 'best-pillow-for-side-sleepers', 'best-mattress-topper-uk', 'best-mattress-protector-uk', 'what-tog-duvet', 'best-sleep-mask-for-side-sleepers', 'best-sleep-mask-uk', 'best-earplugs-for-side-sleepers', 'contoured-sleep-mask', 'silk-sleep-mask', 'best-sleep-mask-for-travel', 'best-earplugs-uk', 'white-noise-machines-uk', 'sunrise-alarm-clocks-uk', 'blackout-curtains-uk', 'is-mouth-tape-safe', 'bedtime-routine-uk', 'how-to-wash-a-sleep-mask', 'best-bedroom-temperature-uk', 'shift-worker-daytime-sleep', 'sleeping-with-a-partner-who-snores', 'kids-blackout-and-night-lights', 'sleep-guides-for-us-readers', 'side-sleeper-sleep-masks-flat-vs-contoured', 'blackout-sleep-masks-shift-workers-summer', 'silk-vs-contoured-foam-sleep-masks', 'how-to-wash-silk-foam-sleep-masks', 'sleep-mask-light-leaks-nose-bridge', 'sleep-masks-and-glasses', 'sleep-mask-keeps-slipping-off', 'sleep-masks-for-back-sleepers', 'sleep-mask-strap-pressure', 'sleep-mask-vs-blackout-curtains', 'sleep-masks-for-stomach-sleepers', 'sleeping-face-mask-vs-skincare', 'sleep-masks-and-dry-eyes', 'sleep-masks-with-cpap', 'sleep-masks-and-children', 'sleep-mask-with-earplugs-or-headphones', 'how-to-clean-sleep-earplugs', 'sleep-masks-and-contact-lenses', 'sleep-masks-and-hearing-aids', 'sleep-mask-and-sunrise-alarm', 'when-to-replace-a-sleep-mask', 'sleep-masks-and-a-blocked-nose', 'sleep-mask-and-a-partners-light', 'sleep-masks-and-conjunctivitis', 'sleep-masks-after-cataract-surgery', 'sleep-masks-and-a-stye', 'sleep-masks-for-shared-rooms-and-halls'].includes(post.slug) ? 0.9 : 0.7,
  }));

  return [...staticPages, ...productPages, ...blogPages];
}
