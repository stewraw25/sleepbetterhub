import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactEmail } from '@/components/ContactEmail';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = pageMeta({
  title: 'Editorial policy',
  description:
    'SleepBetterHub’s editorial rules: no invented tests, reviews, prices or credentials, sources must be pages we have opened, and corrections are made when we are shown to be wrong.',
  path: '/editorial-policy',
});

export default function EditorialPolicyPage() {
  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Editorial policy', path: '/editorial-policy' }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">Editorial policy</h1>
      <p className="mt-3 text-xl text-muted-foreground">
        These are the rules this site tries to keep. They sit alongside{' '}
        <Link href="/about" className="text-primary underline underline-offset-2">about</Link>
        {' '}and{' '}
        <Link href="/how-we-research" className="text-primary underline underline-offset-2">how we research</Link>.
      </p>

      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none text-[15px]">
        <h2>Who writes this</h2>
        <p>
          Pages are written by the SleepBetterHub editorial team. There is no doctor, pharmacist, or sleep
          clinician on staff to name, and no one here has a medical title to display. We do not invent
          credentials, a tester panel, or a “12-person trial”. Older bylines that implied otherwise were
          wrong and have been removed.
        </p>

        <h2>What we will not claim</h2>
        <ul>
          <li>We have not tested products hands-on, unless a page can honestly say that we have, with the date. Today, that is not true of any listing on this site.</li>
          <li>We do not publish star ratings, or copy Amazon’s shopper scores, as if they were ours.</li>
          <li>We do not invent prices, stock, reviews, photographs of the product, or statistics.</li>
          <li>A price is a dated snapshot of a page we actually opened. If we could not open it, we do not guess.</li>
          <li>We do not make medical or treatment claims. Mouth tape, supplements, masks, and gadgets are not presented as treatments for insomnia, snoring, sleep apnoea, anxiety, or jet lag.</li>
          <li>JSON-LD on this site may use FAQ, Article, Breadcrumb, HowTo, Organization or WebSite markup. It does not use Review, AggregateRating, Product or Offer schema.</li>
        </ul>

        <h2>Sources</h2>
        <p>
          Health and bedroom figures must come from a public page we have opened, usually the NHS, the Sleep
          Foundation, or another official source named on the guide. If two official pages disagree, we
          attribute both and do not invent a third rule. The current source list is on the{' '}
          <Link href="/about#sources">about page</Link>.
        </p>

        <h2>Corrections</h2>
        <p>
          If something is wrong, use the <Link href="/contact">Jobber request form</Link> or email <ContactEmail />. We will correct factual errors, typo’d prices, and
          broken or drifted source links. When a guide’s body is meaningfully corrected after publication, the
          page should show an updated date. This policy does not promise a timed reply.
        </p>

        <h2>Shop links</h2>
        <p>
          Amazon UK links go straight to Amazon with no affiliate tag. The Associates account used before was closed on 30 November 2026, so
          those clicks may not currently earn a commission. We do not claim that they do. Brand-site buttons
          without a code are labelled as such. See the{' '}
          <Link href="/about#affiliate-disclosure">affiliate disclosure</Link>.
        </p>

        <h2>Medical disclaimer</h2>
        <p>
          Nothing on this site is medical advice. The longer safety note is on the{' '}
          <Link href="/about#medical-disclaimer">about page</Link>. If snoring comes with pauses, choking, or
          daytime sleepiness, that belongs with a GP.
        </p>

        <p className="text-sm text-muted-foreground">This page was published on 30 November 2026.</p>
      </div>
    </div>
  );
}
