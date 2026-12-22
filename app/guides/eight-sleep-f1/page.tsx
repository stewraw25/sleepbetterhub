import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { getInternalAffiliateLink, SPONSORED_REL } from '@/lib/affiliates';
import { JsonLd } from '@/components/JsonLd';
import { EvaluationNote } from '@/components/EvaluationNote';
import { pageMeta } from '@/lib/seo';
import { breadcrumbJsonLd, faqJsonLd } from '@/lib/schema';
import { getSiteUrl } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Eight Sleep and Formula 1: What Buyers Should Check',
  description: 'This site has not verified Formula 1 or athlete claims for Eight Sleep. Here is what UK buyers should actually check on Pod 6, accessories, and lower-cost alternatives.',
  path: '/guides/eight-sleep-f1',
  type: 'article',
});

const faqs = [
  {
    q: 'Has SleepBetterHub verified that Formula 1 teams or drivers use Eight Sleep?',
    a: 'No. Earlier text on this URL mentioned Formula 1 teams and athlete recovery, and we removed those claims because we had not verified them against primary sources. Sponsorship or marketing mentions are not independent evidence that a cooling cover will improve your sleep.',
  },
  {
    q: 'Do you need the Eight Sleep Base, Blanket, or Pillow Cover to use a Pod 6?',
    a: 'No. The Pod 6 Cover is the core temperature-controlled layer that fits over an existing mattress. The Base, Blanket, and Pillow Cover are optional add-ons in the same ecosystem, and you should confirm exact model compatibility on Eight Sleep’s UK site before ordering any accessory.',
  },
  {
    q: 'What should UK buyers check before spending £2,000+ on active bed cooling?',
    a: 'Check UK mattress dimensions against Eight Sleep’s size chart, the ongoing Autopilot membership fee required for app features and extended warranty, bedroom floor space for the water Hub, and whether simpler fixes like a 4.5 tog duvet and a 16–18°C room already solve night-time overheating.',
  },
];

