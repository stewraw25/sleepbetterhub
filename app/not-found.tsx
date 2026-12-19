import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = {
  ...pageMeta({
    title: 'Page not found',
    description: 'That page does not exist on SleepBetterHub. Try the home page or the mouth tape, duvet, or earplug guides.',
    path: '/404',
  }),
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container max-w-xl py-20">
      <h1 className="text-4xl font-semibold tracking-tighter">That page does not exist</h1>
      <p className="mt-3 text-muted-foreground">
        The address may be out of date. These pages are the useful ones.
      </p>
      <ul className="mt-6 space-y-2 text-primary">
        <li><Link href="/" className="underline underline-offset-2">Home</Link></li>
        <li><Link href="/mouth-tape" className="underline underline-offset-2">Mouth tape comparison</Link></li>
        <li><Link href="/blog/what-tog-duvet" className="underline underline-offset-2">What tog duvet do I need</Link></li>
        <li><Link href="/blog/best-earplugs-for-side-sleepers" className="underline underline-offset-2">Best earplugs for side sleepers</Link></li>
        <li><Link href="/blog/best-sleep-mask-for-side-sleepers" className="underline underline-offset-2">Best sleep mask for side sleepers</Link></li>
        <li><Link href="/blog/best-pillow-for-side-sleepers" className="underline underline-offset-2">Best pillow for side sleepers</Link></li>
        <li><Link href="/blog/best-mattress-protector-uk" className="underline underline-offset-2">Best mattress protector UK</Link></li>
        <li><Link href="/blog/best-mattress-topper-uk" className="underline underline-offset-2">Best mattress topper UK</Link></li>
        <li><Link href="/blog/sunrise-alarm-clocks-uk" className="underline underline-offset-2">Best sunrise alarm clock UK</Link></li>
        <li><Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="underline underline-offset-2">Mouth tape vs nasal strips for snoring</Link></li>
        <li><Link href="/blog" className="underline underline-offset-2">All guides</Link></li>
      </ul>
    </div>
  );
}
