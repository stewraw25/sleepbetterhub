/**
 * Render-time fixes that must not edit files already changed by open PRs.
 * Amazon hrefs are tagged later, in the components that render them.
 */

const CLOSED_TAG_SENTENCE =
  'Amazon UK links include this site’s affiliate tag. If you buy through one of those links, this site may earn a commission. You should not pay more because you clicked.';

/** Replace recovery-era “no tag / account closed” wording with the current disclosure. */
export function rewriteAffiliateCopy(text: string): string {
  let next = text;
  const swaps: Array<[RegExp, string]> = [
    [
      /(?:go straight to |goes straight to |go to )?Amazon UK with no affiliate tag \([^)]*closed on 30 November 2026[^)]*\)/gi,
      'Amazon UK with this site’s affiliate tag. If you buy through one of those links, this site may earn a commission',
    ],
    [
      /Amazon UK buttons that go straight to Amazon UK with no affiliate tag \([^)]*closed on 30 November 2026[^)]*\)/gi,
      'Amazon UK buttons that include this site’s affiliate tag. If you buy through one of those links, this site may earn a commission',
    ],
    [
      /with no affiliate tag \([^)]*closed on 30 November 2026[^)]*\)/gi,
      'with this site’s affiliate tag. If you buy through one of those links, this site may earn a commission',
    ],
    [/with no affiliate tag/gi, 'with this site’s affiliate tag'],
    [/no affiliate tag/gi, 'this site’s affiliate tag'],
    [
      /The Amazon UK Associates account was closed on 30 November 2026, so Amazon clicks do not earn a commission\./g,
      CLOSED_TAG_SENTENCE,
    ],
    [
      /our Associates account was closed on 30 November 2026, so clicks do not earn a commission/gi,
      'this site may earn a commission if you buy through an Amazon link',
    ],
  ];
  for (const [pattern, replacement] of swaps) {
    next = next.replace(pattern, replacement);
  }
  return next;
}

/** Point shop links at listings that were buyable on 2 January 2027. */
export function rewriteCheckedAmazonLinks(text: string): string {
  return text
    .replaceAll('https://www.amazon.co.uk/dp/B0CJCBHNCJ?tag=stewraw25-21', 'https://www.amazon.co.uk/dp/B0B7HPNM81?tag=stewraw25-21')
    .replaceAll(
      '[Hotmoon Cocoon 2 white noise machine](https://www.amazon.co.uk/dp/B0B7HPNM81?tag=stewraw25-21)',
      '[Dreamegg D11 Max portable white noise machine](https://www.amazon.co.uk/dp/B0B7HPNM81?tag=stewraw25-21)',
    )
    .replaceAll('https://www.amazon.co.uk/dp/B078RQHZPB?tag=stewraw25-21', 'https://www.amazon.co.uk/dp/B0BD96VGPW?tag=stewraw25-21')
    .replaceAll(
      '[Revitale luxury 2L hot water bottle with soft plush cover, slate grey](https://www.amazon.co.uk/dp/B0BD96VGPW?tag=stewraw25-21). Buy box £9.95, against a £11.99 list price. Sold by General Healthcare. In stock.',
      '[Revitale luxury 2L hot water bottle with soft plush cover, silver knit](https://www.amazon.co.uk/dp/B0BD96VGPW?tag=stewraw25-21). The slate grey listing this guide used before (B078RQHZPB) did not open on 2 January 2027. This silver knit listing is the same Revitale 2L bottle with a soft cover. The title says British Standard BS1970:2012. Buy box £11.99. In stock. Confirm the seller before you pay.',
    )
    .replaceAll(
      '[Color Noise](https://www.amazon.co.uk/dp/B093P2D8SS?tag=stewraw25-21) (£18.55, sold by Color Noise, in stock)',
      '[Color Noise](https://www.amazon.co.uk/dp/B093P2D8SS?tag=stewraw25-21) (£23.99, sold by Color Noise, in stock on 2 January 2027)',
    )
    .replaceAll(
      'The button is the sensitive-skin, medium pack, 30 nights (B0G54CZM1F). On 5 December 2026 that page showed £14.99 and said temporarily out of stock. The beard pack (B0G54DFVX7) was £14.99 and in stock that day, and its page also showed a customs-and-duties line. The shop button still opens the medium pack, not the beard pack.',
      'On 2 January 2027 the sensitive-skin medium pack (B0G54CZM1F) said temporarily out of stock, so the shop button opens the standard medium 30-night pack (B0G548W3WP). That page showed £14.99 and only 5 left. It is not the sensitive-skin pack, and it is not the beard pack (B0G54DFVX7), which was £14.99 and in stock that day. A bullet on the standard pack mentions children. Do not buy mouth tape for a child.',
    )
    .replaceAll(
      'The Amazon button is the sensitive-skin, medium pack, 30 nights (B0G54CZM1F). On 5 December 2026 it showed £14.99 and was temporarily out of stock. The beard pack was £14.99 and in stock that day; the shop button still opens the medium pack, not the beard pack.',
      'On 2 January 2027 the sensitive-skin medium pack (B0G54CZM1F) said temporarily out of stock, so the shop button opens the standard medium 30-night pack (B0G548W3WP), which showed £14.99 and only 5 left. That is not the sensitive-skin pack and not the beard pack. A bullet on the standard pack mentions children. Do not buy mouth tape for a child.',
    );
}
