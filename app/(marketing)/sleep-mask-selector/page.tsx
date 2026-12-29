import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SleepMaskSelector } from '@/components/SleepMaskSelector';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/schema';
import { SleepMaskClusterNav } from '@/components/SleepMaskClusterNav';

const faqs = [
  {
    q: 'Does this sleep mask selector pick a winning product?',
    a: 'No. It points to guides already on this site. It does not rank a mask, and this site has not worn the listings.',
  },
  {
    q: 'Should I darken the room before I choose a mask?',
    a: 'Yes. NHS Every Mind Matters and The Sleep Charity start with a dark room. A mask is the extra step if light is still a problem.',
  },
  {
    q: 'Is this medical advice?',
    a: 'No. If sleep problems last, or you snore with pauses, choking, or daytime sleepiness, speak to a GP.',
  },
  {
    q: 'What if I use CPAP or have dry eyes?',
    a: 'The selector points to caution notes. A sleep mask is not a CPAP mask and is not a treatment for dry eyes. Ask the clinic, optician or GP as those pages say.',
  },
  {
    q: 'What if I am asking about a child, or I also wear earplugs?',
    a: 'The selector points to caution notes. Do not put a sleep mask on a baby. A mask blocks light; earplugs reduce noise. Those are different jobs.',
  },
  {
    q: 'What if I wear contact lenses or hearing aids, or I use a sunrise alarm?',
    a: 'The selector points to caution notes. Take lenses and hearing aids out as your practitioner or audiologist said. A mask blocks light, so a sunrise alarm cannot reach your eyes while the mask is on.',
  },
  {
    q: 'What if the mask is worn out, I have a blocked nose, or a partner still has a light on?',
    a: 'The selector points to matching notes. Replace a mask when the strap or seal has gone. A mask is not a hay-fever or cold treatment. Darken lamps and screens first; a mask is the extra step for leftover light.',
  },
  {
    q: 'What if my eyes are red, sticky or gritty?',
    a: 'The selector points to the conjunctivitis caution. A sleep mask is not a conjunctivitis treatment. Follow the NHS page: do not rub the eyes, do not share pillows, and do not wear contact lenses until the eyes are better.',
  },
  {
    q: 'What if I have had cataract surgery, or I have a stye?',
    a: 'The selector points to matching notes. A sleep mask is not the plastic eye shield used after cataract surgery. A mask is not a stye treatment and is not the warm flannel compress on the NHS page.',
  },
  {
    q: 'What if I sleep in halls, a dormitory or a shared house?',
    a: 'The selector points to the shared-rooms note. Darken the covering the room already has, keep your own mask, and treat noise as a separate job. A mask does not soundproof a wall.',
  },
  {
    q: 'What if I wear glasses, or light bothers me during a migraine?',
    a: 'The selector points to matching notes. Take glasses off before a mask unless a guide says otherwise, and keep them within reach. A sleep mask is not a migraine treatment. Darken the room first.',
  },
];

export const metadata: Metadata = pageMeta({
  title: 'Sleep Mask Selector UK',
  description:
    'A short sleep mask selector for UK readers: sleeping position and the main problem, then links to research-based guides. Not a wear test and not a product ranking.',
  path: '/sleep-mask-selector',
});

export default function SleepMaskSelectorPage() {
  return (
    <div className="container max-w-3xl py-12 pb-24">
      <JsonLd data={faqJsonLd(faqs)} />
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Sleep masks', path: '/blog/best-sleep-mask-uk' },
          { name: 'Sleep mask selector', path: '/sleep-mask-selector' },
        ]}
      />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">Sleep mask selector</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Answer two questions and open the matching guide. This page does not test masks, does not name a winner, and is not medical advice.
        Start with the room, then the way you lie. The general chooser is{' '}
        <Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">
          how to choose a sleep mask in the UK
        </Link>
        .
      </p>
      <SleepMaskSelector />
      <SleepMaskClusterNav currentPath="/sleep-mask-selector" />
      <section className="mt-12 border-t pt-8">
        <h2 className="text-2xl font-semibold tracking-tight">Questions people ask</h2>
        <div className="mt-4 space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <h3 className="font-semibold">{faq.q}</h3>
              <p className="mt-1 text-muted-foreground">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
