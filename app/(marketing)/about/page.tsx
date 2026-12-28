import type { Metadata } from 'next';
import Link from 'next/link';
import { Newsletter } from '@/components/Newsletter';
import { ContactEmail } from '@/components/ContactEmail';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = pageMeta({
  title: 'About and how we research',
  description: 'Who writes SleepBetterHub, how listing notes are researched, that products are not tested, the sources we cite, and how shop links are labelled.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">About SleepBetterHub</h1>
      <p className="mt-3 text-xl text-muted-foreground">
        UK-focused guides to mouth tape, sleep masks, earplugs, pillows, and other sleep products.
        This site has not tested the products it lists.
      </p>

      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none text-[15px]">
        <p>
          SleepBetterHub is written by the site’s editorial team. Pages are based on the current product
          listing, the maker’s own description, and public sources such as the NHS, The Sleep Charity,
          and the Lullaby Trust when a baby’s room is the subject. We do not run a sleep clinic, and we
          do not have a tester panel. Older pages that named doctors or a 12-person trial were wrong.
          Those bylines and those test claims have been removed.
        </p>

        <h2 id="how-we-research">How we research</h2>
        <p>
          When a page mentions a product, it is a buying note, not a review and not a wear test.
          This site has not worn, installed, swallowed, or lab-tested the products it lists, and it
          does not publish star ratings or a tester-panel score. The full note is on the{' '}
          <Link href="/how-we-research">how we research</Link> page. The rules for corrections, and
          what we will not claim, are in the <Link href="/editorial-policy">editorial policy</Link>.
        </p>
        <p>Product notes are grouped by topic on the <Link href="/categories">categories page</Link>, which explains what each section covers.</p>
        <p>In short, a listing note is written like this:</p>
        <ul>
          <li>We open the shop page, usually an Amazon UK product page or a brand site, and write down the date.</li>
          <li>We record the buy-box price that day, and the list price if the page showed one, plus whether it said in stock.</li>
          <li>We quote what the title, the material or care field, the seller, and the safety text actually said, including when two fields on the same page disagree.</li>
          <li>If a later check of that page is blocked, the older dated figure stays, and the page says so.</li>
        </ul>
        <p>
          Prices will change. Confirm the buy box, the pack size, and the label before you pay.
        </p>

        <h2 id="sources">Sources</h2>
        <p>
          Health and bedroom advice on this site is taken from public pages we have opened, not from
          invented figures. The main ones are:
        </p>
        <ul>
          <li>
            <a href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/">NHS Every Mind Matters: how to fall asleep faster and sleep better</a>
          </li>
          <li>
            <a href="https://www.nhs.uk/conditions/insomnia/">NHS insomnia</a> (that page was last reviewed on 19 March 2024)
          </li>
          <li>
            <a href="https://www.nhs.uk/symptoms/snoring/">NHS snoring</a>
          </li>
          <li>
            <a href="https://www.nhs.uk/every-mind-matters/mental-health-issues/sleep/">NHS Every Mind Matters: sleep problems</a>, including the 7 to 9 hours figure for most healthy adults
          </li>
          <li>
            <a href="https://www.nhs.uk/conditions/jet-lag/">NHS jet lag</a>
          </li>
          <li>
            <a href="https://www.nhs.uk/conditions/sleep-apnoea/">NHS sleep apnoea</a>
          </li>
          <li>
            <a href="https://www.sleepfoundation.org/how-sleep-works/how-much-sleep-do-we-really-need">The Sleep Foundation: how much sleep adults need</a>, and other Sleep Foundation pages named on the guides that quote them
          </li>
          <li>
            <a href="https://thesleepcharity.org.uk/adults/sleep-environment/">The Sleep Charity: sleep environment</a>, including the 16-18°C (60-65°F) bedroom figure used on this site
          </li>
          <li>
            <a href="https://www.nhs.uk/best-start-in-life/baby/baby-basics/newborn-and-baby-sleeping-advice-for-parents/safe-sleep-advice-for-babies/">NHS safe sleep advice for babies</a>, and the Lullaby Trust, on pages about children’s rooms
          </li>
          <li>
            Official or specialist pages named on particular guides, including the Health and Safety Executive on shift work, Ofgem on unit rates, Energy Saving Trust, Electrical Safety First, the Royal Hospital for Children on weighted blankets, and Which? on duvet tog
          </li>
        </ul>
        <p>
          If a guide quotes one of those pages, it should link to it. This site does not invent a
          protocol or a statistic and then hang an NHS logo on it.
        </p>

        <h2 id="update-dates">Update dates</h2>
        <p>
          Each guide has a published date. Where a page has been revised, it also has an updated date.
          Product notes show the day the listing was opened, not a claim that the price is still the same.
          This About page was updated on 30 November 2026.
        </p>

        <h2>Our standards</h2>
        <ul>
          <li>Shop links are labelled. Amazon buttons go straight to Amazon UK with no affiliate tag. Some brand sites have no code, and the button says so.</li>
          <li>A price on a page is a price we read on that listing, with the date. It will move.</li>
          <li>We do not publish star ratings or customer review counts as if they were ours. Older numbers have been taken off the pages and out of the structured data.</li>
          <li>Every mouth tape page includes safety notes. Nothing here is medical advice.</li>
          <li>This site has not run product tests. Sentences that said we had have been removed.</li>
        </ul>

        <h2 id="affiliate-disclosure">Affiliate disclosure</h2>
        <p>
          Shop links on this site go straight to Amazon UK with no affiliate tag, or use a
          brand’s own code where one was provided. The Amazon UK Associates account this site used
          before was closed on 30 November 2026, so clicks do not earn a
          commission. This page does not claim that they do. You should not pay more because you
          clicked. Some buttons go to a brand site with no code, and the page says so.
        </p>

        <h2 id="medical-disclaimer">Medical and safety disclaimer</h2>
        <p className="rounded bg-amber-50 dark:bg-amber-950 p-4 text-sm border border-amber-200 dark:border-amber-900 text-amber-950 dark:text-amber-50">
          Nothing on this site is medical advice. Mouth taping can be dangerous for people with
          certain conditions, including untreated sleep apnoea, a blocked nose, or a respiratory
          condition such as COPD. Speak to a GP or a sleep specialist before you change your sleep
          routine, especially if you have or suspect a sleep disorder. If snoring comes with pauses,
          choking, or daytime sleepiness, that belongs with a GP, not with a shop button.
        </p>

        <h2>Who writes this</h2>
        <p>
          The byline on every guide is the SleepBetterHub editorial team. There is no doctor on staff
          to name. If a page describes a product, it should say whether that detail came from the
          listing or from a public source. If you want a correction, use the <Link href="/contact">Jobber request form</Link> on the contact page, the email link below, or read the <Link href="/editorial-policy">editorial policy</Link>.
        </p>
      </div>

      <div className="mt-12 border-t pt-10">
        <h3 className="font-semibold mb-3">Get the notes by email</h3>
        <Newsletter />
      </div>

      <div className="mt-12 text-xs text-muted-foreground">
        Questions or corrections? Use the <Link href="/contact" className="underline">Jobber request form</Link>, or email <ContactEmail className="underline" />.
        Privacy, cookies, and terms: <Link href="/privacy" className="underline">privacy</Link>, <Link href="/cookies" className="underline">cookies</Link>, <Link href="/terms" className="underline">terms</Link>.
      </div>
    </div>
  );
}
