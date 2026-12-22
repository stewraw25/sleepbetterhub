import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { JsonLd } from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/schema';
import { UsReaderNote } from '@/components/UsReaderNote';

const FAQS = [
  {
    q: 'What is the best mouth tape?',
    a: 'There is not one best mouth tape. Choose by shape: a strip over the lips, a strip around the lips, or a vented strip. Then check whether the listing mentions a beard or a CPAP mask, and whether you can breathe through your nose while awake. This site does not rank a winner and has not tested the products.',
  },
  {
    q: 'What is the best mouth tape for sleeping?',
    a: 'There is not one best mouth tape for sleeping. Start with the shape: over the lips, around the lips, or vented. Only try a strip if you can breathe through your nose while awake. This site does not rank a winner and has not tested overnight hold. See a GP if snoring comes with pauses, choking, or daytime sleepiness.',
  },
  {
    q: 'What is the best mouth tape for CPAP?',
    a: 'Some listings, including Hostage Tape and SomniFix, say they are PAP-friendly or designed to work with a CPAP mask. SomniFix’s UK page says a vented strip can help reduce mouth leaks. Those are the makers’ claims, not a test. Ask the sleep clinic or CPAP provider that looks after the mask before you add a strip. Mouth tape is not a treatment for sleep apnoea. A longer caution note is in the mouth tape with CPAP guide.',
  },
  {
    q: 'What is the best CPAP mouth tape?',
    a: 'Some listings, including Hostage Tape and SomniFix, say they are PAP-friendly or designed to work with a CPAP mask. SomniFix’s UK page says a vented strip can help reduce mouth leaks. Those are the makers’ claims, not a test. Ask the sleep clinic or CPAP provider that looks after the mask before you add a strip. Mouth tape is not a treatment for sleep apnoea. A longer caution note is in the mouth tape with CPAP guide.',
  },
  {
    q: 'Is mouth tape safe if I have sleep apnoea?',
    a: 'Do not use mouth tape for untreated sleep apnoea, or if you cannot breathe through your nose, unless a clinician who knows your case has said otherwise. Mouth tape does not treat sleep apnoea, insomnia, or a blocked nose. Snoring with pauses, choking, or daytime sleepiness belongs with a GP, not a shop button.',
  },
  {
    q: 'What is the best mouth tape for beards?',
    a: 'Hostage Tape and SomniFix are the listings tagged for beards on this site. That is a label, not a hold test. On 30 November 2026, Hostage Tape’s Amazon title said “for Women” while the bullets still talked about facial hair, so read both before you buy. On 5 December 2026 MyoTape’s medium sensitive-skin pack was temporarily out of stock at £14.99, and the beard pack was £14.99 and in stock. The button here is still the medium pack, not the beard pack.',
  },
  {
    q: 'Can mouth tape stop snoring?',
    a: 'If the aim is quieter snoring, start with the nose, not the tape. NHS advice, followed in the mouth tape vs nasal strips guide, lists a chin strap or a vestibular shield if your mouth falls open, and a nasal strip or dilator if the nose is blocked. Mouth tape has limited published evidence. It is not a snoring cure.',
  },
  {
    q: 'Does mouth taping help with insomnia or sleep anxiety?',
    a: 'This site has not tested that. Mouth tape is not a treatment for insomnia or anxiety. The sleep hygiene and sleep anxiety guides on this site cover habits separately.',
  },
  {
    q: 'How long does it take to get used to mouth taping?',
    a: 'This site has not measured an adaptation period. Only try it when you can breathe through your nose while awake, and stop if it feels wrong.',
  },
  {
    q: 'What is the best mouth tape for side sleepers?',
    a: 'Dream Recovery is listed for side sleepers and sensitive skin. That is a label, not a hold test. This site has not tested whether it stays on. There is a separate mouth-tape guide for side sleepers on this site.',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Best Mouth Tape UK: Types, CPAP, Safety',
  description: 'How to choose mouth tape in the UK: strip types, CPAP, beards, snoring, and safety notes. This is a comparison, not a test, and it does not rank a winner.',
  path: '/mouth-tape',
});

