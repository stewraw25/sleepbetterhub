import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory, categoryLabels } from '@/lib/products';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';

export const metadata: Metadata = pageMeta({
  title: 'Sleep Product Categories',
  description: 'Browse UK listing notes for earplugs, sleep masks, nasal strips, sleep tech, bedding, toppers, protectors, and supplements, plus links to buying guides.',
  path: '/categories',
});

const categorySlugs = ['earplugs', 'sleep-masks', 'nasal', 'gadgets', 'mattresses', 'supplements', 'bedding'] as const;

const categorySummaries: Record<(typeof categorySlugs)[number], { summary: string; guideHref: string; guideLabel: string }> = {
  earplugs: {
    summary: 'Silicone, reusable, and mouldable earplug listings compared for side-sleeper ear pressure, stated attenuation ratings, and alarm audibility cautions.',
    guideHref: '/blog/best-earplugs-for-side-sleepers',
    guideLabel: 'Side-sleeper earplug guide',
  },
  'sleep-masks': {
    summary: 'Contoured 3D cup, side-sleeper strap, and blackout mask listings noted for eye-cavity depth, strap bulk, and washing instructions.',
    guideHref: '/blog/best-sleep-mask-for-side-sleepers',
    guideLabel: 'Side-sleeper mask guide',
  },
  nasal: {
    summary: 'External adhesive nasal strips and internal silicone dilators for readers who want to check non-tape nasal airflow options first.',
    guideHref: '/blog/mouth-tape-vs-nasal-strips-for-snoring',
    guideLabel: 'Mouth tape vs nasal strips',
  },
  gadgets: {
    summary: 'Wearable sleep-ring sizing kits and active bed-cooling systems, noting upfront costs, ongoing subscriptions, and what trackers can and cannot diagnose.',
    guideHref: '/blog/sleep-trackers-what-they-mean',
    guideLabel: 'What sleep trackers actually measure',
  },
  mattresses: {
    summary: 'UK double mattress toppers (2.5cm, 5cm, 7cm), waterproof and anti-allergy protectors, pillows, and seasonal duvet togs from 4.5 to 13.5.',
    guideHref: '/blog/best-mattress-topper-uk',
    guideLabel: 'UK mattress topper guide',
  },
  supplements: {
    summary: 'UK retail capsule notes for magnesium glycinate, L-theanine, and apigenin, focused on elemental labelling, NHS upper limits, and pharmacist checks.',
    guideHref: '/blog/sleep-supplements-stack-2026',
    guideLabel: 'Sleep supplements overview',
  },
  bedding: {
    summary: 'Eight Sleep Pod ecosystem add-ons — Base, Blanket, and Pillow Cover — with compatibility checks so you do not order an accessory that needs a Pod Hub.',
    guideHref: '/reviews/eight-sleep-pod-6',
    guideLabel: 'Eight Sleep Pod 6 notes',
  },
};

const problemRouting = [
  {
    problem: 'Early light or shift-work daylight',
    startWith: 'Blackout curtains and contoured sleep masks',
    categoryHref: '/categories/sleep-masks',
    categoryLabel: 'Sleep Masks',
    guideHref: '/blog/blackout-curtains-uk',
    guideLabel: 'Blackout curtains UK',
  },
  {
    problem: 'Partner snoring or street traffic',
    startWith: 'Low-profile earplugs or background white noise',
    categoryHref: '/categories/earplugs',
    categoryLabel: 'Earplugs',
    guideHref: '/blog/sleeping-with-a-partner-who-snores',
    guideLabel: 'Sleeping with a snoring partner',
  },
  {
    problem: 'Waking with a dry mouth (clear nose)',
    startWith: 'Nasal strips or mouth tape safety checks',
    categoryHref: '/mouth-tape',
    categoryLabel: 'Mouth Tape Hub',
    guideHref: '/blog/how-to-stop-mouth-breathing-at-night',
    guideLabel: 'Night-time mouth breathing',
  },
  {
    problem: 'Overheating or cold feet in UK bedrooms',
    startWith: 'Right duvet tog before paying for active cooling',
    categoryHref: '/categories/mattresses',
    categoryLabel: 'Mattresses & Bedding',
    guideHref: '/blog/what-tog-duvet',
    guideLabel: 'Duvet tog guide',
  },
  {
    problem: 'Firm mattress or pressure on hips/shoulders',
    startWith: 'Depth-matched mattress topper or protector check',
    categoryHref: '/categories/mattresses',
    categoryLabel: 'Toppers & Protectors',
    guideHref: '/blog/best-mattress-protector-uk',
    guideLabel: 'Mattress protector guide',
  },
];

