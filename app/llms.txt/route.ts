import { getPublishedPosts } from '@/lib/blog';
import { allProducts } from '@/lib/products';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

/**
 * /llms.txt — a plain Markdown map of the site for AI assistants (llmstxt.org format).
 * Built from the same post and product data as the sitemap, so it stays in step with the site.
 */
export const dynamic = 'force-static';
export const revalidate = 86400;

function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

export function GET() {
  const site = getSiteUrl();
  const posts = getPublishedPosts();
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push('');
  lines.push(
    '> UK guides to sleep products: mouth tape, nasal strips, sleep masks, earplugs, pillows, duvets, sleep trackers and sleep supplements. ' +
      'Pages explain how to choose and link to shops with clear disclosures (the legacy Amazon UK Associates account was closed on 30 November 2026, so Amazon clicks may not currently earn a commission). The site has not run its own product tests and does not publish star ratings. ' +
      'Nothing here is medical advice. For snoring with pauses in breathing, choking or daytime sleepiness, the pages point readers to the NHS and a GP.',
  );
  lines.push('');
  lines.push('Health and bedroom advice on this site cites public sources such as the NHS, the Sleep Foundation and The Sleep Charity, and the pages link to those sources. Prices are dated readings from the linked shop and will change. Guides show a published date and a last-reviewed date (the date the page was last checked).');
  lines.push('');

  lines.push('## Key pages');
  lines.push(`- [Mouth tape: how to choose and the safety notes](${site}/mouth-tape): comparison of mouth tapes with who should not use them`);
  lines.push(`- [Find a sleep guide](${site}/find): a short chooser that points to existing guides; it does not diagnose a problem or rank a product`);
  lines.push(`- [Sleep product quiz](${site}/quiz): short questions that point to a product type`);
  lines.push(`- [About](${site}/about): who writes the site, that products are not tested, the sources cited, and how shop links are labelled`);
  lines.push(`- [How we research](${site}/how-we-research): how listing notes are written, and that this site has not tested products`);
  lines.push(`- [Editorial policy](${site}/editorial-policy): no invented tests, reviews, prices or credentials, and how corrections are made`);
  lines.push(`- [Bedroom environment](${site}/guides/bedroom-environment): UK guides to a darker, quieter, cooler room`);
  lines.push(`- [Bedroom temperature in the UK](${site}/blog/best-bedroom-temperature-uk): The Sleep Charity’s 16–18°C guide, and when a child’s room is different`);
  lines.push(`- [Daytime sleep for shift workers](${site}/blog/shift-worker-daytime-sleep): darken the room first, then a mask, noise and temperature`);
  lines.push(`- [Sleeping next to someone who snores](${site}/blog/sleeping-with-a-partner-who-snores): earplugs and sound for the listener; see a GP for warning signs`);
  lines.push(`- [Sleep guides for US readers](${site}/blog/sleep-guides-for-us-readers): what carries over from the UK guides, and what does not`);
  lines.push('');

  lines.push('## Guides');
  for (const post of posts) {
    lines.push(`- [${oneLine(post.title)}](${site}/blog/${post.slug}): ${oneLine(post.seoDescription || post.excerpt)}`);
  }
  lines.push('');

  lines.push('## Product notes');
  for (const product of allProducts) {
    lines.push(`- [${oneLine(product.name)}](${site}/reviews/${product.slug}): ${oneLine(product.seoDescription || product.description)}`);
  }
  lines.push('');

  lines.push('## Optional');
  lines.push(`- [Categories](${site}/categories)`);
  lines.push(`- [Privacy](${site}/privacy)`);
  lines.push(`- [Terms](${site}/terms)`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
