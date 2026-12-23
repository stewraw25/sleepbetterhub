import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { hubs } from '@/lib/content-hubs';

export const metadata: Metadata = pageMeta({
  title: 'Bedroom Environment Guides',
  description: 'UK guides to a darker, quieter, cooler bedroom: temperature, blackout, earplugs, white noise, duvet tog, weighted blankets, and a simple bedtime routine. Not a product test.',
  path: '/guides/bedroom-environment',
});

const groups = [
  {
    heading: 'Light, sound and temperature',
    links: [
      { href: '/blog/best-bedroom-temperature-uk', label: 'Best bedroom temperature in the UK' },
      { href: '/blog/blackout-curtains-uk', label: 'Blackout curtains and blinds' },
      { href: '/blog/white-noise-machines-uk', label: 'White noise machines' },
      { href: '/blog/sunrise-alarm-clocks-uk', label: 'Sunrise alarm clocks (UK)' },
      { href: '/blog/best-earplugs-uk', label: 'How to choose earplugs' },
      { href: '/blog/hot-sleepers-temperature-solutions', label: 'Notes for hot sleepers' },
    ],
  },
  {
    heading: 'Bedding',
    links: [
      { href: '/blog/what-tog-duvet', label: 'What tog duvet do I need?' },
      { href: '/blog/best-mattress-protector-uk', label: 'Best mattress protector (UK)' },
      { href: '/blog/best-mattress-topper-uk', label: 'Best mattress topper (UK)' },
      { href: '/blog/best-pillow-for-side-sleepers', label: 'Pillow for side sleepers' },
      { href: '/blog/best-pillow-for-back-sleepers', label: 'Pillow for back sleepers' },
      { href: '/blog/best-pillow-for-stomach-sleepers', label: 'Pillow for stomach sleepers' },
      { href: '/blog/how-often-to-replace-pillows-and-mattress', label: 'How often to replace pillows and mattresses' },
      { href: '/blog/how-to-sleep-with-a-cold', label: 'How to sleep with a cold' },
      { href: '/blog/weighted-blankets-uk', label: 'Weighted blankets (UK)' },
      { href: '/blog/hot-water-bottle-vs-electric-blanket', label: 'Hot water bottle vs electric blanket' },
    ],
  },
  {
    heading: 'Routines and special cases',
    links: [
      { href: '/blog/sleep-hygiene-2026', label: 'Sleep hygiene checklist' },
      { href: '/blog/how-much-sleep-do-i-need', label: 'How much sleep do I need?' },
      { href: '/blog/caffeine-and-sleep', label: 'Caffeine and sleep' },
      { href: '/blog/bedtime-routine-uk', label: 'A simple UK bedtime routine' },
      { href: '/blog/shift-worker-daytime-sleep', label: 'Daytime sleep for shift workers' },
      { href: '/blog/napping-and-sleep', label: 'Napping and sleep' },
      { href: '/blog/sleep-and-screens', label: 'Sleep and screens' },
      { href: '/blog/alcohol-and-sleep', label: 'Alcohol and sleep' },
      { href: '/blog/waking-up-at-3am', label: 'Waking up at 3am' },
      { href: '/blog/menopause-and-sleep', label: 'Menopause and sleep' },
      { href: '/blog/exercise-and-sleep', label: 'Exercise and sleep' },
      { href: '/blog/teen-sleep', label: 'Sleep for teenagers' },
      { href: '/blog/kids-blackout-and-night-lights', label: 'Children’s bedrooms, blackout and night lights' },
      { href: '/blog/sleeping-with-a-partner-who-snores', label: 'Sleeping next to someone who snores' },
      { href: '/blog/sleep-myths-debunked-2026', label: 'Sleep myths checked against NHS advice' },
      { href: '/blog/how-to-fall-asleep-fast-naturally', label: 'How to fall asleep faster naturally' },
      { href: '/blog/sleep-anxiety-remedies', label: 'Sleep anxiety: worry and racing thoughts at bedtime' },
    ],
  },
  {
    heading: 'Product notes by category',
    links: [
      { href: '/categories', label: 'All sleep product categories' },
      { href: '/categories/mattresses', label: 'Mattresses, toppers, protectors, pillows and duvets' },
      { href: '/categories/sleep-masks', label: 'Sleep masks: shapes, materials and care' },
    ],
  },
];

export default function BedroomEnvironmentHub() {
  const hub = hubs.bedroom;

  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: hub.name, path: hub.path }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">Bedroom environment</h1>
      <p className="mt-3 text-lg text-muted-foreground">
        <a href="https://www.nhs.uk/every-mind-matters/mental-wellbeing-tips/how-to-fall-asleep-faster-and-sleep-better/" className="text-primary underline underline-offset-2">NHS Every Mind Matters</a>
        {' '}says you may sleep more easily in a room that is quiet, dark and cool.
        This hub collects the UK guides on this site that start with the room, not with a shop button. Nothing here is a product test, and nothing here is medical advice.
      </p>
      <p className="mt-3 text-muted-foreground">
        A sleep mask only covers the eyes, so the window still comes first. See the{' '}
        <Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">UK sleep mask guide</Link>
        {' '}if light is still getting in after the curtains are dealt with.
      </p>

      {groups.map((group) => (
        <section key={group.heading} className="mt-10">
          <h2 className="text-2xl font-semibold tracking-tight">{group.heading}</h2>
          <ul className="mt-3 space-y-2">
            {group.links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-primary underline underline-offset-2">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
