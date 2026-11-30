import Link from 'next/link';

/** Short US-facing note for pages that get US Search Console impressions. Not a second US shop. */
export function UsReaderNote() {
  return (
    <aside className="mt-6 rounded-xl border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
      <p>
        If you are in the United States, the choosing advice on this page still applies, but the shop buttons and prices are Amazon UK (or a UK brand site), in pounds. This site has not checked Amazon.com prices.{' '}
        <Link href="/blog/sleep-guides-for-us-readers" className="text-primary underline underline-offset-2">
          Sleep guides for US readers
        </Link>{' '}
        maps what carries over, including Fahrenheit figures.
      </p>
    </aside>
  );
}

export const US_READER_NOTE_SLUGS = new Set([
  'somnifix',
  'dream-recovery',
  'apigenin-50mg',
  'l-theanine-200mg',
  'hostage-tape',
  'manta-pro-sleep-mask',
  'breathe-right-clear',
]);
