import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { ListingNotesTable } from '@/components/ListingNotesTable';

export const metadata: Metadata = pageMeta({
  title: 'Sleep Masks',
  description: 'UK sleep masks checked on Amazon UK, with a general chooser and a side-sleeper guide, plus what NHS and The Sleep Charity actually say.',
  path: '/categories/sleep-masks',
});

export default function SleepMasksCategory() {
  const products = getProductsByCategory('sleep-masks');

  return (
    <div className="container py-10">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }, { name: 'Sleep masks', path: '/categories/sleep-masks' }]} />
      <div className="mb-8">
        <Link href="/categories" className="text-sm text-muted-foreground">← All Categories</Link>
        <h1 className="text-4xl tracking-tighter font-semibold mt-2">Sleep Masks</h1>
        <p className="text-muted-foreground mt-2 max-w-prose">
          Sleep masks listed for the UK. The prices are from the Amazon listings on 30 November 2026. They are not a wear test.
        </p>
        <p className="mt-3 text-sm max-w-prose">
          Start with <Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">how to choose a sleep mask in the UK</Link> if you want the general chooser.
          Use <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary underline underline-offset-2">best sleep mask for side sleepers</Link> if the question is light at the nose, or a cup digging into the temple.
          Pillow height is a different problem: <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">best pillow for side sleepers</Link>.
          Noise is another: <Link href="/blog/best-earplugs-for-side-sleepers" className="text-primary underline underline-offset-2">best earplugs for side sleepers</Link>. Type pages also cover <Link href="/blog/contoured-sleep-mask" className="text-primary underline underline-offset-2">contoured masks</Link>, <Link href="/blog/silk-sleep-mask" className="text-primary underline underline-offset-2">silk</Link>, <Link href="/blog/best-sleep-mask-for-travel" className="text-primary underline underline-offset-2">travel</Link>, and <Link href="/blog/how-to-wash-a-sleep-mask" className="text-primary underline underline-offset-2">how to wash a sleep mask</Link>.
        </p>
        <EvaluationNote className="mt-3 max-w-prose" />
      </div>

      <section className="mb-8 max-w-prose space-y-3 text-sm">
        <h2 className="text-2xl font-semibold tracking-tight">How the three mask listings differ</h2>
        <p>
          The listings on this page describe three different shapes and price points, and they do not all describe themselves consistently. These notes repeat what each Amazon UK page said on 30 November 2026. They are research, not a wear test.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Link href="/reviews/manta-pro-sleep-mask" className="text-primary underline underline-offset-2">Manta Pro</Link> (£55.20) is titled for side sleepers. Manta says its C-shaped cups sit flat against the temple so nothing sits between your head and the pillow. The material field says polyester, and the care field says machine wash.
          </li>
          <li>
            <Link href="/reviews/myhalos-3d-sleep-mask" className="text-primary underline underline-offset-2">MyHalos 3D</Link> (£9.99) was number 1 in Amazon UK Sleep Masks that day. Its bullets describe 3D cups and no pressure on the eyes, but the short title says cotton while the material field says memory foam. Care is hand wash only, and the bullets mention a 1-year warranty.
          </li>
          <li>
            <Link href="/reviews/umisleep-side-sleeper-mask" className="text-primary underline underline-offset-2">Umisleep</Link> (£5.12) has a title written for side sleepers and a curved shape the first bullet says avoids pressure on the face. The materials line lists both memory foam and a nylon-spandex blend, and the closure is hook and loop.
          </li>
        </ul>
        <h2 className="text-2xl font-semibold tracking-tight pt-2">Checks before you buy a sleep mask</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>Darken the room first. NHS Every Mind Matters lists an eye mask only after curtains are closed, the phone is silent and clocks are out of view.</li>
          <li>If you sleep on your side, lie on your side with the mask on and notice whether a cup presses the temple or light leaks in beside the nose.</li>
          <li>Read the material field as well as the title, especially if you react to certain fabrics.</li>
          <li>Check the care line, because hand-wash-only and machine-wash masks need different routines.</li>
          <li>Do not use a mask if you cannot take it off yourself, and do not put an adult mask on a baby.</li>
        </ul>
        <p>
          Related problems have their own guides: <Link href="/blog/sleep-masks-and-migraines" className="text-primary underline underline-offset-2">sleep masks and migraines</Link>, <Link href="/blog/sleep-masks-for-lash-extensions" className="text-primary underline underline-offset-2">lash extensions</Link>, <Link href="/blog/weighted-sleep-mask" className="text-primary underline underline-offset-2">weighted masks</Link>, and <Link href="/blog/cooling-sleep-mask" className="text-primary underline underline-offset-2">cooling masks</Link>. If you are shopping for a child, read the age and supervision lines on each listing first.
        </p>
      </section>

      <h2 className="text-2xl font-semibold tracking-tight mb-3">Listing notes at a glance</h2>
      <ListingNotesTable id="sleep-masks" className="mt-0 mb-8" />
      <p className="mb-6 text-sm text-muted-foreground max-w-prose">
        Silk listings checked on 30 November 2026 are in a separate table on the <Link href="/blog/silk-sleep-mask" className="text-primary underline underline-offset-2">silk sleep mask</Link> guide.
      </p>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