export default function MouthTapeLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="border-b bg-muted/30">
        <div className="container py-12 md:py-16">
          <div className="max-w-3xl">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Mouth tape', path: '/mouth-tape' },
              ]}
            />
            <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tighter">Best mouth tape in the UK: types, CPAP, beards, and safety</h1>
            <p className="mt-3 text-lg text-muted-foreground">
              There is not one best mouth tape for sleeping. The useful choice is the shape — a strip over the lips, a strip around them, or a vented strip — plus whether the listing is tagged for a beard or a CPAP mask, and whether you can already breathe through your nose while you are awake. This hub compares those types and the safety notes that apply before anyone tries a tape. It does not rank a winner, and this site has not tested the products. For a step-by-step way to choose a design, read the{' '}
              <Link href="/blog/best-mouth-tape-2026" className="text-primary underline underline-offset-2">2026 buying guide</Link>.
            </p>
            <EvaluationNote className="mt-4" />
          </div>
        </div>
      </div>

      <div className="container max-w-3xl py-10 space-y-8 text-[15px] leading-relaxed">
        <section>
          <UsReaderNote />

          <h2 className="text-2xl font-semibold tracking-tight">Types of mouth tape</h2>
          <p className="mt-3 text-muted-foreground">
            The products on this page fall into three shapes. The labels come from the listings and the makers’ own descriptions, not from a wear test.
          </p>
          <ul className="mt-3 list-disc pl-5 space-y-2 text-muted-foreground">
            <li>
              <strong className="text-foreground">A strip over the lips.</strong> It covers the mouth. <Link href="/reviews/hostage-tape" className="text-primary underline underline-offset-2">Hostage Tape</Link> is this shape. On 30 November 2026 the Amazon UK title said “for Women”, colour Rose, and the bullets still said beard-friendly and PAP-friendly.
            </li>
            <li>
              <strong className="text-foreground">A strip around the lips.</strong> <Link href="/reviews/mytape" className="text-primary underline underline-offset-2">MyoTape</Link> is Oxygen Advantage’s design. It is meant to surround the mouth with elastic tension rather than seal the lips. The Amazon button is the sensitive-skin, medium pack, 30 nights. That is not a children’s pack.
            </li>
            <li>
              <strong className="text-foreground">A vented strip.</strong> <Link href="/reviews/somnifix" className="text-primary underline underline-offset-2">SomniFix</Link> has a small hole in the centre of a wider strip. The brand’s UK page calls this a safety vent and says the strip is designed to work with a CPAP mask. Amazon UK’s listing was re-opened later on 30 November 2026 and was still currently unavailable, so the shop button goes to the brand site and is not commissioned.
            </li>
          </ul>
          <p className="mt-3 text-muted-foreground">
            <Link href="/reviews/dream-recovery" className="text-primary underline underline-offset-2">Dream Recovery</Link>, <Link href="/reviews/zzztape" className="text-primary underline underline-offset-2">ZzzTape</Link>, and <Link href="/reviews/sayless" className="text-primary underline underline-offset-2">SayLess</Link> sell from their own sites. Those buttons have no affiliate code, and the product pages say so.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">What is the best mouth tape?</h2>
          <p className="mt-3 text-muted-foreground">
            There is not one best mouth tape. Choose by shape: a strip over the lips, a strip around the lips, or a vented strip. Then check whether the listing mentions a beard or a CPAP mask, and whether you can breathe through your nose while awake. This site does not rank a winner and has not tested the products. Before buying, the{' '}
            <Link href="/blog/mouth-taping-benefits-risks" className="text-primary underline underline-offset-2">mouth taping benefits and risks</Link> guide explains how to weigh the claims sellers make.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">What is the best mouth tape for sleeping?</h2>
          <p className="mt-3 text-muted-foreground">
            There is not one best mouth tape for sleeping. Start with the shape: over the lips, around the lips, or vented. Only try a strip if you can breathe through your nose while awake. This site does not rank a winner and has not tested overnight hold. See a GP if snoring comes with pauses, choking, or daytime sleepiness.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Who it may suit, and who should not use it</h2>
          <p className="mt-3 text-muted-foreground">
            Mouth tape is only worth considering if you can already breathe through your nose while you are awake. It does not treat sleep apnoea, insomnia, or a blocked nose. Do not use it if you cannot breathe through your nose, or if you have untreated sleep apnoea or another breathing disorder, unless a clinician who knows your case has said otherwise. This is not medical advice. The safety notes on each product page repeat this. There is also a standalone guide:{' '}
            <Link href="/blog/is-mouth-tape-safe" className="text-primary underline underline-offset-2">is mouth tape safe?</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Beards and stubble</h2>
          <p className="mt-3 text-muted-foreground">
            Hostage Tape and SomniFix are the listings tagged for beards on this site. That is a label, not a hold test. On 30 November 2026, Hostage Tape’s Amazon title said “for Women” while the bullets still talked about facial hair, so read both before you buy. On 5 December 2026 MyoTape’s medium sensitive-skin pack was temporarily out of stock at £14.99, and the beard pack was £14.99 and in stock. The button here is still the medium pack, not the beard pack.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">What is the best mouth tape for CPAP?</h2>
          <p className="mt-3 text-muted-foreground">
            There is not one best mouth tape for CPAP, and this site does not rank one. Some listings, including Hostage Tape and SomniFix, say they are PAP-friendly or designed to work with a CPAP mask. SomniFix’s UK page says a vented strip can help reduce mouth leaks. Those are the makers’ claims, not a test. This site has not used a strip with a CPAP mask.
          </p>
          <p className="mt-3 text-muted-foreground">
            If you already have a prescribed mask, talk to the sleep clinic or CPAP provider that looks after it before you add a strip. The{' '}
            <a href="https://www.nhs.uk/conditions/sleep-apnoea/" className="text-primary underline underline-offset-2">NHS sleep apnoea page</a>
            {' '}says a CPAP machine gently pumps air into a mask over the nose, or the nose and mouth, that you should try to keep using it, and that you should tell your doctor if it is uncomfortable. Mouth tape is not listed among the other treatments on that page, and it is not a treatment for sleep apnoea. There is a longer caution note in{' '}
            <Link href="/blog/mouth-tape-with-cpap" className="text-primary underline underline-offset-2">mouth tape with CPAP: what to know</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">Snoring</h2>
          <p className="mt-3 text-muted-foreground">
            If the aim is quieter snoring, start with the nose, not the tape. The{' '}
            <Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="text-primary underline underline-offset-2">mouth tape vs nasal strips guide</Link>
            {' '}follows NHS advice: a blocked nose is a reason to look at a strip or dilator first, and a chin strap or vestibular shield is what the NHS lists if your mouth falls open. Mouth tape has limited published evidence. Snoring with pauses, choking, or daytime sleepiness belongs with a GP, not a shop button.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold tracking-tight">How to use a strip</h2>
          <p className="mt-3 text-muted-foreground">
            Follow the instructions in the pack. The listings and brand pages usually say: clean and dry the skin, place the strip as the design intends (over the lips, around them, or with a vent centred), and press the edges. Only try it if you can nose-breathe while awake. Start with part of a night, and take it off if you feel anxious, blocked, or short of breath. Do not use a strip on a child unless the product is made for that, and this hub is about adult listings.
          </p>
          <p className="mt-3 text-muted-foreground">
            The comparison table and filters are below. The{' '}
            <Link href="/blog/best-mouth-tape-2026" className="text-primary underline underline-offset-2">buying guide</Link>
            {' '}walks through the same designs in a shorter choose-by-situation order, including which UK listings were in stock in November 2026.
          </p>
        </section>
      </div>
      <Suspense fallback={<div className="container py-8 text-sm text-muted-foreground">Loading the comparison.</div>}>{children}</Suspense>
      <div className="container max-w-3xl pb-10">
        <section className="border-t pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">Questions people ask</h2>
          <div className="mt-4 space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-1 text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <JsonLd data={faqJsonLd(FAQS)} />
    </>
  );
}
