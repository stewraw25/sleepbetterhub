'use client';

import { useEffect, useRef, useState, type ComponentType } from 'react';

/**
 * Load the newsletter form only when it is about to enter the viewport.
 * next/dynamic still preloads the chunk on the homepage, which pulled Button,
 * sonner and Base UI into the unused-JavaScript report.
 */
export function LazyNewsletter() {
  const ref = useRef<HTMLDivElement>(null);
  const [Newsletter, setNewsletter] = useState<ComponentType | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    const load = () => {
      import('@/components/Newsletter').then((mod) => {
        if (!cancelled) setNewsletter(() => mod.Newsletter);
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      load();
      return () => {
        cancelled = true;
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '200px 0px' },
    );
    observer.observe(el);

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="min-h-[20rem]">
      {Newsletter ? (
        <Newsletter />
      ) : (
        <div className="rounded-2xl border bg-card p-8 md:p-10" aria-hidden="true">
          <div className="mb-2 h-6 w-40 rounded bg-muted" />
          <div className="mb-2 h-8 w-64 max-w-full rounded bg-muted" />
          <div className="mb-6 h-4 w-72 max-w-full rounded bg-muted" />
          <div className="h-11 w-full max-w-md rounded bg-muted" />
        </div>
      )}
    </div>
  );
}
