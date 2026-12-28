import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { UsReaderNote } from '@/components/UsReaderNote';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Best Sleep Trackers UK 2027',
  description: 'Sleep gadgets listed on this site, plus UK guides to sleep headphones, sunrise alarms, and what tracker numbers can and cannot tell you.',
  path: '/categories/gadgets',
  robots: { index: false, follow: true },
});

export default function GadgetsCategory() {
  const products = getProductsByCategory('gadgets');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Sleep gadgets', path: '/categories/gadgets' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Sleep Trackers &amp; Gadgets</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">Oura Ring and the Eight Sleep Pod are the gadgets listed here. This site has not tested them. Eight Sleep accessories are on their own page.</p>
        <p className="mt-3 text-sm max-w-prose">
          Related guides: <Link href="/blog/sleep-headphones-uk" className="text-primary underline underline-offset-2">sleep headphones and sleep buds</Link>,{' '}
          <Link href="/blog/sunrise-alarm-clocks-uk" className="text-primary underline underline-offset-2">sunrise alarm clocks</Link>, and{' '}
          <Link href="/blog/sleep-trackers-what-they-mean" className="text-primary underline underline-offset-2">what sleep-tracker numbers can mean</Link>. For the ring itself, see the <Link href="/reviews/oura-ring-4" className="text-primary underline underline-offset-2">Oura Ring Gen3 listing notes</Link>, including the sizing-kit check.
        </p>
        <UsReaderNote />
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <p className="mt-8 text-sm">
        <Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Eight Sleep Base, Blanket, and Pillow Cover</Link>
      </p>
    </div>
  );
}
