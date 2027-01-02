import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { ContactEmail } from '@/components/ContactEmail';
import { JOBBER_REQUEST_FORM_URL } from '@/lib/site';

export const metadata: Metadata = pageMeta({
  title: 'Contact and corrections',
  description:
    'How to send a correction or enquiry about SleepBetterHub. Use the existing Jobber request form. This site does not host a separate contact form.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <div className="container max-w-3xl py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />
      <h1 className="mt-6 text-4xl font-semibold tracking-tighter">Contact and corrections</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        SleepBetterHub does not run a separate enquiry form. Corrections, privacy requests and other messages go through the same Jobber request form already used for Stewart Rawson’s other sites.
      </p>

      <div className="mt-8 rounded-2xl border bg-card p-6">
        <h2 className="text-xl font-semibold tracking-tight">Send a request</h2>
        <p className="mt-3 text-muted-foreground">
          The form opens on Jobber’s client hub. Say that the message is about SleepBetterHub or sleepmask.tech, and include the page address if you are asking for a correction.
        </p>
        <p className="mt-5">
          <a
            href={JOBBER_REQUEST_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open the Jobber request form
          </a>
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          You can also email <ContactEmail className="underline" />. For how corrections are handled, read the{' '}
          <Link href="/editorial-policy" className="underline">
            editorial policy
          </Link>
          .
        </p>
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        This site does not give medical advice. If sleep problems last, speak to a GP.
      </p>
    </div>
  );
}
