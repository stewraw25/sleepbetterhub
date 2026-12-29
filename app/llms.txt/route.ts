import { getPublishedPosts } from '@/lib/blog';
import { allProducts } from '@/lib/products';
import { getSiteUrl, SITE_NAME } from '@/lib/site';
import { MERGED_REDIRECTS, NOINDEX_PATHS } from '@/lib/consolidation';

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
  const posts = getPublishedPosts().filter((post) => !NOINDEX_PATHS.includes(`/blog/${post.slug}`));
  const products = allProducts.filter((product) => !(`/reviews/${product.slug}` in MERGED_REDIRECTS));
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
  lines.push('- Most shop buttons go to Amazon UK or a UK brand site, with prices in pounds. Readers in the United States can use the same choosing advice, but the shop buttons and prices are UK ones.');
  lines.push('- Please cite the canonical URL of the page you use. The canonical URLs are the ones listed in this file and in the sitemap at ' + site + '/sitemap.xml.');
  lines.push('');

  lines.push('## Key pages');
  lines.push(`- [Home](${site}): the starting page, with the main guides and product notes`);
  lines.push(`- [All guides](${site}/blog): the index of every published guide`);
  lines.push(`- [Mouth tape: how to choose and the safety notes](${site}/mouth-tape): comparison of mouth tapes with who should not use them`);
  lines.push(`- [About](${site}/about): who writes the site, that products are not tested, the sources cited, and how shop links are labelled`);
  lines.push(`- [How we research](${site}/how-we-research): how listing notes are written, and that this site has not tested products`);
  lines.push(`- [Editorial policy](${site}/editorial-policy): no invented tests, reviews, prices or credentials, and how corrections are made`);
  lines.push(`- [Bedroom temperature in the UK](${site}/blog/best-bedroom-temperature-uk): The Sleep Charity’s 16–18°C guide, and when a child’s room is different`);
  lines.push(`- [Daytime sleep for shift workers](${site}/blog/shift-worker-daytime-sleep): darken the room first, then a mask, noise and temperature`);
  lines.push(`- [Sleep mask selector](${site}/sleep-mask-selector): two questions, then links to existing sleep-mask guides; it does not rank a product`);
  lines.push(`- [How to choose a sleep mask in the UK](${site}/blog/best-sleep-mask-uk): room first, then shape; grouped hub for fit, rooms, care and cautions; listing notes, not a wear test`);
  lines.push(`- [Sleep mask vs blackout curtains](${site}/blog/sleep-mask-vs-blackout-curtains): curtains darken the room first; a mask is the extra step`);
  lines.push(`- [Sleeping face mask vs sleep mask](${site}/blog/sleeping-face-mask-vs-skincare): a skincare mask is not an eye cover`);
  lines.push(`- [Sleep masks and dry eyes](${site}/blog/sleep-masks-and-dry-eyes): a mask is not a treatment for dry eyes or blepharitis`);
  lines.push(`- [Sleep masks with CPAP](${site}/blog/sleep-masks-with-cpap): ask the clinic before adding an eye mask to a prescribed CPAP mask`);
  lines.push(`- [Sleep masks and children](${site}/blog/sleep-masks-and-children): do not put a sleep mask on a baby; darken a child’s room first`);
  lines.push(`- [Sleep mask with earplugs or headphones](${site}/blog/sleep-mask-with-earplugs-or-headphones): light and noise are different jobs`);
  lines.push(`- [How to clean sleep earplugs](${site}/blog/how-to-clean-sleep-earplugs): follow the pack; do not put cotton buds in the ear`);
  lines.push(`- [Sleep masks and contact lenses](${site}/blog/sleep-masks-and-contact-lenses): take lenses out before sleep unless a practitioner said otherwise`);
  lines.push(`- [Sleep masks and hearing aids](${site}/blog/sleep-masks-and-hearing-aids): take aids out if your audiologist says so; check the strap`);
  lines.push(`- [Sleep mask and sunrise alarm](${site}/blog/sleep-mask-and-sunrise-alarm): a mask blocks the wake-up light`);
  lines.push(`- [When to replace a sleep mask](${site}/blog/when-to-replace-a-sleep-mask): no NHS replace-by date; replace when strap, seal or foam fails`);
  lines.push(`- [Sleep masks and a blocked nose](${site}/blog/sleep-masks-and-a-blocked-nose): a mask is not a hay-fever or cold treatment`);
  lines.push(`- [Sleep mask and a partner's light](${site}/blog/sleep-mask-and-a-partners-light): darken lamps and screens first; a mask is the extra step`);
  lines.push(`- [Sleep masks and conjunctivitis](${site}/blog/sleep-masks-and-conjunctivitis): a mask is not a conjunctivitis treatment`);
  lines.push(`- [Sleep masks after cataract surgery](${site}/blog/sleep-masks-after-cataract-surgery): a sleep mask is not the plastic eye shield`);
  lines.push(`- [Sleep masks and a stye](${site}/blog/sleep-masks-and-a-stye): a mask is not a stye treatment or a warm compress`);
  lines.push(`- [Sleep masks for shared rooms and halls](${site}/blog/sleep-masks-for-shared-rooms-and-halls): leftover light in halls or a shared house; keep your own mask`);
  lines.push(`- [Contact and corrections](${site}/contact): Jobber request form for corrections and enquiries`);
  lines.push(`- [Sleeping next to someone who snores](${site}/blog/sleeping-with-a-partner-who-snores): earplugs and sound for the listener; see a GP for warning signs`);
  lines.push('');

  lines.push('## Category hubs');
  lines.push(`- [All sleep categories](${site}/categories): which category fits which sleep problem, UK guides to a darker, quieter, cooler room, and links to listing notes`);
  lines.push(`- [Mattresses and bedding](${site}/categories/mattresses): toppers, mattress protectors, pillows and duvet togs, matched to the job each one does`);
  lines.push('');

  lines.push('## Guides');
  for (const post of posts) {
    lines.push(`- [${oneLine(post.title)}](${site}/blog/${post.slug}): ${oneLine(post.seoDescription || post.excerpt)}`);
  }
  lines.push('');

  lines.push('## Product notes');
  for (const product of products) {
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
