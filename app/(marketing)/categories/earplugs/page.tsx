import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { ListingNotesTable } from '@/components/ListingNotesTable';

export const metadata: Metadata = pageMeta({
  title: 'Best Earplugs for Sleeping UK 2027',
  description: 'UK earplugs checked on Amazon on 30 November 2026, for people who sleep on their side. NHS and Sleep Charity notes, not a wear test.',
  path: '/categories/earplugs',
});

export default function EarplugsCategory() {
  const products = getProductsByCategory('earplugs');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Earplugs', path: '/categories/earplugs' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Earplugs</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">
          Earplugs listed for side sleeping. The prices are from the Amazon listings on 30 November 2026. They are not a wear test.
        </p>
        <p className="mt-3 text-sm max-w-prose">
          Start with <Link href="/blog/best-earplugs-uk" className="text-primary underline underline-offset-2">the UK earplugs guide</Link>, or <Link href="/blog/best-earplugs-for-side-sleepers" className="text-primary underline underline-offset-2">best earplugs for side sleepers</Link> if the pillow presses the plug into your ear.
          Light is a different problem: <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary underline underline-offset-2">best sleep mask for side sleepers</Link>.
          Neck height is a third: <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">best pillow for side sleepers</Link>.
        </p>
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <h2 className="text-2xl font-semibold tracking-tight mb-3">Listing notes at a glance</h2>
      <ListingNotesTable id="earplugs" className="mt-0 mb-8" />

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
