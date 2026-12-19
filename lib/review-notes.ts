import type { Product } from './products';
import { categoryLabels } from './products';

/**
 * Visible price notes and audience copy for product review pages.
 * Dates and figures are taken only from copy already on file.
 * Do not invent a check date or a “who it’s for” claim this site has not tested.
 */

const PRICE_NOTES: Record<string, string> = {
  'dream-recovery':
    'Sold on the brand site. This page does not have a dated shop-price check on file. Confirm the current price on the linked site before you buy.',
  somnifix:
    'On 30 November 2026, SomniFix’s UK site listed a 30-strip month plan at £21, or £16.80 with code SLEEP20 (the page said the code ran through 1 December). The Amazon UK listing was unavailable that day. Confirm the current price on the brand site.',
  'hostage-tape':
    'On 30 November 2026 the Amazon UK buy box was £12.90 for 30 strips, and the page did not say the item was unavailable. A £17.75 crossed-out price was not shown on that check. Confirm the current buy box before you pay.',
  zzztape:
    'Sold on the brand site. This page does not have a dated shop-price check on file. Confirm the current price on the linked site before you buy.',
  mytape:
    'On 19 December 2026 the Amazon UK page for the medium sensitive-skin pack showed £14.99 and said temporarily out of stock. The beard pack was £14.99 and in stock that day. This button still opens the medium pack. Confirm the current stock before you pay.',
  sayless:
    'Sold on the brand site, with a price shown as from $26.95 / 30. This page does not have a dated shop-price check on file. Confirm the current price on the linked site before you buy.',
  'breathe-right-clear':
    'On 30 November 2026 the Amazon UK listing was £8.98 for 20 strips and in stock, the same price as on 7 November. Confirm the current buy box before you pay.',
  'nasal-dilator-pro':
    'On 30 November 2026 the Amazon UK listing for the small 3-pack was £19.99 and in stock. Confirm the current buy box and size before you pay.',
  'oura-ring-gen3':
    'On 12 December 2026 the old ring URL opened Heritage silver size 9 and said it was currently unavailable. The button now opens the Gen3 sizing kit, which was £10 and in stock that day. On 19 December 2026 the same kit was £4.23 and in stock. That is not a ring. Confirm the current kit price before you pay.',
  'eight-sleep-pod-6':
    'On 30 November 2026, Eight Sleep’s UK site listed the Pod 6 Cover at £2,099, against a standard price of £2,499, during a Cyber Monday sale, plus Autopilot membership. Confirm the current price, membership, and delivery date on Eight Sleep’s site.',
  'eight-sleep-base':
    'Listed as £1,699 on this page. This site does not have a dated re-check on file for this accessory. Confirm the current price on Eight Sleep’s site.',
  'eight-sleep-blanket':
    'Listed as £799 on this page. This site does not have a dated re-check on file for this accessory. Confirm the current price on Eight Sleep’s site.',
  'eight-sleep-pillow-cover':
    'Listed as £999 on this page. This site does not have a dated re-check on file for this accessory. Confirm the current price on Eight Sleep’s site.',
  'tempur-pedic-adapt':
    'On 5 December 2026 the Amazon UK buy box was £339.99 and the page said only 8 left in stock. This page is about the TEMPUR EASE topper, not the TEMPUR Adapt mattress. Confirm the current price and the exact model before you pay.',
  'silentnight-adjustable-pillow':
    'On 30 November 2026 the Amazon UK price shown on this page was £38.24 for a 2 pack. Confirm the current buy box before you pay.',
  'silentnight-ultragel-pillow':
    'On 30 November 2026 the Amazon UK price shown on this page was £25.41. Confirm the current buy box before you pay.',
  'slumberdown-memory-foam-pillow':
    'On 30 November 2026 the Amazon UK price shown on this page was £27.11 for a 2 pack. Confirm the current buy box before you pay.',
  'silentnight-45-tog-duvet':
    'On 30 November 2026 the Amazon UK price shown on this page was £20.99. Confirm the current buy box and tog before you pay.',
  'silentnight-105-tog-duvet':
    'On 30 November 2026 the Amazon UK buy box was £26.59 and in stock. On 5 December 2026 the same listing had no featured offer. On 12 December 2026 a buy box was back at £17.99, with only 8 left, sold by NEEHAM LTD. On 19 December 2026 the buy box was £23.99, in stock, sold by Branded_Bedding. Confirm the current buy box before you pay.',
  'silentnight-135-tog-duvet':
    'On 30 November 2026 the Amazon UK price shown on this page was £25.98. Confirm the current buy box and tog before you pay.',
  'manta-pro-sleep-mask':
    'On 30 November 2026 the price shown on this page was £55.20. Confirm the current price on the linked shop before you pay.',
  'myhalos-3d-sleep-mask':
    'On 30 November 2026 the price shown on this page was £9.99. Confirm the current buy box before you pay.',
  'umisleep-side-sleeper-mask':
    'On 30 November 2026 the price shown on this page was £5.12. Confirm the current buy box before you pay.',
  'loop-quiet-2':
    'On 30 November 2026 the price shown on this page was £15.95. Confirm the current buy box before you pay.',
  'alpine-sleepdeep':
    'On 30 November 2026 the price shown on this page was £12.99. Confirm the current buy box before you pay.',
  'macks-pillow-soft':
    'On 30 November 2026 the price shown on this page was £7.95 for 6 pairs. Confirm the current buy box before you pay.',
  'magnesium-glycinate-sleep':
    'On 30 November 2026 the Amazon UK buy box for EVO Nutrition Magnesium Glycinate, 120 capsules, was £7.60, against a list price of £8.95, and the page said in stock. Confirm the current price and the label before you buy.',
  'apigenin-50mg':
    'On 30 November 2026 the Amazon UK buy box for Time Health Apigenin 50mg, 120 capsules, was £18.26, against a list price of £21.49, and the page said in stock. Confirm the current price and the milligrams on the label before you buy.',
  'l-theanine-200mg':
    'On 30 November 2026 the Amazon UK buy box for Nature’s Best L-Theanine 200mg, 60 capsules, was £11.00, against a list price of £13.75, and the page said in stock. Confirm the current price and the milligrams on the label before you buy.',
  'silentnight-impress-25-topper':
    'On 5 December 2026 the Amazon UK buy box was £64.99 and the page said in stock. The bullet says front or back sleeping. Confirm the title still says 2.5cm before you pay.',
  'silentnight-impress-5-topper':
    'On 5 December 2026 the Amazon UK buy box was £89.99, against a list price of £134.00, and the page said in stock. The bullet says back or side sleeping. Confirm the title still says 5cm and Double.',
  'silentnight-impress-7-topper':
    'On 5 December 2026 the Amazon UK buy box was £112.99, against a list price of £118.99, and the page said in stock. The title says 7cm and one bullet says 5cm. Confirm the depth before you pay.',
  'silentnight-waterproof-protector':
    'On 12 December 2026 the Amazon UK buy box was £16.99, against a list price of £26.99, and the page said in stock. The water-resistance field says Waterproof. Confirm the title still says Double and 1 Pack.',
  'silentnight-supersoft-protector':
    'On 12 December 2026 the Amazon UK buy box was £18.99 and the page said in stock. The title says waterproof and the special-feature field says Water-Resistant. Confirm both before you pay.',
  'silentnight-anti-allergy-protector':
    'On 12 December 2026 the Amazon UK buy box was £14.99 and the page said in stock. The water-resistance field says Water Repellent and the wash line says 40°C. Confirm the title still says straps and Double.',
};

