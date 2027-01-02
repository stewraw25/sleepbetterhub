import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Eight Sleep Accessories',
  description: 'Eight Sleep Base, Blanket, and Pillow Cover notes. Each one needs a Pod. The shop buttons have no affiliate code yet.',
  path: '/categories/bedding',
});

export default function BeddingCategory() {
  const products = getProductsByCategory('bedding');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Eight Sleep accessories', path: '/categories/bedding' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Eight Sleep Accessories</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">
          The Base, Blanket, and Pillow Cover listed on the site. They are add-ons for an Eight Sleep Pod, not ordinary bedding. The photos are of the Pod cover, not of each accessory. The shop buttons go to Eight Sleep and have no affiliate code.
        </p>
        <p className="mt-3 text-sm max-w-prose">
          The cover itself is the <Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Eight Sleep Pod 6 page</Link>.
          If you have seen claims that Formula 1 teams use Eight Sleep, the <Link href="/guides/eight-sleep-f1" className="text-primary underline underline-offset-2">Eight Sleep and Formula 1 notes</Link> say which of those claims this site has not verified.
          If you are wondering whether the top layer is heated, the <Link href="/reviews/eight-sleep-blanket" className="text-primary underline underline-offset-2">Eight Sleep Blanket notes</Link> explain that it is a passive layer over the Pod cover.
          For ordinary bedding, see the <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">side-sleeper pillow guide</Link>, <Link href="/blog/best-pillow-for-stomach-sleepers" className="text-primary underline underline-offset-2">stomach sleeper pillow guide</Link>, <Link href="/blog/how-often-to-replace-pillows-and-mattress" className="text-primary underline underline-offset-2">how often to replace pillows and mattresses</Link>, <Link href="/blog/what-tog-duvet" className="text-primary underline underline-offset-2">what tog duvet do I need</Link>, <Link href="/blog/weighted-blankets-uk" className="text-primary underline underline-offset-2">weighted blankets</Link>, and <Link href="/blog/hot-water-bottle-vs-electric-blanket" className="text-primary underline underline-offset-2">hot water bottle vs electric blanket</Link>.
        </p>
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
