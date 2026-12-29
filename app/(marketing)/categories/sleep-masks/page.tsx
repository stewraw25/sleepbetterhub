import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductsByCategory } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { ListingNotesTable } from '@/components/ListingNotesTable';
import { JsonLd } from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/schema';

export const metadata: Metadata = pageMeta({
  title: 'Best Sleep Masks UK 2027',
  description: 'UK sleep mask buying guide for 2027: contoured, silk, and side-sleeper masks compared from Amazon UK listings. Research-based notes, not a wear test.',
  path: '/categories/sleep-masks',
});

const sleepMaskFaqs = [
  {
    q: 'Which sleep mask is best for side sleepers?',
    a: 'This site does not rank masks. For side sleeping, the useful checks are whether a cup presses on the temple or eye and whether light leaks in beside the nose. Manta Pro is titled for side sleepers and describes C-shaped cups that sit flat against the temple. The side-sleeper mask guide covers the checks in more detail.',
  },
  {
    q: 'Can I put a sleep mask in the washing machine?',
    a: 'Only if the care label allows it. On the listings checked on 30 November 2026, Manta Pro’s care field said machine wash, while MyHalos 3D was hand wash only. Follow the label on the mask you receive.',
  },
  {
    q: 'Should I buy blackout curtains or a sleep mask?',
    a: 'Start with the window. NHS Every Mind Matters lists an eye mask after curtains are fully closed, so a mask is for light that is still left over. Blackout linings deal with the window itself.',
  },
  {
    q: 'Are the sleep mask prices on this page current?',
    a: 'They are dated readings from Amazon UK on 30 November 2026: £55.20 for Manta Pro, £9.99 for MyHalos 3D and £5.12 for Umisleep. Prices change, so confirm the current buy box before you order.',
  },
];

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
          Related problems have their own guides: <Link href="/blog/sleep-masks-and-migraines" className="text-primary underline underline-offset-2">sleep masks and migraines</Link>, <Link href="/blog/sleep-masks-for-lash-extensions" className="text-primary underline underline-offset-2">lash extensions</Link>, <Link href="/blog/weighted-sleep-mask" className="text-primary underline underline-offset-2">weighted masks</Link>, and <Link href="/blog/cooling-sleep-mask" className="text-primary underline underline-offset-2">cooling masks</Link>. If you are shopping for a child, read the age and supervision lines on each listing first, and see <Link href="/blog/sleep-masks-and-children" className="text-primary underline underline-offset-2">sleep masks and children</Link>.
          Caution notes also cover <Link href="/blog/sleep-masks-and-contact-lenses" className="text-primary underline underline-offset-2">contact lenses</Link>, <Link href="/blog/sleep-masks-and-hearing-aids" className="text-primary underline underline-offset-2">hearing aids</Link>, <Link href="/blog/sleep-masks-and-dry-eyes" className="text-primary underline underline-offset-2">dry eyes</Link>, and <Link href="/blog/sleep-masks-with-cpap" className="text-primary underline underline-offset-2">CPAP</Link>.
          If the strap or seal has gone, see <Link href="/blog/when-to-replace-a-sleep-mask" className="text-primary underline underline-offset-2">when to replace a sleep mask</Link>.
          If you have a blocked nose, see <Link href="/blog/sleep-masks-and-a-blocked-nose" className="text-primary underline underline-offset-2">sleep masks and a blocked nose</Link>.
          If a partner’s lamp or screen is still on, see <Link href="/blog/sleep-mask-and-a-partners-light" className="text-primary underline underline-offset-2">sleep mask and a partner’s light</Link>.
          If your eyes are red, sticky or gritty, see <Link href="/blog/sleep-masks-and-conjunctivitis" className="text-primary underline underline-offset-2">sleep masks and conjunctivitis</Link>.
          If you have had cataract surgery, see <Link href="/blog/sleep-masks-after-cataract-surgery" className="text-primary underline underline-offset-2">sleep masks after cataract surgery</Link>.
          If you have a stye, see <Link href="/blog/sleep-masks-and-a-stye" className="text-primary underline underline-offset-2">sleep masks and a stye</Link>.
          If you sleep in halls or a shared house, see <Link href="/blog/sleep-masks-for-shared-rooms-and-halls" className="text-primary underline underline-offset-2">sleep masks for shared rooms and halls</Link>.
        </p>
      </section>

      <section className="mt-10 mb-8 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-3">Match the problem to the kind of mask</h2>
        <p className="text-sm mb-4">
          Most mask questions are about leftover light, pressure on the face, travel, washing, a worn strap, a blocked nose, or a partner’s lamp.
          The list routes each one to the page on this site that goes into it. It is a reading guide, not a ranking.
        </p>
        <ul className="space-y-3 md:hidden">
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">Light still gets in after the curtains are closed</p>
            <p className="mt-2 text-sm text-muted-foreground">
              <Link href="/blog/blackout-curtains-uk" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Blackout curtains UK</Link> first, then the{' '}
              <Link href="/blog/best-sleep-mask-uk" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">UK sleep mask guide</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Whether the mask is described as blocking light at the nose bridge, and how the strap adjusts.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">A cup or pad presses on the temple or eye when you lie on your side</p>
            <p className="mt-2 text-sm text-muted-foreground">
              <Link href="/blog/best-sleep-mask-for-side-sleepers" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Best sleep mask for side sleepers</Link> and{' '}
              <Link href="/blog/contoured-sleep-mask" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">contoured masks</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Cup depth and shape. Manta describes C-shaped cups that sit flat against the temple; the other two listings describe 3D or curved cups.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">You want a mask for flights, trains or hotel rooms</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/best-sleep-mask-for-travel" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Best sleep mask for travel</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Whether the mask packs flat, and whether the strap has a bulky buckle that would press against a headrest.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">You wear eye make-up or lash extensions</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-masks-for-lash-extensions" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks for lash extensions</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Whether the cups leave space over the lashes, as the lash guide explains.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">Light headaches or migraines, or you want a cooler or heavier feel</p>
            <p className="mt-2 text-sm text-muted-foreground">
              <Link href="/blog/sleep-masks-and-migraines" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks and migraines</Link>,{' '}
              <Link href="/blog/cooling-sleep-mask" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">cooling masks</Link> and{' '}
              <Link href="/blog/weighted-sleep-mask" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">weighted masks</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Strap tension and weight. A mask is not a migraine treatment; speak to a GP or pharmacist about frequent migraines.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">You prefer silk against the skin</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/silk-sleep-mask" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Silk sleep mask</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Whether the listing says silk or “silk-like”, and the care line, which is often hand wash.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">The strap, seal or foam has worn out</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/when-to-replace-a-sleep-mask" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">When to replace a sleep mask</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">There is no NHS replace-by date. Replace the mask when it no longer blocks leftover light without a tight strap.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">A blocked nose, hay fever or a cold</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-masks-and-a-blocked-nose" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks and a blocked nose</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">A sleep mask is not a hay-fever or cold treatment. Loosen the strap if the nose feels sore.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">A partner still has a lamp, TV or phone on</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-mask-and-a-partners-light" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep mask and a partner’s light</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">Darken lamps and screens first. A mask is the extra step for leftover light.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">Red, sticky or gritty eyes</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-masks-and-conjunctivitis" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks and conjunctivitis</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">A sleep mask is not a conjunctivitis treatment. Follow the NHS page for the eyes themselves.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">After cataract surgery</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-masks-after-cataract-surgery" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks after cataract surgery</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">A sleep mask is not the plastic eye shield. Follow the hospital that treated you.</p>
          </li>
          <li className="rounded-xl border bg-card p-4">
            <p className="font-medium">A stye or a painful eyelid lump</p>
            <p className="mt-2 text-sm">
              <Link href="/blog/sleep-masks-and-a-stye" className="inline-flex min-h-11 items-center text-primary underline underline-offset-2">Sleep masks and a stye</Link>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">A mask is not a stye treatment and is not the warm flannel compress.</p>
          </li>
        </ul>
        <div className="hidden overflow-x-auto rounded-xl border md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="py-3 px-4 font-semibold">What is bothering you</th>
                <th className="py-3 px-4 font-semibold">Where to read next</th>
                <th className="py-3 px-4 font-semibold">What to check on the listing</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              <tr>
                <td className="py-3 px-4 font-medium">Light still gets in after the curtains are closed</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/blackout-curtains-uk" className="text-primary underline underline-offset-2">Blackout curtains UK</Link> first, then the{' '}
                  <Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">UK sleep mask guide</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Whether the mask is described as blocking light at the nose bridge, and how the strap adjusts.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">A cup or pad presses on the temple or eye when you lie on your side</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary underline underline-offset-2">Best sleep mask for side sleepers</Link> and{' '}
                  <Link href="/blog/contoured-sleep-mask" className="text-primary underline underline-offset-2">contoured masks</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Cup depth and shape. Manta describes C-shaped cups that sit flat against the temple; the other two listings describe 3D or curved cups.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">You want a mask for flights, trains or hotel rooms</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/best-sleep-mask-for-travel" className="text-primary underline underline-offset-2">Best sleep mask for travel</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Whether the mask packs flat, and whether the strap has a bulky buckle that would press against a headrest.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">You wear eye make-up or lash extensions</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-for-lash-extensions" className="text-primary underline underline-offset-2">Sleep masks for lash extensions</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Whether the cups leave space over the lashes, as the lash guide explains.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Light headaches or migraines, or you want a cooler or heavier feel</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-and-migraines" className="text-primary underline underline-offset-2">Sleep masks and migraines</Link>,{' '}
                  <Link href="/blog/cooling-sleep-mask" className="text-primary underline underline-offset-2">cooling masks</Link> and{' '}
                  <Link href="/blog/weighted-sleep-mask" className="text-primary underline underline-offset-2">weighted masks</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Strap tension and weight. A mask is not a migraine treatment; speak to a GP or pharmacist about frequent migraines.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">You prefer silk against the skin</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/silk-sleep-mask" className="text-primary underline underline-offset-2">Silk sleep mask</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Whether the listing says silk or “silk-like”, and the care line, which is often hand wash.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">The strap, seal or foam has worn out</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/when-to-replace-a-sleep-mask" className="text-primary underline underline-offset-2">When to replace a sleep mask</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">There is no NHS replace-by date. Replace the mask when it no longer blocks leftover light without a tight strap.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">A blocked nose, hay fever or a cold</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-and-a-blocked-nose" className="text-primary underline underline-offset-2">Sleep masks and a blocked nose</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">A sleep mask is not a hay-fever or cold treatment. Loosen the strap if the nose feels sore.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">A partner still has a lamp, TV or phone on</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-mask-and-a-partners-light" className="text-primary underline underline-offset-2">Sleep mask and a partner’s light</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">Darken lamps and screens first. A mask is the extra step for leftover light.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">Red, sticky or gritty eyes</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-and-conjunctivitis" className="text-primary underline underline-offset-2">Sleep masks and conjunctivitis</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">A sleep mask is not a conjunctivitis treatment. Follow the NHS page for the eyes themselves.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">After cataract surgery</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-after-cataract-surgery" className="text-primary underline underline-offset-2">Sleep masks after cataract surgery</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">A sleep mask is not the plastic eye shield. Follow the hospital that treated you.</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium">A stye or a painful eyelid lump</td>
                <td className="py-3 px-4 text-muted-foreground">
                  <Link href="/blog/sleep-masks-and-a-stye" className="text-primary underline underline-offset-2">Sleep masks and a stye</Link>
                </td>
                <td className="py-3 px-4 text-muted-foreground">A mask is not a stye treatment and is not the warm flannel compress.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-8 max-w-prose space-y-3 text-sm">
        <h2 className="text-2xl font-semibold tracking-tight">Straps, washing and UK/US listings</h2>
        <p>
          Sleep masks are not sold in bed sizes, so “sizing” here means the strap. Look for a strap described as adjustable, and note the closure: Umisleep uses hook and loop, which is easy to reset but can catch on hair.
          If you have a large head or thick hair, check whether the listing gives a strap length or says the strap stretches, rather than assuming one size fits everyone.
        </p>
        <p>
          Washing is where the three listings differ most. Manta Pro’s care field says machine wash, while MyHalos is hand wash only. Follow the care label that arrives with the mask, because a machine wash on a hand-wash-only foam cup can change its shape.
          The <Link href="/blog/how-to-wash-a-sleep-mask" className="text-primary underline underline-offset-2">how to wash a sleep mask</Link> guide sets out a gentle routine and what to avoid.
        </p>
        <p>
          If you are reading from the United States, the shape and care advice carries over, but the shop buttons and prices on this page are Amazon UK in pounds. The{' '}
          <Link href="/blog/sleep-guides-for-us-readers" className="text-primary underline underline-offset-2">sleep guides for US readers</Link> page explains what else changes between UK and US listings.
          Returns follow the retailer’s own policy, so read the returns line on the listing before you order, especially for a mask that touches the face.
        </p>
        <h3 className="text-lg font-semibold pt-2">Before you order a sleep mask</h3>
        <ul className="list-disc pl-5 space-y-2">
          <li>Close the curtains or blinds fully first; a mask is the extra step NHS Every Mind Matters lists for leftover light.</li>
          <li>Decide whether you sleep on your side, because that is where cup shape and strap bulk matter most.</li>
          <li>Read the material field, not just the title, if you react to certain fabrics or foams.</li>
          <li>Check the care line (machine wash or hand wash) and whether the strap is adjustable.</li>
          <li>Check the dated price and who sells and dispatches the listing, then confirm the current buy box.</li>
          <li>Keep adult masks away from babies, and do not use a mask if you cannot remove it yourself.</li>
        </ul>
      </section>

      <section className="mb-10 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Sleep mask questions</h2>
        <div className="space-y-5">
          {sleepMaskFaqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <JsonLd data={faqJsonLd(sleepMaskFaqs)} />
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
