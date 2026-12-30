import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AUTHOR_NAME } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'How we research',
  description:
    'How SleepBetterHub writes listing notes: products are not tested, prices are dated snapshots, and sources are public pages such as the NHS.',
  path: '/how-we-research',
});

export default function HowWeResearchPage() {
  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'How we research', path: '/how-we-research' }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">How we research</h1>
      <p className="mt-3 text-xl text-muted-foreground">
        When a page on this site mentions a product, it is a buying note, not a review and not a wear test.
        This site has not worn, installed, swallowed, or lab-tested the products it lists, and it does not
        publish star ratings or a tester-panel score.
      </p>

      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none text-[15px]">
        <p>
          SleepBetterHub is published by {AUTHOR_NAME}. He is not a doctor, and there is no tester panel.
          Older pages that named clinicians or a 12-person trial were wrong; those
          claims have been removed. If you want the short version of who writes the site, see the{' '}
          <Link href="/about">about page</Link>. The rules for corrections and what we will not claim are on
          the <Link href="/editorial-policy">editorial policy</Link>.
        </p>

        <h2>Listing notes</h2>
        <p>A product note is written like this:</p>
        <ul>
          <li>We open the shop page, usually an Amazon UK product page or a brand site, and write down the date.</li>
          <li>We record the buy-box price that day, and the list price if the page showed one, plus whether it said in stock.</li>
          <li>
            We quote what the title, the material or care field, the seller, and the safety text actually said,
            including when two fields on the same page disagree.
          </li>
          <li>A Resale or unclear buy box is not used as a new-item price.</li>
          <li>If a later check of that page is blocked, the older dated figure stays, and the page says so.</li>
        </ul>
        <p>
          Prices will change. Confirm the buy box, the pack size, and the label before you pay. This site does
          not invent a price, a stock status, or a shopper rating and present it as its own.
        </p>

        <h2>Health and bedroom advice</h2>
        <p>
          Advice about sleep, snoring, a bedroom, or a baby’s room is taken from public pages we have opened,
          not from invented figures. A guide should link to the page it quotes. The main sources are listed on
          the <Link href="/about#sources">about page</Link>. We do not invent a protocol or a statistic and
          then hang an NHS or Sleep Foundation logo on it.
        </p>
        <p>
          Nothing here is medical advice, a diagnosis, or a treatment. Mouth tape, a supplement, a mask, or a
          gadget is not presented as a cure for insomnia, snoring, or sleep apnoea.
        </p>

        <h2>Shop links</h2>
        <p>
          Shop links are labelled. Amazon UK buttons go straight to Amazon with no affiliate tag. The Amazon UK Associates
          account used for that tag was closed on 30 November 2026, so those clicks may not currently earn a
          commission. This page does not claim that they do. Some buttons go to a brand site with no code, and
          the product page says so. The longer wording is in the{' '}
          <Link href="/about#affiliate-disclosure">affiliate disclosure</Link>.
        </p>

        <h2>How a guide is put together</h2>
        <p>
          A useful guide starts with the question a reader actually has, then the published advice, then
          the listing notes if a product is involved. Comparison tables on this site compare what listings
          or official pages said. They are not scores from a wear test. FAQs repeat the same limits in
          shorter form. If two pages would answer the same question, the thinner URL is redirected to the
          stronger one.
        </p>

        <p className="text-sm text-muted-foreground">This page was updated on 30 December 2026.</p>
      </div>
    </div>
  );
}
