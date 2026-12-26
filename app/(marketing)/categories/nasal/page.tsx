import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Best Nasal Strips UK 2027',
  description: 'Breathe Right strips and the Mute nasal dilator, for people whose snoring or dry mouth starts with a blocked nose.',
  path: '/categories/nasal',
});

export default function NasalCategory() {
  const products = getProductsByCategory('nasal');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Nasal products', path: '/categories/nasal' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Nasal Strips &amp; Dilators</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">Drug-free ways to improve nasal airflow. Useful when you cannot breathe comfortably through your nose yet, and a complement to mouth tape rather than a substitute for it.</p>
        <p className="mt-3 text-sm max-w-prose">
          <Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="text-primary underline underline-offset-2">Mouth tape vs nasal strips for snoring</Link>
          {' '}explains which one to buy first. If adhesive strips irritate your skin, the <Link href="/reviews/nasal-dilator-pro" className="text-primary underline underline-offset-2">Mute nasal dilator notes</Link> cover the reusable internal option and its sizes. If you are not sure whether the nose is the starting point, <Link href="/blog/how-to-stop-mouth-breathing-at-night" className="text-primary underline underline-offset-2">mouth breathing at night</Link> sets out what to check first.
        </p>
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="mt-8 max-w-prose">
        <AffiliateDisclosure />
      </div>

      <div className="mt-8 text-sm text-muted-foreground max-w-prose">
        Some people use a nasal strip and mouth tape together. This site has not tested that combination. If your nose is blocked, sort that out before tape.
      </div>
    </div>
  );
}
