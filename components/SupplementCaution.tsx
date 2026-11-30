export const SUPPLEMENT_CAUTION =
  'This is a listing note, not a lab review, and not a treatment for insomnia or any other condition. This site does not make health claims for these supplements. Speak to a GP or pharmacist before you take a supplement, including if you are pregnant, trying to conceive, breastfeeding, or already take medicine. Follow the label; this site does not set a dose.';

export function SupplementCaution({ className }: { className?: string }) {
  return (
    <div className={className ?? 'mt-6 rounded-xl border bg-muted/30 p-5 text-sm text-muted-foreground'}>
      <div className="font-medium mb-2 text-sm tracking-tight text-foreground">Supplement caution</div>
      <p>{SUPPLEMENT_CAUTION}</p>
    </div>
  );
}