export default function EightSleepF1Guide() {
  const affiliateLink = getInternalAffiliateLink('eight-sleep-pod-6');
  const site = getSiteUrl();

  return (
    <div className="bg-background">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Eight Sleep Pod 6', path: '/reviews/eight-sleep-pod-6' },
          { name: 'Eight Sleep and Formula 1', path: '/guides/eight-sleep-f1' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Eight Sleep and Formula 1: not verified here, and what UK buyers should check instead',
          description: 'This site has not verified Formula 1 or athlete claims for Eight Sleep. Here is what UK buyers should actually check on Pod 6, accessories, and lower-cost alternatives.',
          image: [`${site}/images/eight-sleep-pod.jpg`],
          datePublished: '2026-09-25',
          dateModified: '2026-12-22',
          author: { '@type': 'Organization', name: 'SleepBetterHub Editorial Team' },
          publisher: {
            '@type': 'Organization',
            name: 'SleepBetterHub',
            url: site,
            logo: { '@type': 'ImageObject', url: `${site}/images/logo.jpg` },
          },
          mainEntityOfPage: `${site}/guides/eight-sleep-f1`,
        }}
      />
      <JsonLd data={faqJsonLd(faqs)} />

      <div className="border-b bg-muted/30">
        <div className="container py-12 md:py-16">
          <Link href="/reviews/eight-sleep-pod-6" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Pod 6 notes
          </Link>
          <div className="max-w-3xl">
            <Badge variant="outline" className="mb-3">Buyer Clarification</Badge>
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter">Eight Sleep and Formula 1: not verified here</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              Older copy on this page claimed Formula 1 teams and professional athletes rely on Eight Sleep for recovery.
              We removed those claims because this site has not verified them — and celebrity or motorsport mentions are a poor reason to spend over £2,000 on a bed cover.
            </p>
            <EvaluationNote className="mt-4 max-w-prose" />
          </div>
        </div>
      </div>

      <div className="container py-10">
        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8">
          <div className="lg:col-span-7">
            <div className="prose max-w-none">
              <h2>Why we took the Formula 1 claims down</h2>
              <p>
                An earlier draft of this guide asserted that Eight Sleep supplies Pod systems to Formula 1 teams, that drivers use them to speed up recovery between races, and that motorsport adoption proves the system works.
                Under our <Link href="/editorial-policy">editorial policy</Link>, we do not leave unverified endorsement claims on the site.
                Even where a brand holds a genuine sports sponsorship, paid partnerships do not measure how a water-cooled cover performs in an ordinary UK bedroom, how loud the bedside Hub sounds to a light sleeper, or whether the subscription cost feels worthwhile after year one.
              </p>
              <p>
                Nothing on this page is a hands-on test of the Pod 6, and nothing here is medical or athletic-performance advice.
              </p>

              <h2>What the Pod 6 listing actually states</h2>
              <p>
                Our <Link href="/reviews/eight-sleep-pod-6">Eight Sleep Pod 6 notes</Link> summarise what Eight Sleep itself publishes on its UK storefront: an active water-circulating cover that fits over your existing mattress, with a manufacturer-stated temperature range of 12°C to 43°C (about 54°F to 109°F) and dual-zone control for couples.
                Those numbers are the brand’s own specifications, not measurements from this site.
                On our 30 November 2026 UK check, the Pod 6 Cover was listed at £2,099 during a sale (against a £2,499 standard price), before the required Autopilot membership.
              </p>

              <h2>Pod 6 vs accessories vs low-cost UK cooling fixes</h2>
              <p>
                Before adding Eight Sleep accessories or ordering the cover at all, compare what each layer actually does and check whether basic UK bedroom adjustments solve the problem for a fraction of the price.
              </p>
            </div>

            <div className="my-6 overflow-x-auto rounded-2xl border bg-card">
              <table className="w-full text-left text-sm">
                <thead className="border-b bg-muted/40 text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="py-3 px-4 font-semibold">Option</th>
                    <th className="py-3 px-4 font-semibold">Role in the bed</th>
                    <th className="py-3 px-4 font-semibold">Requires a Pod?</th>
                    <th className="py-3 px-4 font-semibold">Notes page</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  <tr>
                    <td className="py-3 px-4 font-medium">Eight Sleep Pod 6 Cover</td>
                    <td className="py-3 px-4 text-muted-foreground">Active water heating/cooling mattress cover + bedside Hub</td>
                    <td className="py-3 px-4 text-muted-foreground">Core unit</td>
                    <td className="py-3 px-4"><Link href="/reviews/eight-sleep-pod-6" className="text-primary underline underline-offset-2">Pod 6 notes</Link></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Eight Sleep Base</td>
                    <td className="py-3 px-4 text-muted-foreground">Matched bed base with cable routing and airflow clearance</td>
                    <td className="py-3 px-4 text-muted-foreground">Built for Pod ecosystem</td>
                    <td className="py-3 px-4"><Link href="/reviews/eight-sleep-base" className="text-primary underline underline-offset-2">Base notes</Link></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Eight Sleep Blanket</td>
                    <td className="py-3 px-4 text-muted-foreground">Breathable top blanket styled to pair with a cooled cover</td>
                    <td className="py-3 px-4 text-muted-foreground">Optional add-on</td>
                    <td className="py-3 px-4"><Link href="/reviews/eight-sleep-blanket" className="text-primary underline underline-offset-2">Blanket notes</Link></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Eight Sleep Pillow Cover</td>
                    <td className="py-3 px-4 text-muted-foreground">Dedicated pillow layer sized for the Eight Sleep system</td>
                    <td className="py-3 px-4 text-muted-foreground">Check Pod compatibility</td>
                    <td className="py-3 px-4"><Link href="/reviews/eight-sleep-pillow-cover" className="text-primary underline underline-offset-2">Pillow Cover notes</Link></td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-medium">Low-cost UK bedroom fixes</td>
                    <td className="py-3 px-4 text-muted-foreground">4.5 tog duvet, breathable cotton protector, 16–18°C room</td>
                    <td className="py-3 px-4 text-muted-foreground">No</td>
                    <td className="py-3 px-4"><Link href="/blog/hot-sleepers-temperature-solutions" className="text-primary underline underline-offset-2">Hot sleepers guide</Link></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="prose max-w-none">
              <h2>Five checks for UK buyers before ordering</h2>
              <ul>
                <li><strong>Total cost with Autopilot membership:</strong> confirm the annual subscription tier on Eight Sleep’s UK checkout and check which features stop working if you cancel.</li>
                <li><strong>UK mattress sizing:</strong> UK Double, King, and Super King dimensions differ from US Queen and King; verify exact centimetres on the size chart before paying.</li>
                <li><strong>Bedside Hub footprint and maintenance:</strong> check where the water tower sits next to the bed, how often water or priming cartridges are replaced, and the UK warranty terms.</li>
                <li><strong>Trial and return conditions:</strong> read the exact UK return window and whether return shipping or restocking rules apply.</li>
                <li><strong>Fix the cheap basics first:</strong> The Sleep Charity recommends a bedroom around 16–18°C. Many hot sleepers get a bigger improvement from stepping down a <Link href="/blog/what-tog-duvet">duvet tog</Link> or checking <Link href="/blog/best-bedroom-temperature-uk">bedroom temperature</Link> than from buying active sleep tech.</li>
              </ul>

              <h2>Frequently asked questions</h2>
              {faqs.map((item) => (
                <div key={item.q} className="mb-4">
                  <h3>{item.q}</h3>
                  <p>{item.a}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border bg-card p-6">
              <h3 className="font-semibold text-xl tracking-tight mb-2">Pod 6 notes</h3>
              <p className="text-muted-foreground mb-4">
                Read the full UK notes for the cover: what Eight Sleep describes, the listed price, and what this site has not checked.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/reviews/eight-sleep-pod-6" className={cn(buttonVariants({ size: 'lg' }), 'w-full sm:w-auto')}>
                  Read the Pod 6 notes <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <a href={affiliateLink} target="_blank" rel={SPONSORED_REL} className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'w-full sm:w-auto')}>
                  Shop Eight Sleep UK
                </a>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Brand-site link. No affiliate code is attached yet.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-20 space-y-6">
              <div className="rounded-2xl overflow-hidden border bg-card">
                <div className="aspect-[4/3] relative">
                  <Image
                    src="/images/eight-sleep-pod.jpg"
                    alt="Eight Sleep Pod cover on a bed"
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="font-semibold mb-1">Eight Sleep Pod 6</div>
                  <div className="text-sm text-muted-foreground mb-3">Temperature-controlled cover. Not tested on this site.</div>
                  <div className="text-2xl font-semibold tracking-tight">Listed from £2,099 (was £2,499, 30 Nov 2026)</div>
                  <a href={affiliateLink} target="_blank" rel={SPONSORED_REL} className={cn(buttonVariants(), 'mt-3 w-full')}>
                    Shop Eight Sleep UK
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <Link href="/reviews/eight-sleep-pod-6" className="text-sm text-primary hover:underline block">
                  Pod 6 notes →
                </Link>
                <Link href="/categories/bedding" className="text-sm text-primary hover:underline block">
                  Eight Sleep accessories →
                </Link>
                <Link href="/blog/hot-sleepers-temperature-solutions" className="text-sm text-primary hover:underline block">
                  Hot sleepers guide →
                </Link>
                <Link href="/blog/best-bedroom-temperature-uk" className="text-sm text-primary hover:underline block">
                  UK bedroom temperature guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
