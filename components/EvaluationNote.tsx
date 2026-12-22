import Link from 'next/link';

/**
 * Honest methodology note for hub and comparison pages.
 * Says how pages on this site are put together: dated listing checks, maker specs
 * and named public sources. It does not claim hands-on testing.
 */
export function EvaluationNote({ className = '' }: { className?: string }) {
  return (
    <p className={`text-sm text-muted-foreground ${className}`.trim()}>
      <strong className="font-medium text-foreground">How we evaluate:</strong>{' '}
      specs and dated listing checks, plus public sources such as the NHS where a guide gives sleep advice.
      This is research, not a wear test, and this site does not publish star ratings.{' '}
      <Link href="/how-we-research" className="text-primary underline underline-offset-2">How we research</Link>
      {' \u00b7 '}
      <Link href="/editorial-policy" className="text-primary underline underline-offset-2">Editorial policy</Link>
    </p>
  );
}
