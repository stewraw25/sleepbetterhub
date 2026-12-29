/** Quotable answer placed under the headline so readers and AI search see it first. */
export function ShortAnswer({ text }: { text: string }) {
  const answer = text.replace(/\s+/g, ' ').trim();
  if (!answer) return null;

  return (
    <p className="mb-6 rounded-2xl border bg-muted/30 p-4 text-base leading-relaxed">
      <strong className="font-medium text-foreground">Short answer: </strong>
      {answer}
    </p>
  );
}
