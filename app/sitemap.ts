import { MetadataRoute } from 'next';
import { allProducts } from '@/lib/products';
import { getPublishedPosts } from '@/lib/blog';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();

  const staticPages: MetadataRoute.Sitemap = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
    { path: '/mouth-tape', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/blog', priority: 0.8, changeFrequency: 'weekly' as const },
    { path: '/quiz', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/find', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/about', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/how-we-research', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/editorial-policy', priority: 0.4, changeFrequency: 'yearly' as const },
    { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/cookies', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/categories', priority: 0.6, changeFrequency: 'weekly' as const },
    { path: '/categories/nasal', priority: 0.75, changeFrequency: 'weekly' as const },
    { path: '/categories/gadgets', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/categories/supplements', priority: 0.7, changeFrequency: 'weekly' as const },
    { path: '/categories/mattresses', priority: 0.6, changeFrequency: 'monthly' as const },
    { path: '/categories/bedding', priority: 0.65, changeFrequency: 'monthly' as const },
    { path: '/categories/sleep-masks', priority: 0.75, changeFrequency: 'weekly' as const },
    { path: '/categories/earplugs', priority: 0.75, changeFrequency: 'weekly' as const },
    { path: '/guides/eight-sleep-f1', priority: 0.55, changeFrequency: 'monthly' as const },
    { path: '/guides/bedroom-environment', priority: 0.8, changeFrequency: 'weekly' as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date('2026-12-22'),
    changeFrequency,
    priority,
  }));

  const productPages: MetadataRoute.Sitemap = allProducts.map((product) => ({
    url: `${baseUrl}/reviews/${product.slug}`,
    lastModified: new Date('2026-12-22'),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogPages: MetadataRoute.Sitemap = getPublishedPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated || post.date),
    changeFrequency: 'monthly',
    priority: ['mouth-tape-vs-nasal-strips-for-snoring', 'best-pillow-for-side-sleepers', 'best-mattress-topper-uk', 'best-mattress-protector-uk', 'what-tog-duvet', 'best-sleep-mask-for-side-sleepers', 'best-sleep-mask-uk', 'best-earplugs-for-side-sleepers', 'contoured-sleep-mask', 'silk-sleep-mask', 'best-sleep-mask-for-travel', 'best-earplugs-uk', 'white-noise-machines-uk', 'sunrise-alarm-clocks-uk', 'blackout-curtains-uk', 'is-mouth-tape-safe', 'bedtime-routine-uk', 'how-to-wash-a-sleep-mask', 'best-bedroom-temperature-uk', 'shift-worker-daytime-sleep', 'sleeping-with-a-partner-who-snores', 'kids-blackout-and-night-lights', 'sleep-guides-for-us-readers'].includes(post.slug) ? 0.9 : 0.7,
  }));

  return [...staticPages, ...productPages, ...blogPages];
}
