import type { ArticleHeading } from '@/lib/article-nav';

export function ArticleToc({ headings }: { headings: ArticleHeading[] }) {
  if (headings.length < 4) return null;

  return (
    <nav aria-labelledby="on-this-page" className="mb-8 rounded-2xl border bg-card p-5">
      <h2 id="on-this-page" className="text-lg font-semibold tracking-tight">
        On this page
      </h2>
      <ol className="mt-3 space-y-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="inline-flex min-h-11 max-w-full items-center break-words text-sm font-medium text-primary underline underline-offset-2"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
