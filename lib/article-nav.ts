export type ArticleHeading = {
  id: string;
  text: string;
};

export type ArticleSource = {
  href: string;
  label: string;
};

export function plainHeadingText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function slugifyHeading(text: string): string {
  const slug = plainHeadingText(text)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'section';
}

export function uniqueHeadingId(text: string, used: Map<string, number>): string {
  const base = slugifyHeading(text);
  const count = used.get(base) ?? 0;
  used.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

export function articleHeadings(content: string): ArticleHeading[] {
  const used = new Map<string, number>();
  const headings: ArticleHeading[] = [];
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    const isH3 = trimmed.startsWith('### ');
    const isH2 = trimmed.startsWith('## ') && !isH3;
    if (!isH2 && !isH3) continue;
    const text = plainHeadingText(trimmed.slice(isH3 ? 4 : 3));
    if (!text) continue;
    const id = uniqueHeadingId(text, used);
    if (isH2) headings.push({ id, text });
  }
  return headings;
}

export function headingIdsInOrder(content: string): string[] {
  const used = new Map<string, number>();
  const ids: string[] = [];
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    const isH3 = trimmed.startsWith('### ');
    const isH2 = trimmed.startsWith('## ') && !isH3;
    if (!isH2 && !isH3) continue;
    const text = plainHeadingText(trimmed.slice(isH3 ? 4 : 3));
    if (!text) continue;
    ids.push(uniqueHeadingId(text, used));
  }
  return ids;
}

function isShopOrInternal(href: string): boolean {
  return (
    href.includes('amazon.') ||
    href.includes('sleepmask.tech') ||
    href.startsWith('/') ||
    href.includes('affiliate-program.amazon')
  );
}

export function articleSources(content: string): ArticleSource[] {
  if (/^## Sources\b/m.test(content)) return [];
  const seen = new Set<string>();
  const sources: ArticleSource[] = [];
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(content))) {
    const label = plainHeadingText(match[1]);
    const href = match[2].replace(/[.,;:]+$/, '');
    if (!label || isShopOrInternal(href) || seen.has(href)) continue;
    seen.add(href);
    sources.push({ href, label });
  }
  return sources;
}
