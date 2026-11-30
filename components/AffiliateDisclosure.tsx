import type { ReactNode } from 'react';
import Link from 'next/link';

export function AffiliateDisclosure({ children }: { children?: ReactNode }) {
  return (
    <p className="text-xs leading-relaxed text-muted-foreground bg-muted/50 border rounded-lg p-3">
      <strong className="font-medium text-foreground">Affiliate disclosure. </strong>
      {children ?? (
        <>
          Buttons to Amazon may still use our Amazon Associates tag. The account used for that tag was closed on 30 November 2026, so those clicks may not currently earn a commission. You should not pay extra because you clicked through.
        </>
      )}{' '}
      <Link href="/about#affiliate-disclosure" className="underline underline-offset-2 hover:text-foreground">
        Full disclosure
      </Link>
      .
    </p>
  );
}
