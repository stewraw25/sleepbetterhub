import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Mattresses, Toppers and Duvets',
  description: 'UK mattress protector, topper, duvet tog and side-sleeper pillow guides, with Silentnight and TEMPUR prices read from Amazon on dated checks.',
  path: '/categories/mattresses',
});

export default function MattressesCategory() {
  const products = getProductsByCategory('mattresses');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Mattresses', path: '/categories/mattresses' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Mattresses &amp; Bedding</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">Duvet tog for a UK bedroom, pillow height for side sleeping, a washable mattress protector, and mattress toppers, including a TEMPUR EASE note that is not the TEMPUR Adapt mattress. The prices are from the Amazon listing. They are not a sleep test.</p>
        <p className="mt-3 text-sm max-w-prose">
          Start with <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">best mattress protector UK</Link> if you want a washable cover under the sheet.
          Start with <Link href="/blog/best-mattress-topper-uk" className="text-primary underline underline-offset-2">best mattress topper UK</Link> if the mattress feels too firm and is still in sound condition.
          Tog is a different question: <Link href="/blog/what-tog-duvet" className="text-primary underline underline-offset-2">what tog duvet do I need</Link>.
          Pillow height is a third: <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">best pillow for side sleepers</Link>.
          If the room itself is hot, read the <Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Eight Sleep Pod 6 review</Link> and the <Link href="/blog/hot-sleepers-temperature-solutions" className="text-primary underline underline-offset-2">hot sleepers guide</Link>.
        </p>
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

    </div>
  );
}
