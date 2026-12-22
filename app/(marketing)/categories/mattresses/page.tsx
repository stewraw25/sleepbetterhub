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

      <section className="mt-10 max-w-4xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Match the job to the listing</h2>
        <p className="text-sm max-w-prose mb-4">
          The thirteen listing notes below cover four different jobs: changing how firm the surface feels, protecting the mattress, supporting the head and neck, and keeping warm or cool.
          Decide which job you are solving first, because a topper will not protect a mattress from spills and a protector will not soften a firm bed.
        </p>
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-3 px-4 font-semibold">Job</th>
                <th className="py-3 px-4 font-semibold">Listing notes</th>
                <th className="py-3 px-4 font-semibold">Main check before ordering</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-3 px-4 font-medium">Soften a firm mattress that is still in good condition</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/reviews/silentnight-impress-25-topper" className="text-primary underline underline-offset-2">Silentnight Impress 2.5cm</Link>,{' '}
                  <Link href="/reviews/silentnight-impress-5-topper" className="text-primary underline underline-offset-2">5cm</Link> and{' '}
                  <Link href="/reviews/silentnight-impress-7-topper" className="text-primary underline underline-offset-2">7cm</Link> toppers, and the{' '}
                  <Link href="/reviews/tempur-pedic-adapt" className="text-primary underline underline-offset-2">TEMPUR EASE 3cm topper</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Depth against sleep position, and whether your fitted sheets are deep enough. The 7cm listing showed 5cm in one bullet on 5 December 2026.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Protect the mattress from spills, sweat or dust</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/reviews/silentnight-waterproof-protector" className="text-primary underline underline-offset-2">Silentnight Waterproof</Link>,{' '}
                  <Link href="/reviews/silentnight-supersoft-protector" className="text-primary underline underline-offset-2">Supersoft</Link> and{' '}
                  <Link href="/reviews/silentnight-anti-allergy-protector" className="text-primary underline underline-offset-2">Anti-Allergy</Link> protectors
                </td>
                <td className="py-3 px-4 text-muted-foreground">The water-resistance field, not just the title. On 12 December 2026 the three read Waterproof, Water-Resistant and Water Repellent.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Support the head and neck</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/reviews/silentnight-adjustable-pillow" className="text-primary underline underline-offset-2">Silentnight adjustable pillow</Link>,{' '}
                  <Link href="/reviews/silentnight-ultragel-pillow" className="text-primary underline underline-offset-2">Silentnight Ultragel</Link> and{' '}
                  <Link href="/reviews/slumberdown-memory-foam-pillow" className="text-primary underline underline-offset-2">Slumberdown memory foam pillow</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Pillow height for how you sleep. None of the three listings states a height in centimetres, and the Slumberdown page gives two different sizes.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Keep warm in winter or cool in summer</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/reviews/silentnight-45-tog-duvet" className="text-primary underline underline-offset-2">Silentnight 4.5 tog</Link>,{' '}
                  <Link href="/reviews/silentnight-105-tog-duvet" className="text-primary underline underline-offset-2">10.5 tog</Link> and{' '}
                  <Link href="/reviews/silentnight-135-tog-duvet" className="text-primary underline underline-offset-2">13.5 tog</Link> double duvets
                </td>
                <td className="py-3 px-4 text-muted-foreground">Tog against the room temperature and season, and the size menu. Guarantee wording differs between the bullets and the details table on the 10.5 and 13.5 tog pages.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground max-w-prose">
          Prices and dates for each listing are on its own note. These are listing checks, not a sleep test, and a topper or pillow is not a treatment for back or neck pain.
        </p>
      </section>

      <section className="mt-10 max-w-3xl space-y-3 text-sm">
        <h2 className="text-2xl font-semibold tracking-tight">UK bed sizes, sheets and care</h2>
        <p>
          Every Silentnight and TEMPUR listing note on this page is for a UK double, 135 × 190 cm. If you have a single, king or super king bed, check the size menu on the live listing rather than assuming the price or depth is the same.
          US bed names such as Full or Queen do not match UK sizes, so a US review is not a reliable guide to fit. The <Link href="/blog/sleep-guides-for-us-readers" className="text-primary underline underline-offset-2">sleep guides for US readers</Link> page explains what carries over.
        </p>
        <p>
          A topper makes the bed deeper. The 5cm topper notes say to check that fitted sheets have at least 30cm pockets once the foam is added, and the 7cm notes say a typical 25–28cm UK mattress plus 7cm usually needs deep-pocket sheets of 35cm or more.
          Measure your mattress depth and add the topper depth before you order sheets.
        </p>
        <p>
          Care differs by product. The 2.5cm topper has a removable cover that the listing says is machine-washable at 40°C, while the foam core itself is not washed. The TEMPUR EASE listing disagrees with itself on cover washing, with one bullet saying 60°C and a heading saying up to 40°C, so follow the care label on the product.
          The anti-allergy protector notes record a 40°C wash, and the waterproof protector notes say to avoid fabric softener and high-heat tumble drying, which can damage the membrane. The Slumberdown pillow is wipe clean only, so a washable pillow protector helps keep it clean.
        </p>
        <p>
          If you are deciding between a new mattress and a cheaper fix, the NHS insomnia page says to make sure your mattress, pillows and covers are comfortable. A topper can change the surface of a mattress that is still supportive, but it cannot repair a dipped or sagging one.
          For a hot room, start with the <Link href="/blog/best-bedroom-temperature-uk" className="text-primary underline underline-offset-2">bedroom temperature guide</Link>. If your mind is what keeps you awake, the <Link href="/blog/sleep-anxiety-remedies" className="text-primary underline underline-offset-2">sleep anxiety guide</Link> is a better starting point than new bedding.
        </p>
      </section>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>

    </div>
  );
}