export default function CategoriesIndex() {
  return (
    <div className="container py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Categories', path: '/categories' }]} />
      <h1 className="text-4xl font-semibold tracking-tighter mb-3">All Sleep Categories</h1>
      <p className="text-muted-foreground max-w-prose mb-6">
        Every category below groups our UK product listing notes alongside the plain-English buying guide for that problem.
        We do not run wear tests or award star scores; each note checks what the manufacturer or retailer actually states — sizes, materials, washing limits, subscriptions, and safety cautions — before you spend money.
      </p>
      <EvaluationNote className="mb-10 max-w-prose" />

      <div className="grid md:grid-cols-2 gap-5">
        {categorySlugs.map((slug) => {
          const products = getProductsByCategory(slug);
          const label = categoryLabels[slug];
          const meta = categorySummaries[slug];
          return (
            <div key={slug} className="rounded-2xl border bg-card p-7 hover:border-primary/50 transition flex flex-col justify-between">
              <div>
                <div className="text-sm text-primary font-medium tracking-widest">{products.length} LISTING NOTES</div>
                <Link href={`/categories/${slug}`} className="block text-3xl font-semibold tracking-tight mt-1 hover:text-primary transition">
                  {label}
                </Link>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{meta.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <Link href={`/categories/${slug}`} className="font-medium text-primary hover:underline">
                  Browse {label.toLowerCase()} →
                </Link>
                <Link href={meta.guideHref} className="text-muted-foreground underline underline-offset-2 hover:text-foreground">
                  {meta.guideLabel}
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Which category fits your sleep problem?</h2>
        <p className="text-sm text-muted-foreground max-w-prose mb-5">
          If you are not sure which product type to compare first, start with the physical bottleneck in your bedroom rather than buying a bundle.
          For persistent insomnia, loud snoring with breathing pauses, or daytime exhaustion, skip products and speak to your GP.
        </p>
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-3 px-4 font-semibold">Common bottleneck</th>
                <th className="py-3 px-4 font-semibold">Usual first check</th>
                <th className="py-3 px-4 font-semibold">Category notes</th>
                <th className="py-3 px-4 font-semibold">Buying guide</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {problemRouting.map((row) => (
                <tr key={row.problem}>
                  <td className="py-3 px-4 font-medium">{row.problem}</td>
                  <td className="py-3 px-4 text-muted-foreground">{row.startWith}</td>
                  <td className="py-3 px-4">
                    <Link href={row.categoryHref} className="text-primary underline underline-offset-2">{row.categoryLabel}</Link>
                  </td>
                  <td className="py-3 px-4">
                    <Link href={row.guideHref} className="text-primary underline underline-offset-2">{row.guideLabel}</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 rounded-2xl border bg-muted/30 p-6 max-w-3xl">
        <h2 className="text-lg font-semibold tracking-tight">How to read these category pages</h2>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
          Prices on UK listings move frequently, especially on Amazon UK and brand-direct sales. Every product page notes the date a price was checked or tells you plainly when no dated check is on file.
          Read <Link href="/how-we-research" className="text-primary underline underline-offset-2">how we research</Link> and our{' '}
          <Link href="/editorial-policy" className="text-primary underline underline-offset-2">editorial policy</Link> for how we separate manufacturer claims from NHS and Sleep Charity guidance.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          Quick links: <Link href="/mouth-tape" className="text-primary underline underline-offset-2">mouth tape comparison</Link>
          {' · '}
          <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">side-sleeper pillows</Link>
          {' · '}
          <Link href="/blog/best-pillow-for-back-sleepers" className="text-primary underline underline-offset-2">back-sleeper pillows</Link>
          {' · '}
          <Link href="/guides/bedroom-environment" className="text-primary underline underline-offset-2">bedroom environment hub</Link>
        </p>
      </section>
    </div>
  );
}
