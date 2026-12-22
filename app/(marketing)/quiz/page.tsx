import type { Metadata } from 'next';
import QuizClient from '@/components/QuizClient';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export const metadata: Metadata = pageMeta({
  title: 'Mouth Tape Sleep Quiz',
  description: 'A two-minute quiz that suggests a mouth tape to consider, and warns you off taping if your nose is blocked or apnoea is a concern.',
  path: '/quiz',
  robots: { index: false, follow: true },
});

export default function QuizPage() {
  return (
    <>
      <div className="container pt-8">
        <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Mouth tape', path: '/mouth-tape' }, { name: 'Sleep quiz', path: '/quiz' }]} />
      </div>
      <QuizClient />
    </>
  );
}
