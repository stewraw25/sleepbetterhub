import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { SupplementCaution } from '@/components/SupplementCaution';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Best Sleep Supplements UK 2027',
  description: 'Magnesium glycinate, L-theanine, and apigenin notes, with links to specific Amazon UK listings checked on 30 November 2026.',
  path: '/categories/supplements',
  robots: { index: false, follow: true },
});

export default function SupplementsCategory() {
  const products = getProductsByCategory('supplements');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Supplements', path: '/categories/supplements' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Supplements &amp; Sleep Routines</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">Notes on magnesium glycinate, L-theanine, and apigenin as they are sold. The shop buttons go to specific Amazon UK listings checked on 30 November 2026. Confirm the brand, the milligrams on the label, and the price on Amazon. This site has not tested the products, does not make health claims for them, and does not set a dose.</p>
        <SupplementCaution className="mt-6 max-w-prose rounded-xl border bg-muted/30 p-5 text-sm text-muted-foreground" />
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

      <div className="mt-8 max-w-prose">
        <AffiliateDisclosure />
      </div>
      <p className="mt-4 text-sm">
        <Link href="/blog/sleep-supplements-stack-2027" className="text-primary underline underline-offset-2">Notes on magnesium, L-theanine, and apigenin as they are sold</Link>
        {" · "}
        <Link href="/reviews/magnesium-glycinate-sleep" className="text-primary underline underline-offset-2">EVO magnesium glycinate listing notes</Link>
      </p>
      <div className="prose text-sm text-muted-foreground mt-8 max-w-prose">
        <p>A sensible order to read about first: light, temperature, alcohol, and nasal breathing. A capsule is not a treatment, and this site has not tested these products.</p>
      </div>
    </div>
  );
}
