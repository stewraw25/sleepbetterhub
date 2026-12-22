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
  lines.push('## How to read and cite this site');
  lines.push('');
  lines.push('- Method: listing notes restate what the manufacturer or retailer says (sizes, materials, care, subscriptions, safety cautions) and record the date a price was checked. They are research, not a wear test or a lab test, and they carry no star ratings.');
  lines.push('- Product notes are labelled as notes, not reviews. Where a listing contradicts itself, such as a title and a specification field that disagree, the note says so.');
  lines.push('- Supplements are not presented as treatments for insomnia. Pages tell readers to speak to a GP or pharmacist before taking one.');
  lines.push('- Most shop buttons go to Amazon UK or a UK brand site, with prices in pounds. Advice for readers in the United States is on the US readers guide below.');
  lines.push('- Please cite the canonical URL of the page you use. The canonical URLs are the ones listed in this file and in the sitemap at ' + site + '/sitemap.xml.');
  lines.push('');

  lines.push('## Key pages');
  lines.push(`- [Home](${site}): the starting page, with the main guides and product notes`);
  lines.push(`- [All guides](${site}/blog): the index of every published guide`);
  lines.push(`- [Mouth tape: how to choose and the safety notes](${site}/mouth-tape): comparison of mouth tapes with who should not use them`);
  lines.push(`- [About](${site}/about): who writes the site, that products are not tested, the sources cited, and how shop links are labelled`);
  lines.push(`- [How we research](${site}/how-we-research): how listing notes are written, and that this site has not tested products`);
  lines.push(`- [Editorial policy](${site}/editorial-policy): no invented tests, reviews, prices or credentials, and how corrections are made`);
  lines.push(`- [Bedroom environment](${site}/guides/bedroom-environment): UK guides to a darker, quieter, cooler room`);
  lines.push(`- [Bedroom temperature in the UK](${site}/blog/best-bedroom-temperature-uk): The Sleep Charity’s 16–18°C guide, and when a child’s room is different`);
  lines.push(`- [Daytime sleep for shift workers](${site}/blog/shift-worker-daytime-sleep): darken the room first, then a mask, noise and temperature`);
  lines.push(`- [Sleeping next to someone who snores](${site}/blog/sleeping-with-a-partner-who-snores): earplugs and sound for the listener; see a GP for warning signs`);
  lines.push(`- [Sleep guides for US readers](${site}/blog/sleep-guides-for-us-readers): what carries over from the UK guides, and what does not`);
  lines.push('');

  lines.push('## Category hubs');
  lines.push(`- [All sleep categories](${site}/categories): which category fits which sleep problem, what each category page checks, and links to listing notes`);
  lines.push(`- [Mattresses and bedding](${site}/categories/mattresses): toppers, mattress protectors, pillows and duvet togs, matched to the job each one does`);
  lines.push(`- [Sleep masks](${site}/categories/sleep-masks): mask listings compared by shape, material and care`);
  lines.push(`- [Earplugs](${site}/categories/earplugs): earplug listings compared for fit, material and stated noise rating`);
  lines.push(`- [Nasal strips and dilators](${site}/categories/nasal): external strips and internal dilators`);
  lines.push(`- [Sleep trackers and gadgets](${site}/categories/gadgets): the Oura sizing kit and Eight Sleep Pod notes, including subscriptions`);
  lines.push(`- [Supplements](${site}/categories/supplements): magnesium glycinate, L-theanine and apigenin listing notes with NHS amounts`);
  lines.push(`- [Eight Sleep accessories](${site}/categories/bedding): Base, Blanket and Pillow Cover compatibility`);
  lines.push(`- [Eight Sleep Pod system guide](${site}/guides/eight-sleep-f1): the Cover and its add-ons side by side`);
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
  lines.push(`- [Find a sleep guide](${site}/find): a short chooser that points to existing guides; it does not diagnose a problem or rank a product (not indexed)`);
  lines.push(`- [Sleep product quiz](${site}/quiz): short questions that point to a product type (not indexed)`);
  lines.push(`- [Privacy](${site}/privacy)`);
  lines.push(`- [Cookies](${site}/cookies)`);
  lines.push(`- [Terms](${site}/terms)`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
