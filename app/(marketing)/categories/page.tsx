import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory, categoryLabels } from '@/lib/products';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { JsonLd } from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/schema';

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
    guideHref: '/blog/sleep-supplements-stack-2027',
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
    categoryHref: '/blog/best-sleep-mask-uk',
    categoryLabel: 'Sleep Masks',
    guideHref: '/blog/blackout-curtains-uk',
    guideLabel: 'Blackout curtains UK',
  },
  {
    problem: 'Partner snoring or street traffic',
    startWith: 'Low-profile earplugs or background white noise',
    categoryHref: '/blog/best-earplugs-uk',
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

const categoryFaqs = [
  {
    q: 'Which sleep product category should I start with?',
    a: 'Start with the thing that actually disturbs your night, such as light, noise, temperature, a firm mattress or a blocked nose, rather than with a product bundle. The table on this page matches common problems to a first check. For insomnia that has lasted for months, loud snoring with breathing pauses, or daytime exhaustion, speak to a GP before buying anything.',
  },
  {
    q: 'Does SleepBetterHub test the products in these categories?',
    a: 'No. The listing notes check what the manufacturer or retailer states, such as sizes, materials, washing limits, subscriptions and safety cautions, and prices are dated readings from the shop. This is research, not a wear test, and this site does not publish star ratings.',
  },
  {
    q: 'Are the prices on these category pages current?',
    a: 'They are dated readings. Each product note says when its price was checked, or says plainly that no dated check is on file. Shop prices change often, so confirm the current price on the listing before you buy.',
  },
  {
    q: 'Do the category notes apply if I live in the United States?',
    a: 'The choosing advice usually carries over, but the shop buttons and prices are Amazon UK or UK brand sites, in pounds. US bed sizes, duvet names and supplement labels can differ. The sleep guides for US readers page explains what carries over and what does not.',
  },
];

/** Category hubs that were merged (301) or noindexed in the 28 Dec 2026 consolidation point at the kept page for that topic. */
const categoryHubOverrides: Record<string, string> = {
  'sleep-masks': '/blog/best-sleep-mask-uk',
  earplugs: '/blog/best-earplugs-uk',
  nasal: '/blog/mouth-tape-vs-nasal-strips-for-snoring',
  bedding: '/reviews/eight-sleep-pod-6',
  gadgets: '/blog/sleep-trackers-what-they-mean',
  supplements: '/blog/sleep-supplements-stack-2027',
};
function categoryHref(slug: string): string {
  return categoryHubOverrides[slug] ?? `/categories/${slug}`;
}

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
                <Link href={categoryHref(slug)} className="block text-3xl font-semibold tracking-tight mt-1 hover:text-primary transition">
                  {label}
                </Link>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{meta.summary}</p>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <Link href={categoryHref(slug)} className="font-medium text-primary hover:underline">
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

      <section className="mt-12 max-w-4xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">What each category page checks</h2>
        <p className="text-sm text-muted-foreground max-w-prose mb-5">
          Each category page is a set of listing notes, not a league table. The notes look for the details that most often catch buyers out in that product type, and they say when a listing contradicts itself.
          Use this table to see what to look for before you open a shop page.
        </p>
        <div className="overflow-x-auto rounded-2xl border bg-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-3 px-4 font-semibold">Category</th>
                <th className="py-3 px-4 font-semibold">Details the notes check</th>
                <th className="py-3 px-4 font-semibold">Cost or commitment to check</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/blog/best-earplugs-uk" className="text-primary underline underline-offset-2">Earplugs</Link></td>
                <td className="py-3 px-4 text-muted-foreground">Sizes or tip sizes in the pack, the material field as well as the title, and the stated noise rating and which rating system it uses.</td>
                <td className="py-3 px-4 text-muted-foreground">Reusable or disposable, and how long the listing says a pair lasts.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">Sleep masks</Link></td>
                <td className="py-3 px-4 text-muted-foreground">Cup shape and strap bulk for side sleepers, the material field, and whether care is hand wash or machine wash.</td>
                <td className="py-3 px-4 text-muted-foreground">Warranty lines where the listing gives one, and the returns terms on the shop page.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="text-primary underline underline-offset-2">Nasal strips and dilators</Link></td>
                <td className="py-3 px-4 text-muted-foreground">Whether the product sits on the outside of the nose or inside the nostrils, sizes supplied, and skin or fit cautions.</td>
                <td className="py-3 px-4 text-muted-foreground">Pack count, because strips are usually single use. See <Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="text-primary underline underline-offset-2">mouth tape vs nasal strips</Link>, or the reusable <Link href="/reviews/nasal-dilator-pro" className="text-primary underline underline-offset-2">Mute nasal dilator notes</Link>.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/blog/sleep-trackers-what-they-mean" className="text-primary underline underline-offset-2">Sleep tech and gadgets</Link></td>
                <td className="py-3 px-4 text-muted-foreground">Whether a shop button opens the product itself or an accessory such as a sizing kit, and what the maker says the device measures.</td>
                <td className="py-3 px-4 text-muted-foreground">Upfront price plus any monthly membership, and what still works if you stop paying it.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/categories/mattresses" className="text-primary underline underline-offset-2">Mattresses and bedding</Link></td>
                <td className="py-3 px-4 text-muted-foreground">UK bed size, topper depth, the water-resistance wording on protectors, pillow fill, and duvet tog.</td>
                <td className="py-3 px-4 text-muted-foreground">Extras such as deeper fitted sheets for a thick topper, and the care label for washing.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/blog/sleep-supplements-stack-2027" className="text-primary underline underline-offset-2">Supplements</Link></td>
                <td className="py-3 px-4 text-muted-foreground">The amount per capsule or serving, elemental figures on mineral labels, and capsule count.</td>
                <td className="py-3 px-4 text-muted-foreground">Cost per capsule, and a pharmacist check before use. Supplements are not a treatment for insomnia.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium"><Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Eight Sleep accessories</Link></td>
                <td className="py-3 px-4 text-muted-foreground">Whether an add-on needs a Pod, and whether it heats or cools actively or is a passive layer.</td>
                <td className="py-3 px-4 text-muted-foreground">The cost of the core Pod system before any add-on, and compatibility with your Pod generation.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Guides for problems that are not about a product</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Some sleep problems are better handled by changing a routine than by buying something. If your mind races when you get into bed, read the{' '}
          <Link href="/blog/sleep-anxiety-remedies" className="text-primary underline underline-offset-2">sleep anxiety guide</Link>, which covers worry at bedtime, clock-watching and tracker anxiety, and says when to speak to a GP.
          If the difficulty is dropping off, <Link href="/blog/how-to-fall-asleep-fast-naturally" className="text-primary underline underline-offset-2">how to fall asleep faster naturally</Link> covers wake times, light, temperature and what to do if you are still awake after about 20 minutes.
          The <Link href="/blog/bedtime-routine-uk" className="text-primary underline underline-offset-2">UK bedtime routine and sleep hygiene checklist</Link> brings those habits together.
        </p>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          For timing problems, see <Link href="/blog/january-sleep-routine-uk" className="text-primary underline underline-offset-2">getting your sleep back on track in January</Link> and{' '}
          <Link href="/blog/clocks-go-forward-sleep-2027" className="text-primary underline underline-offset-2">clocks go forward 2027</Link>.
          If you are in the United States, the advice on this page still applies, but the shop buttons on this site go to Amazon UK or UK brand sites, and prices are in pounds.
        </p>
      </section>

            <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Bedroom environment: darker, quieter, cooler</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          NHS Every Mind Matters says you may sleep more easily in a room that is quiet, dark and cool. These UK guides cover each part of that: <Link href="/blog/best-bedroom-temperature-uk" className="text-primary underline underline-offset-2">bedroom temperature in the UK</Link>, <Link href="/blog/blackout-curtains-uk" className="text-primary underline underline-offset-2">blackout curtains and blinds</Link>, <Link href="/blog/white-noise-machines-uk" className="text-primary underline underline-offset-2">white noise machines</Link>, <Link href="/blog/sunrise-alarm-clocks-uk" className="text-primary underline underline-offset-2">sunrise alarm clocks</Link>, <Link href="/blog/best-earplugs-uk" className="text-primary underline underline-offset-2">earplugs for sleep</Link>, <Link href="/blog/hot-sleepers-temperature-solutions" className="text-primary underline underline-offset-2">hot sleepers</Link>, <Link href="/blog/what-tog-duvet" className="text-primary underline underline-offset-2">what tog duvet do I need</Link>, and <Link href="/categories/mattresses" className="text-primary underline underline-offset-2">mattresses and bedding</Link>.
        </p>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          For the bed itself: <Link href="/blog/best-mattress-topper-uk" className="text-primary underline underline-offset-2">mattress toppers</Link>, <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">mattress protectors</Link>, <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">pillows for side sleepers</Link>, <Link href="/blog/best-pillow-for-back-sleepers" className="text-primary underline underline-offset-2">pillows for back sleepers</Link>, <Link href="/blog/best-pillow-for-stomach-sleepers" className="text-primary underline underline-offset-2">pillows for stomach sleepers</Link>, <Link href="/blog/how-often-to-replace-pillows-and-mattress" className="text-primary underline underline-offset-2">how often to replace pillows and mattresses</Link>, <Link href="/blog/weighted-blankets-uk" className="text-primary underline underline-offset-2">weighted blankets</Link>, and <Link href="/blog/hot-water-bottle-vs-electric-blanket" className="text-primary underline underline-offset-2">hot water bottle vs electric blanket</Link>.
        </p>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
          For routine, timing and particular situations: <Link href="/blog/bedtime-routine-uk" className="text-primary underline underline-offset-2">bedtime routine and sleep hygiene checklist</Link>, <Link href="/blog/how-much-sleep-do-i-need" className="text-primary underline underline-offset-2">how much sleep do I need</Link>, <Link href="/blog/caffeine-and-sleep" className="text-primary underline underline-offset-2">caffeine and sleep</Link>, <Link href="/blog/alcohol-and-sleep" className="text-primary underline underline-offset-2">alcohol and sleep</Link>, <Link href="/blog/sleep-and-screens" className="text-primary underline underline-offset-2">sleep and screens</Link>, <Link href="/blog/exercise-and-sleep" className="text-primary underline underline-offset-2">exercise and sleep</Link>, <Link href="/blog/napping-and-sleep" className="text-primary underline underline-offset-2">napping and sleep</Link>, <Link href="/blog/shift-worker-daytime-sleep" className="text-primary underline underline-offset-2">daytime sleep for shift workers</Link>, <Link href="/blog/sleeping-with-a-partner-who-snores" className="text-primary underline underline-offset-2">sleeping next to someone who snores</Link>, <Link href="/blog/how-to-sleep-with-a-cold" className="text-primary underline underline-offset-2">how to sleep with a cold</Link>, <Link href="/blog/waking-up-at-3am" className="text-primary underline underline-offset-2">waking up at 3am</Link>, <Link href="/blog/menopause-and-sleep" className="text-primary underline underline-offset-2">menopause and sleep</Link>, <Link href="/blog/teen-sleep" className="text-primary underline underline-offset-2">sleep for teenagers</Link>, <Link href="/blog/kids-blackout-and-night-lights" className="text-primary underline underline-offset-2">children’s bedrooms</Link>, and <Link href="/blog/sleep-myths-debunked-2027" className="text-primary underline underline-offset-2">sleep myths</Link>.
        </p>
      </section>

<section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Listing notes that are easy to miss</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          A few product notes answer a narrow question and are worth reading before you order:
        </p>
        <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-muted-foreground">
          <li>
            <Link href="/reviews/oura-ring-4" className="text-primary underline underline-offset-2">Oura Ring Gen3 sizing kit</Link>: the shop button opens the sizing kit, not a ring, and the notes explain the membership cost.
          </li>
          <li>
            <Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Eight Sleep Blanket</Link>: a passive top layer designed to pair with a Pod, not a separately cooled blanket.
          </li>
          <li>
            <Link href="/reviews/magnesium-glycinate-sleep" className="text-primary underline underline-offset-2">EVO Nutrition Magnesium Glycinate</Link>: why the elemental magnesium figure matters more than the compound weight in the title.
          </li>
          <li>
            Mattress protectors differ in their water-resistance wording:{' '}
            <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">Waterproof</Link>,{' '}
            <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">Supersoft</Link> and{' '}
            <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">Anti-Allergy</Link> notes.
          </li>
          <li>
            Mouth tape listings each have their own notes, including <Link href="/reviews/zzztape" className="text-primary underline underline-offset-2">ZZZTape</Link>,{' '}
            <Link href="/reviews/sayless" className="text-primary underline underline-offset-2">SayLess</Link> and <Link href="/reviews/mytape" className="text-primary underline underline-offset-2">MyoTape</Link>. Read <Link href="/blog/is-mouth-tape-safe" className="text-primary underline underline-offset-2">is mouth tape safe</Link> first.
          </li>
        </ul>
      </section>

      <section className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Questions about these categories</h2>
        <div className="space-y-5">
          {categoryFaqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <JsonLd data={faqJsonLd(categoryFaqs)} />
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
          <Link href="/categories" className="text-primary underline underline-offset-2">bedroom environment hub</Link>
        </p>
      </section>
    </div>
  );
}
