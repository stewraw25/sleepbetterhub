import { AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function SafetyAlert() {
  return (
    <Alert className="border-amber-800/50 bg-amber-50 text-amber-950 dark:border-amber-200/40 dark:bg-amber-950 dark:text-amber-50">
      <AlertTriangle className="h-4 w-4 text-amber-950 dark:text-amber-50" />
      <AlertTitle className="font-semibold text-amber-950 dark:text-amber-50">Important Safety Note</AlertTitle>
      <AlertDescription className="text-sm leading-relaxed text-amber-950 dark:text-amber-50">
        Mouth taping is not suitable for everyone. Do not use if you have nasal obstruction, untreated sleep apnea,
        respiratory illness, or difficulty breathing through your nose. Consult a physician or sleep specialist before trying.
        Always have a way to quickly remove the tape. Never use on children without professional guidance.
      </AlertDescription>
    </Alert>
  );
}
