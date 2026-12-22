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


const AUDIENCE_OVERRIDES: Record<string, { whoItsFor: string[]; whoShouldSkip: string[] }> = {
  'dream-recovery': {
    whoItsFor: [
      'Adults who already breathe clearly through their nose when awake and are comparing brand-direct fabric mouth strips.',
      'Side sleepers checking soft, silk-style strips marketed for sensitive skin who are happy to order directly outside Amazon UK.',
      'Buyers willing to verify current GBP checkout totals, pack size, and international shipping before ordering.',
    ],
    whoShouldSkip: [
      'Anyone with nasal congestion, a deviated septum, hay-fever blockage, or difficulty breathing through the nose during the day.',
      'People with suspected or diagnosed sleep apnoea, or CPAP users who have not cleared taping with their sleep clinic.',
      'Shoppers who want next-day Amazon UK dispatch or a published third-party wear test.',
    ],
  },
  zzztape: {
    whoItsFor: [
      'Adults with clear daytime nasal breathing who want to inspect ZzzTape’s brand-direct strip format before choosing a mouth tape.',
      'Readers comparing smaller direct-to-consumer tape brands against UK-stocked strips like MyoTape or Hostage Tape.',
    ],
    whoShouldSkip: [
      'Anyone who wakes gasping, snores heavily, or cannot comfortably breathe through their nose while awake.',
      'UK shoppers who require a dated GBP retail price check or local Amazon UK returns before ordering.',
      'Children, or anyone who cannot remove a strip immediately on their own.',
    ],
  },
  sayless: {
    whoItsFor: [
      'Adults with an unobstructed nose comparing SayLess Night Lips against other brand-direct everyday mouth strips.',
      'Buyers comfortable checking USD-to-GBP conversion ($26.95/30 listed) and international postage times at checkout.',
    ],
    whoShouldSkip: [
      'Bearded or heavy-stubble sleepers — this listing is not pitched for facial hair.',
      'Anyone with nasal blockage, untreated sleep apnoea, or CPAP use without clinician sign-off.',
      'Buyers who prefer UK-fulfilled strips with straightforward local returns.',
    ],
  },
  mytape: {
    whoItsFor: [
      'Adults who dislike a full-seal strip across the lips and want an elastic cotton frame that surrounds the mouth instead.',
      'UK Amazon shoppers looking for a 30-night sensitive-skin medium pack from Oxygen Advantage (check current stock first).',
    ],
    whoShouldSkip: [
      'Sleepers with beards or coarse stubble — check the dedicated MyoTape beard pack (B0G54DFVX7) rather than the medium sensitive-skin pack.',
      'Anyone who cannot nose-breathe comfortably while awake, or who uses CPAP without clinic advice.',
    ],
  },
  'hostage-tape': {
    whoItsFor: [
      'Adults with clear nasal airflow comparing a stronger-hold fabric strip stocked on Amazon UK (£12.90/30 checked 30 Nov 2026).',
      'Bearded sleepers checking wider, high-tack strips designed around facial hair (do a daytime skin test first).',
    ],
    whoShouldSkip: [
      'Anyone with fragile or easily irritated lip skin who prefers a low-tack or open-centre strip.',
      'People with nasal obstruction, colds, allergy flares, or suspected sleep apnoea.',
    ],
  },
  somnifix: {
    whoItsFor: [
      'Adults who prefer a central micro-vent slit rather than an unvented seal across the lips.',
      'UK buyers willing to order from SomniFix’s brand site (30-strip plan checked 30 Nov 2026) while Amazon UK stock is unavailable.',
    ],
    whoShouldSkip: [
      'Anyone relying on a tiny vent as a substitute for clear nasal breathing — a vent does not make taping safe with a blocked nose.',
      'CPAP users who have not asked their prescribing clinician before adding a strip.',
    ],
  },
  'silentnight-supersoft-protector': {
    whoItsFor: [
      'UK double-bed buyers wanting a softer, quilted-feel surface layer rather than a bare plastic-feeling sheet.',
      'Shoppers comparing mid-priced (£18.99 check) protectors who will verify whether they need true waterproof or water-resistant cover.',
    ],
    whoShouldSkip: [
      'Households needing guaranteed full-liquid spill protection — the listing title says waterproof while the spec field says Water-Resistant.',
      'Very hot sleepers who find quilted microfibre layers trap extra warmth.',
    ],
  },
  'silentnight-waterproof-protector': {
    whoItsFor: [
      'UK double-bed owners whose top priority is blocking spills, sweat, or night-time accidents from reaching the mattress core.',
      'Buyers comparing a dedicated waterproof barrier (£16.99 check) who can follow gentle wash/dry rules to preserve the backing.',
    ],
    whoShouldSkip: [
      'Light sleepers highly sensitive to faint membrane rustle or slightly reduced airflow compared with plain cotton protectors.',
      'Anyone expecting a waterproof sheet to cool down a warm memory-foam mattress.',
    ],
  },
  'silentnight-anti-allergy-protector': {
    whoItsFor: [
      'UK double-bed buyers wanting a budget (£14.99 check) corner-strap hollowfibre layer marketed around anti-allergy fibres.',
      'Shoppers who prefer quick elastic corner straps rather than lifting the whole mattress for a deep fitted skirt.',
    ],
    whoShouldSkip: [
      'Anyone needing a waterproof barrier — this listing is Water Repellent only, not waterproof.',
      'People with a diagnosed dust-mite allergy seeking a 60°C-washable, fully zipped mattress encasement (this washes at 40°C and uses straps).',
    ],
  },
  'silentnight-impress-25-topper': {
    whoItsFor: [
      'Front or back sleepers on a sound UK double mattress who want a light 2.5cm cushioning tweak without deep sink.',
      'Buyers keeping costs lower (£64.99 check) and wanting existing standard-depth fitted sheets to keep fitting.',
    ],
    whoShouldSkip: [
      'Side sleepers with sharp shoulder or hip pressure — the listing targets front/back sleeping, not side sleeping.',
      'Anyone trying to fix a sagging, dipped, or worn-out mattress.',
    ],
  },
  'silentnight-impress-5-topper': {
    whoItsFor: [
      'Back or side sleepers on a firm UK double mattress who want balanced 5cm memory-foam pressure relief (£89.99 check).',
      'Couples stepping up from a thin 2.5cm pad without committing to a bulky 7cm extra-deep slab.',
    ],
    whoShouldSkip: [
      'Stomach sleepers who may sink too far at the hips on 5cm of memory foam.',
      'Hot sleepers who struggle with foam heat retention, or buyers with shallow fitted sheets that will not stretch over an extra 5cm.',
    ],
  },
  'silentnight-impress-7-topper': {
    whoItsFor: [
      'Side sleepers on a very firm, structurally sound UK double mattress looking for the deepest cushioning in Silentnight’s Impress range.',
      'Buyers willing to verify the depth discrepancy on Amazon UK (title says 7cm, one bullet says 5cm) before checkout.',
    ],
    whoShouldSkip: [
      'Front sleepers, hot sleepers sensitive to thick memory foam, or anyone without deep-pocket fitted sheets.',
      'Shoppers expecting a thick topper to repair a collapsed mattress.',
    ],
  },
  'magnesium-glycinate-sleep': {
    whoItsFor: [
      'UK adults comparing chelated magnesium glycinate capsules (EVO Nutrition, 120 caps, £7.60 check) rather than magnesium oxide.',
      'Buyers who check elemental magnesium per serving against the NHS 400mg supplemental upper limit and count other multivitamins.',
    ],
    whoShouldSkip: [
      'Anyone looking for an insomnia cure — supplements do not treat chronic insomnia.',
      'People who are pregnant, breastfeeding, have kidney conditions, or take prescription medicines without speaking to a GP or pharmacist first.',
    ],
  },
  'l-theanine-200mg': {
    whoItsFor: [
      'UK adults checking a standalone 200mg L-theanine capsule (Nature’s Best, 60 caps, £11.00 check) without added caffeine or herbal blends.',
      'Readers comparing tea-derived amino-acid listings while keeping realistic expectations about emerging sleep research.',
    ],
    whoShouldSkip: [
      'Anyone treating persistent sleep onset or waking issues without speaking to a GP.',
      'Pregnant or breastfeeding readers, or anyone on blood-pressure or sedative medicines without pharmacist advice.',
    ],
  },
  'apigenin-50mg': {
    whoItsFor: [
      'UK adults inspecting a single-ingredient 50mg apigenin flavonoid capsule (Time Health, 120 caps, £18.26 check).',
      'Buyers who want transparent milligram labelling and understand that human sleep-trial evidence for apigenin remains limited.',
    ],
    whoShouldSkip: [
      'Anyone expecting a proven clinical sleep aid or substitute for CBT-I and NHS sleep hygiene.',
      'Readers who are pregnant, trying to conceive, breastfeeding, or taking interacting medications without clinician guidance.',
    ],
  },
  'eight-sleep-base': {
    whoItsFor: [
      'Existing or planned Eight Sleep Pod 4/5/6 owners who want a matched £1,699 foundation with purpose-built cable routing and Hub airflow.',
      'UK buyers who have checked bedroom door/stair delivery clearance and exact UK mattress-size compatibility.',
    ],
    whoShouldSkip: [
      'Anyone who does not own or plan to buy a compatible Eight Sleep Pod cover.',
      'Budget-conscious buyers whose existing sturdy slatted or divan UK bed frame already supports a mattress cleanly.',
    ],
  },
  'eight-sleep-blanket': {
    whoItsFor: [
      'Eight Sleep Pod owners wanting a matched breathable top blanket (£799 listed) designed to pair visually and thermally with a Pod cover.',
      'Buyers who understand this is a passive top layer rather than an independently water-cooled unit.',
    ],
    whoShouldSkip: [
      'Shoppers who do not own a Pod and simply want a cooler UK summer duvet — a 4.5 tog breathable duvet costs a small fraction of £799.',
      'Anyone expecting active water-cooling pipes inside the blanket itself.',
    ],
  },
  'eight-sleep-pillow-cover': {
    whoItsFor: [
      'Eight Sleep Pod owners looking specifically for the brand’s £999 head-and-neck layer to extend their existing Pod ecosystem.',
      'UK buyers who have verified exact pillow dimensions (UK standard 50×75cm vs US sizing) and Pod-generation compatibility.',
    ],
    whoShouldSkip: [
      'Anyone without a compatible Eight Sleep Pod Hub.',
      'Shoppers looking for an ordinary breathable cotton or gel-feel UK pillowcase.',
    ],
  },
  'alpine-sleepdeep': {
    whoItsFor: [
      'Side sleepers who want to try small, medium and large plugs from one multi-size pack (model 111.21.168) before settling on a fit.',
      'Buyers who prefer a plug Alpine describes as silicone-free, and who will check the thermoplastic polyurethane material field themselves.',
    ],
    whoShouldSkip: [
      'Anyone who needs a stated age limit on the listing: the Alpine bullets we read did not give one, and adult plugs are not for babies.',
      'Shoppers who want the noise rating described in one consistent system, since the page uses both SNR and NRR for 27.',
    ],
  },
  'loop-quiet-2': {
    whoItsFor: [
      'Side sleepers looking for a low-profile silicone plug that Loop says should not stick out when inserted correctly.',
      'People who prefer to fine-tune fit with four tip sizes, XS to L, and keep spares in the included carry case.',
    ],
    whoShouldSkip: [
      'Homes with children under 3, because Loop’s safety line warns of small parts and a choking hazard.',
      'Buyers who need a mouldable plug that sits over the ear opening rather than a tip that goes into it.',
    ],
  },
  'macks-pillow-soft': {
    whoItsFor: [
      'Side sleepers who want mouldable silicone putty that covers the ear opening instead of being pushed into the canal.',
      'Households buying several pairs at once: the title says 6 pairs for £7.95 on 30 November 2026, though the net content field says 12 pair.',
    ],
    whoShouldSkip: [
      'Anyone who wants a plug with a stem or interchangeable tips; putty is pressed over the opening and Mack’s says not to force it in.',
      'Households with infants, or where children under 15 would use plugs without adult supervision, per the listing warning.',
      'Buyers who need the pack count stated consistently across the title and details fields.',
    ],
  },
  'myhalos-3d-sleep-mask': {
    whoItsFor: [
      'Back sleepers, or anyone trying a 3D cup mask for the first time, who want the Amazon UK Sleep Masks bestseller from 30 November 2026 at £9.99.',
      'People who want cups that keep fabric off the eyes and eyelashes, plus a travel pouch.',
    ],
    whoShouldSkip: [
      'Side sleepers who already find moulded cups press into the temple against the pillow, since the bullets do not describe flat side-sleep cups.',
      'Buyers who need certainty about the fabric, because the title says cotton and the material field says memory foam.',
    ],
  },
  'umisleep-side-sleeper-mask': {
    whoItsFor: [
      'Side sleepers on a small budget: £5.12 on 30 November 2026, with a title written for side sleepers and a curved shape Umisleep says avoids pressure on the face.',
      'People who want a hook-and-loop strap they can adjust and a lighter mask (38 g on the listing).',
    ],
    whoShouldSkip: [
      'Anyone with fabric sensitivities who needs one clear composition, because the materials line lists both memory foam and nylon-spandex.',
      'Shoppers who want machine-washable care; this listing says hand wash only.',
    ],
  },
  'manta-pro-sleep-mask': {
    whoItsFor: [
      'Side sleepers willing to pay more (£55.20 on 30 November 2026) for C-shaped cups Manta says sit flat against the temple.',
      'People who want a polyester mask the care field says is machine washable.',
    ],
    whoShouldSkip: [
      'Anyone who wants to spend around £5 to £10 to find out whether a mask helps at all.',
      'Children without supervision, per Manta’s safety line.',
    ],
  },
  'breathe-right-clear': {
    whoItsFor: [
      'Adults who want a drug-free external strip for night-time congestion or snoring, and whose skin tolerates adhesive.',
      'People who cannot use mouth tape because their nose is blocked and want to look at nasal airflow first.',
    ],
    whoShouldSkip: [
      'Anyone whose skin reddens or gets sore under plasters or adhesive strips.',
      'People who need a size other than small/medium, unless the listing offers it.',
      'Anyone with loud snoring plus gasping or breathing pauses, which belongs with a GP.',
    ],
  },
  'nasal-dilator-pro': {
    whoItsFor: [
      'Adults who want nasal support without adhesive on the skin, using soft internal stents.',
      'People happy to rinse and reuse a dilator rather than throw away a strip each morning.',
    ],
    whoShouldSkip: [
      'Anyone uncomfortable with something sitting inside the nostril.',
      'Buyers who are not sure small fits, unless they choose Rhinomed’s multi-size starter pack.',
      'People who would share a device: Mute is for one person only.',
    ],
  },
  'silentnight-adjustable-pillow': {
    whoItsFor: [
      'Side sleepers who do not yet know their best pillow height and want to add or remove shredded foam through a zip.',
      'Couples or spare-room buyers who want two pillows in one box, or one pillow from the single listing.',
    ],
    whoShouldSkip: [
      'Shoppers who want a published loft in centimetres; this listing does not give one.',
      'Anyone who wants a fixed-shape foam core rather than loose shredded fill.',
    ],
  },
  'silentnight-ultragel-pillow': {
    whoItsFor: [
      'Side and back sleepers who want a gel-foam core that Silentnight says keeps its shape, with a 2-year guarantee on the listing.',
      'People who prefer a fixed-height pillow and already know the height that suits them.',
    ],
    whoShouldSkip: [
      'Anyone who needs to change pillow height, because this core is fixed.',
      'Buyers who need a clear firmness label: the title says firm while Amazon’s firmness field says Medium.',
    ],
  },
  'slumberdown-memory-foam-pillow': {
    whoItsFor: [
      'Back and side sleepers who want a pair of pillows with a memory-foam wrap over hollowfibre, about £13.56 a pillow on 30 November 2026.',
      'Buyers who want a UK-made pillow with a 2-year guarantee stated in the bullets.',
    ],
    whoShouldSkip: [
      'Anyone who needs machine-washable pillows, because care is wipe clean only.',
      'Shoppers who need the size confirmed before ordering, until the 38 × 64 cm and 74 × 48 cm conflict is checked in the menu.',
    ],
  },
  'silentnight-45-tog-duvet': {
    whoItsFor: [
      'Hot sleepers and warm bedrooms in summer, where Silentnight pitches its 4.5 tog lightweight filling.',
      'People who already throw off a heavier duvet during the night.',
    ],
    whoShouldSkip: [
      'Anyone who wakes cold in winter; a 10.5 or 13.5 tog is the warmer choice.',
      'Parents looking for a baby sleep bag, which uses a different tog scale.',
      'Buyers who need an Allergy UK mark; the listing’s hypoallergenic wording is Silentnight’s own.',
    ],
  },
  'silentnight-105-tog-duvet': {
    whoItsFor: [
      'People who want one double duvet for most of the year in a normally heated bedroom, which is how Silentnight describes 10.5 tog.',
      'Buyers comparing sellers, since this listing changed seller and price between 30 November and 19 December 2026.',
    ],
    whoShouldSkip: [
      'Anyone in a cold room who wakes chilly, where 13.5 tog may suit better.',
      'Buyers who need one clear guarantee length, because the bullets say 5 years and the details table says two.',
    ],
  },
  'silentnight-135-tog-duvet': {
    whoItsFor: [
      'People who feel the cold in winter, or sleep in cooler bedrooms, where Silentnight pitches 13.5 tog.',
      'Buyers who want a UK-made, machine-washable hollowfibre double duvet.',
    ],
    whoShouldSkip: [
      'Hot sleepers, or anyone whose room stays around 16 to 18°C and who wakes sweaty under heavy bedding.',
      'Anyone buying bedding for a baby.',
    ],
  },
};

export function reviewAudience(product: Product): { whoItsFor: string[]; whoShouldSkip: string[] } {
  if (AUDIENCE_OVERRIDES[product.slug]) {
    return AUDIENCE_OVERRIDES[product.slug];
  }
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
