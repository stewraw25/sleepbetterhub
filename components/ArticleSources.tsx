import type { ArticleSource } from '@/lib/article-nav';

export function ArticleSources({ sources }: { sources: ArticleSource[] }) {
  if (sources.length === 0) return null;

  return (
    <section className="mt-10" aria-labelledby="sources">
      <h2 id="sources" className="scroll-mt-24 text-2xl font-semibold tracking-tight">
        Sources
      </h2>
      <p className="mt-3 text-sm text-muted-foreground">
        These are the pages cited in this guide. Open the original page for the current wording. This site has not run its own product tests.
      </p>
      <ul className="mt-4 list-disc space-y-2 pl-5">
        {sources.map((source) => (
          <li key={source.href}>
            <a
              href={source.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 max-w-full items-center break-words font-medium text-primary underline underline-offset-2"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
