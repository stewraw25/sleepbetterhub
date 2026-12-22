import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { SleepFixChooser } from '@/components/SleepFixChooser';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = pageMeta({
  title: 'Find a sleep guide',
  description: 'A short chooser that points you to a Sleep Better Hub guide for light, noise, mouth tape, bedding, or pillows. It does not diagnose a problem or name a winning product.',
  path: '/find',
  robots: { index: false, follow: true },
});

export default function FindPage() {
  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Find a guide', path: '/find' }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">Find your sleep fix</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        This is a short path to a guide already on this site. It does not test products, it does not rank a winner, and it is not medical advice.
        If you already have a name in mind, use{' '}
        <Link href="/search" className="text-primary underline underline-offset-2">search</Link>
        {' '}instead.
      </p>
      <SleepFixChooser />
    </div>
  );
}