export function reviewPriceNote(product: Product): string {
  return (
    PRICE_NOTES[product.slug] ||
    'This page does not have a dated shop-price check on file for the figure shown. Confirm the current price on the linked shop before you buy.'
  );
}

export function reviewAudience(product: Product): { whoItsFor: string[]; whoShouldSkip: string[] } {
  const category = categoryLabels[product.category];
  const listingPoints =
    product.bestFor.length > 0
      ? `The listing or brand page mentions: ${product.bestFor.join('; ')}. Those points come from the listing, not from a test this site ran.`
      : 'This site has not tested the product, so it cannot add a “best for” claim of its own.';

  const whoItsFor = [
    `Someone comparing ${product.name} as a listed ${category.toLowerCase()} option, and who will read the safety notes first.`,
    listingPoints,
  ];

  const whoShouldSkip = [...product.safetyNotes];

  if (product.category === 'mouth-tape') {
    whoItsFor.push(
      'Only worth considering if you can already breathe through your nose while you are awake. A listing is not a diagnosis.',
    );
  }

  if (product.category === 'supplements') {
    whoShouldSkip.push(
      'This is not a treatment for insomnia. Speak to a GP or pharmacist before you take a supplement, including if you are pregnant, trying to conceive, breastfeeding, or already take medicine.',
    );
  }

  if (product.category === 'bedding' || product.slug.startsWith('eight-sleep')) {
    whoShouldSkip.push(
      'Skip this listing if you want an ordinary pillow, duvet, or mattress and you do not already have, or intend to buy, a compatible Eight Sleep Pod. Confirm compatibility on Eight Sleep’s size guide.',
    );
  }

  if (product.slug === 'tempur-pedic-adapt') {
    whoShouldSkip.push(
      'Skip this page if you are looking for the TEMPUR Adapt mattress. This note is about the TEMPUR EASE topper made from TEMPUR Adapt material.',
    );
  }

  if (product.category === 'earplugs') {
    whoShouldSkip.push(
      'Do not use adult earplugs on a baby. Check whether you can still hear a smoke alarm, and read the age notes on the pack.',
    );
  }

  whoShouldSkip.push(
    'This site has not tested the product. If the listing does not match what you need, or you are unsure, skip it and speak to a clinician where the safety notes say you should.',
  );

  return { whoItsFor, whoShouldSkip };
}
