import { isMergedProductSlug } from './consolidation';
export type Product = {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: 'mouth-tape' | 'nasal' | 'gadgets' | 'mattresses' | 'supplements' | 'bedding' | 'sleep-masks' | 'earplugs';
  price: string; // e.g. "£13.49 / 30 strips" (GBP for UK/international compatibility)
  priceValue: number; // for sorting
  bestFor: string[]; // tags
  pros: string[];
  cons: string[];
  description: string;
  longDescription: string;
  safetyNotes: string[];
  howToUse: string[];
  ingredients?: string;
  affiliateLink: string; // base destination. Can be overridden via env vars in lib/affiliates.ts (recommended)
  amazonAsin?: string; // Optional: ASIN for Amazon Associates link (preferred for many products)
  /** Plain-language note when the shop button is not a straightforward product match. */
  linkNote?: string;
  /** Optional shop-button wording when the default “View on Amazon” label would be unclear. */
  shopButtonLabel?: string;
  image: string;
  /** Use when the file is not a photo of this product. */
  imageAlt?: string;
  /** Shorter document title when the product name plus the site suffix is too long. */
  seoTitle?: string;
  /** Meta description. Falls back to the product name plus the short description. */
  seoDescription?: string;
  featured?: boolean;
  inStock?: boolean;
  /** Visible H2s phrased as a question, with a 40-60 word direct answer. */
  directAnswers?: { q: string; a: string }[];
  faqs?: { q: string; a: string }[];
};

export const mouthTapeProducts: Product[] = [
  {
    id: 'p1',
    slug: 'dream-recovery',
    name: 'Dream Recovery Mouth Tape',
    brand: 'Dream Recovery',
    category: 'mouth-tape',
    price: 'Brand site',
    priceValue: 35,
    bestFor: ['Listed for side sleepers', 'Listed for sensitive skin'],
    pros: [
      "Positioned around soft, breathable fabric backing for sensitive skin (manufacturer description)",
      "Marketed specifically toward side sleepers whose cheek presses against the pillow",
      "Described by the brand as hypoallergenic and latex-free (unverified by this site)",
      "Brand-direct ordering with no affiliate commission attached to our outbound link"
    ],
    cons: [
      "No matching Amazon UK listing found, so UK buyers face brand-site delivery times and returns",
      "No dated UK GBP checkout price on file — confirm landed cost including postage",
      "Full-lip coverage lacks an open centre like MyoTape or a micro-vent like SomniFix",
      "Unverified peel comfort on facial hair or reactive skin; not wear-tested here"
    ],
    description: "Silk-feel full-lip mouth tape sold directly by Dream Recovery. Research note covering fabric design, UK import checks, and sensitive-skin cautions.",
    longDescription: "Dream Recovery Mouth Tape sits at the softer, fabric-backed end of the mouth-tape market and is sold directly through the brand’s own store rather than Amazon UK (our link has no affiliate code). Unlike MyoTape’s open-centre cotton frame or SomniFix’s vented strip, Dream Recovery uses a full-lip strip format marketed around bamboo-silk comfort and side-sleeper hold. SleepBetterHub has not worn the strip, tested peel strength, or scored its sleep impact. If you are ordering from the UK, check the current pack count, GBP conversion, shipping fees, and returns policy at checkout before comparing its per-night cost against UK-stocked alternatives on our mouth-tape comparison hub.",
    safetyNotes: [
      "Clear daytime nasal airflow is mandatory: skip mouth taping during colds, sinus congestion, or hay-fever flares.",
      "Full-lip strips are adult products and unsuitable for children or anyone who cannot peel a strip off unaided.",
      "CPAP users and anyone with loud snoring, gasping, or suspected sleep apnoea need clinician sign-off first — brand mentions of CPAP are not medical clearance.",
      "Test a small piece of adhesive on your wrist or jaw during the day before trying it overnight."
    ],
    howToUse: [
      "Confirm you can breathe easily through your nose for several minutes while awake and lying down.",
      "Wash and dry the skin around your mouth, skipping heavy lip balms or night creams that stop strips sticking.",
      "Apply according to Dream Recovery’s pack directions and keep a corner easy to grip for instant removal.",
      "Peel off immediately if you feel panicky, congested, or short of breath."
    ],
    affiliateLink: 'https://dreamrecovery.io/products/dream-tape-mouth-tape',
    linkNote: 'Dream Recovery mouth tape is sold on the brand site. There is no matching Amazon UK listing, and this button has no affiliate code.',
    image: '/images/dream-recovery-tape.jpg',
    seoTitle: 'Dream Recovery Mouth Tape UK 2027',
    seoDescription: '2027 buying guide for Dream Recovery mouth tape, sold on the brand site. This page is not a wear test, and this site does not publish a star rating.',
    featured: true,
    inStock: true,
    directAnswers: [
      {
        "q": "How does Dream Recovery differ from MyoTape or SomniFix?",
        "a": "Dream Recovery is a brand-direct full-lip fabric strip pitched for soft feel and side sleepers, whereas MyoTape surrounds the lips with an open centre and SomniFix adds a central micro-vent. SleepBetterHub has not wear-tested any of them."
      }
    ],
    faqs: [
      {
        "q": "Can you buy Dream Recovery mouth tape on Amazon UK?",
        "a": "When we checked, there was no matching Amazon UK listing, so our button links directly to dreamrecovery.io with no affiliate code. Check current UK shipping rates and pack sizes on the brand site."
      },
      {
        "q": "Is Dream Recovery suitable for sensitive skin or CPAP?",
        "a": "The maker describes the adhesive as hypoallergenic and mentions CPAP compatibility, but those are manufacturer claims rather than independent tests. Do a daytime skin patch test and ask your sleep clinic before combining any tape with CPAP."
      }
    ],
  },
  {
    id: 'p2',
    slug: 'somnifix',
    name: 'SomniFix Sleep Strips',
    brand: 'SomniFix',
    category: 'mouth-tape',
    price: 'From £21 / 30 strips on brand site',
    priceValue: 21,
    bestFor: ['Beards', 'Side Sleepers', 'CPAP Users'],
    pros: [
      'The brand’s UK page describes a strip with a small central breathing vent',
      'SomniFix says the strip is designed to work with a CPAP mask',
      'The same page describes a medical-grade, hypoallergenic adhesive; this site has not tested it',
      'A 30-night refund on unused strips was listed on 30 November 2026; confirm the current terms',
    ],
    cons: [
      'The Amazon UK listing (B076CQ1NR8) was re-opened later on 30 November 2026 and was still currently unavailable, so the button goes to the brand site',
      'That brand-site click has no affiliate code',
      'This site has not tested hold on a beard, with CPAP, or on sensitive skin',
    ],
    description: 'A vented mouth strip on SomniFix’s UK site. On 30 November 2026 a 30-strip plan was £21, or £16.80 with code SLEEP20 (the page said the code ran through 1 December). Not tested here.',
    longDescription: 'SomniFix’s UK product page (checked on 30 November 2026) describes SomniFix Mouth Strips as “The Original Mouth Tape”, with a small patented breathing vent in the centre of the strip. The page says the vent is a safety backup if the nose becomes blocked, that the adhesive is medical-grade and hypoallergenic, and that the strip is designed to work with a CPAP mask. Those are the maker’s claims. This site has not tested the strip, has not used it with a CPAP mask, and has not checked the study the brand mentions. On that date the page showed £47.00 at the top, a one-month plan of 30 strips at £21.00, and a sale price of £16.80 with the code SLEEP20, which the page said ran through 1 December. A 30-night refund on unused strips was also listed. Confirm the pack, the price, and the refund terms before you buy. Amazon UK’s listing (B076CQ1NR8) was re-opened later on 30 November 2026 and was still currently unavailable. The page said we don’t know when or if this item will be back in stock, so the shop button goes to the brand site and has no affiliate code.',
    safetyNotes: [
      'The central vent, if it works as described, does not replace the ability to breathe through your nose.',
      'Do not use mouth tape if you cannot comfortably breathe through your nose while awake.',
      'If you use CPAP, ask the clinician who prescribed the mask before adding a strip.',
      'The brand says the adhesive is made for sensitive skin. This site has not tested that. A small daytime skin test is ordinary caution.',
    ],
    howToUse: [
      'SomniFix’s UK FAQ says to clean and dry the lips, centre the vent between them, press firmly, and smooth the strip from the centre outward.',
      'The same FAQ says each strip is single use.',
      'Only try it if you can nose-breathe while awake, and take it off if you feel blocked or short of breath.',
    ],
    affiliateLink: 'https://somnifix.com/en-gb/products/mouth-strips-snoring-sleep-aids',
    linkNote: 'Goes to SomniFix’s UK shop and has no affiliate code. On 30 November 2026 a 30-strip month plan was £21, or £16.80 with code SLEEP20 (through 1 December). Amazon UK listing B076CQ1NR8 was re-opened later on 30 November 2026 and was still currently unavailable.',
    image: '/images/somnifix-tape.jpg',
    seoTitle: 'SomniFix Sleep Strips UK 2027',
    seoDescription: 'SomniFix mouth tape notes from the brand’s UK site. This page is not a wear test, and this site does not publish a star rating.',
    featured: true,
    inStock: true,
    directAnswers: [
      { q: 'What is SomniFix?', a: 'SomniFix is a vented mouth strip sold on the brand’s UK site. The maker says the vent is a safety backup if the nose is blocked, and that the strip is designed to work with a CPAP mask. Those are the maker’s claims. Amazon UK was unavailable on 30 November 2026, so the button goes to the brand site.' },
    ],
    faqs: [
      { q: 'What is SomniFix?', a: 'SomniFix is a vented mouth strip sold on the brand’s UK site. The maker says the vent is a safety backup if the nose is blocked, and that the strip is designed to work with a CPAP mask. Those are the maker’s claims. Amazon UK was unavailable on 30 November 2026, so the button goes to the brand site.' },
      { q: 'What are SomniFix sleep strips?', a: 'SomniFix is a vented mouth strip sold on the brand’s UK site. The maker says the vent is a safety backup if the nose is blocked, and that the strip is designed to work with a CPAP mask. Those are the maker’s claims. Amazon UK was unavailable on 30 November 2026, so the button goes to the brand site.' },
    ],
  },
  {
    id: 'p3',
    slug: 'hostage-tape',
    name: 'Hostage Tape',
    brand: 'Hostage Tape',
    category: 'mouth-tape',
    price: '£12.90 / 30 strips',
    priceValue: 10.32,
    bestFor: ['Beards', 'CPAP', '30 strips'],
    pros: [
      'The bullets say the tape is for facial hair and that it is PAP-friendly',
      'The page showed one pouch of 30, colour Rose',
      'On 30 November 2026 the buy box was £12.90. The earlier £17.75 crossed-out price was not shown on this check',
    ],
    cons: [
      'The title says “for Women”. The bullets still talk about beards. Read both before you buy.',
      'ASIN B0C9B492LN now opens this other page, B0FBTK5YGG',
      'We have not tested the adhesive or the colour',
    ],
    description: 'Hostage Tape 30-pack. On 30 November 2026 the title said “for Women” and the bullets still said beard-friendly. The buy box was £12.90.',
    longDescription: 'On 30 November 2026, the old Amazon UK address B0C9B492LN opened a listing whose own ASIN is B0FBTK5YGG. The title is “Hostage Tape Mouth Strips – for Women, 30-Pack” and the same title also says “Beard & CPAP-Friendly”. The bullets say it is made for facial hair and that it is PAP-friendly. The colour option on the page was Rose, and the size was one pouch of 30. The buy box was £12.90. A £17.75 crossed-out price was not shown on this check. OpenBorder UK sells it and Amazon dispatches it. The page did not say the item was unavailable. This site has not tested the hold. The button uses B0FBTK5YGG so the button opens the current listing, not the old address.',
    safetyNotes: [
      'Stronger adhesive – remove slowly and carefully, especially with facial hair.',
      'Standard mouth taping safety rules apply strictly.',
      'May leave slight residue on very sensitive skin (rare).',
    ],
    howToUse: [
      'Best applied to dry skin.',
      'Center over mouth and smooth outward.',
      'For beards: press around contours of facial hair.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0FBTK5YGG',
    amazonAsin: 'B0FBTK5YGG',
    linkNote: 'Hostage Tape for Women, 30-pack, colour Rose (B0FBTK5YGG). On 30 November 2026 the old ASIN B0C9B492LN opened this page. Buy box £12.90. A £17.75 crossed-out price was not shown on this check. The title says for women and the bullets still say beard-friendly and PAP-friendly.',
    image: '/images/hostage-tape.jpg',
    seoTitle: 'Hostage Tape UK Notes 2027',
    seoDescription: 'Hostage Tape 30-pack notes from the Amazon UK listing checked on 30 November 2026. Not a wear test, and no star rating.',
    featured: true,
    inStock: true,
  },
  {
    id: 'p4',
    slug: 'zzztape',
    name: 'ZzzTape Pro Sleep Strips',
    brand: 'ZzzTape',
    category: 'mouth-tape',
    price: 'Brand site',
    priceValue: 25,
    bestFor: ['Sold on the brand site'],
    pros: [
      "Direct-to-consumer brand storefront with no affiliate code on our outbound link",
      "Straightforward single-product focus for buyers exploring alternatives to big-name strips"
    ],
    cons: [
      "No dated GBP price check, pack-count breakdown, or UK stock listing on Amazon UK",
      "Shared placeholder imagery on this page — confirm actual strip cut and material on zzztape.com",
      "No independent adhesion, residue, or sensitive-skin test conducted by this site"
    ],
    description: "Brand-direct mouth strip from ZzzTape with no Amazon UK listing or dated GBP price check on file. Research note on what to verify before ordering.",
    longDescription: "ZzzTape Pro Sleep Strips are sold solely through zzztape.com, with no Amazon UK listing found and no affiliate tracking on our button. Because SleepBetterHub holds neither a hands-on wear test nor a dated UK checkout price for ZzzTape, this note focuses on the practical checks UK shoppers should make before importing a lesser-known direct-to-consumer strip: confirm the exact strip width and cut shape (solid seal vs vented), verify whether the adhesive is acrylic or silicone-based, and calculate the landed per-night price in pounds once postage is added. If you prefer UK-dispatched stock with transparent GBP pricing, compare MyoTape or Hostage Tape on the mouth-tape hub first.",
    safetyNotes: [
      "Never seal your lips if nasal passages feel narrowed by a cold, allergies, or structural blockage.",
      "Not an apnoea intervention: heavy snoring, witnessed breathing pauses, or daytime sleepiness belong with a GP.",
      "Adult use only; do not apply to children, after heavy alcohol, or if nausea/reflux is present.",
      "Patch-test the backing adhesive on daytime skin before sleeping in it."
    ],
    howToUse: [
      "Verify strip dimensions, single-use disposal rules, and adhesive ingredients on ZzzTape’s packaging.",
      "Test comfortable nasal breathing while resting flat before bedtime.",
      "Apply to clean, dry skin and remove gently rather than ripping upward if adhesive feels tight."
    ],
    affiliateLink: 'https://zzztape.com/',
    linkNote: 'ZzzTape is sold on its own site. We could not find this brand on Amazon UK, and this button has no affiliate code.',
    image: '/images/value-mouth-tape.jpg',
    imageAlt: 'Mouth tape strips. This photo is shared with the SayLess listing and may not show ZzzTape.',
    seoDescription: 'ZzzTape listing note. Sold on the brand site, with no Amazon UK listing or dated GBP price on file. Not a wear test.',
    inStock: true,
    faqs: [
      {
        "q": "Why is there no UK price listed for ZzzTape?",
        "a": "ZzzTape is sold on its own website rather than Amazon UK and we do not have a dated GBP checkout check on file. Confirm total UK landed cost and delivery timescale on zzztape.com before ordering."
      },
      {
        "q": "Should beginners start with ZzzTape or a vented/open-centre strip?",
        "a": "First-time tapers who feel uneasy about a solid lip seal often compare open-centre frames like MyoTape or vented strips like SomniFix before trying a standard solid strip. Speak to a clinician first if you have any breathing concerns."
      }
    ],
  },
  {
    id: 'p5',
    slug: 'mytape',
    name: 'MyoTape for Sensitive Skin, Medium',
    brand: 'MyoTape',
    category: 'mouth-tape',
    price: '£14.99 / 30 nights',
    priceValue: 14.99,
    bestFor: ['Sensitive Skin', 'Around the Lips'],
    pros: [
      "Distinctive open-centre elastic cotton frame surrounds the lips instead of sealing across them",
      "UK Amazon fulfilment (£14.99 / 30 nights) avoids USD checkout and international shipping waits",
      "Dedicated sensitive-skin adhesive option plus a separate Beard pack (B0G54DFVX7) in the same range"
    ],
    cons: [
      "Medium sensitive-skin pack showed temporarily out of stock on both 5 Dec and 19 Dec 2026 checks",
      "Standard sensitive-skin version can struggle to adhere over stubble (use the beard pack if bearded)",
      "Not wear-tested by SleepBetterHub — comfort and elastic tension are manufacturer descriptions only"
    ],
    description: "Elastic cotton frame that surrounds the lips rather than sealing them shut. UK Amazon listing note covering Medium Sensitive Skin vs Beard pack stock.",
    seoDescription: 'MyoTape listing note: an open frame around the lips, not a sealed strip. Medium pack stock checks. Not a wear test.',
    longDescription: "MyoTape for Sensitive Skin (Medium, 30-night pack, £14.99 on Amazon UK) stands out from solid strips like Dream Recovery, ZzzTape, and SayLess because of its geometry: instead of covering your lips directly, the soft cotton elastic frame wraps around the perimeter of the mouth to encourage lip closure while leaving the centre open so you can still speak or open your mouth if needed. Sold by OXYGENADVANTAGE and fulfilled by Amazon UK, it is one of the easiest UK-stocked options to compare, though stock fluctuates — on 19 December 2026 the Medium sensitive-skin pack was temporarily out of stock while the dedicated Beard pack (B0G54DFVX7) was £14.99 and in stock. Note that shopper comments flag poor hold on stubble with the standard sensitive-skin adhesive.",
    safetyNotes: [
      "Even with an open centre, MyoTape is only for adults who can breathe comfortably through their nose while awake.",
      "Do not treat mouth-closure strips as a cure for obstructive sleep apnoea; ask your GP or sleep clinic first.",
      "Choose the correct size (Medium vs Large/Beard) so the elastic does not pull uncomfortably on facial skin."
    ],
    howToUse: [
      "Check stock status on Amazon UK before checkout and switch to the Beard pack (B0G54DFVX7) if you have facial hair.",
      "Gently stretch the cotton frame around clean, dry skin outside the lip line following Oxygen Advantage’s leaflet.",
      "Remove slowly from one side in the morning; discontinue if skin irritation develops."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0G54CZM1F',
    amazonAsin: 'B0G54CZM1F',
    linkNote: 'MyoTape for Sensitive Skin, Medium, 30 nights (B0G54CZM1F). On 19 December 2026 the page showed £14.99 and said temporarily out of stock. The beard pack (B0G54DFVX7) was £14.99 and in stock that day. This button still opens the medium pack, not the beard pack.',
    image: '/images/mytape.jpg',
    inStock: false,
    faqs: [
      {
        "q": "Does MyoTape seal your mouth shut?",
        "a": "No — unlike solid strips such as Dream Recovery or SayLess, MyoTape sits around the outside of the lips using light elastic tension, leaving the centre of the mouth uncovered."
      },
      {
        "q": "Which MyoTape pack should I pick if I have stubble or a beard?",
        "a": "Shopper feedback on the Medium sensitive-skin listing notes weak adhesion on stubble. Oxygen Advantage sells a separate MyoTape Beard pack (ASIN B0G54DFVX7), which was £14.99 and in stock on our 19 December 2026 check."
      }
    ],
  },
  {
    id: 'p6',
    slug: 'sayless',
    name: 'SayLess Mouth Tape',
    brand: 'SayLess',
    category: 'mouth-tape',
    price: 'From $26.95 / 30',
    priceValue: 26.95,
    bestFor: ['Side Sleepers', 'Value', 'Everyday Use'],
    pros: [
      "Pitched as an everyday 30-night strip pack direct from getsayless.com",
      "Clear headline USD pack reference ($26.95 / 30) to benchmark against UK GBP listings",
      "No affiliate commission attached to the brand-site link"
    ],
    cons: [
      "Billed in US dollars — UK buyers must check live FX rate, postage, and customs thresholds",
      "Not positioned for beards or thick stubble (check Hostage Tape or MyoTape Beard instead)",
      "Shared stock photo on this page; confirm strip dimensions and vent design on getsayless.com"
    ],
    description: "SayLess Night Lips mouth strips priced in USD ($26.95/30 listed) on the brand site. UK buyer note covering currency, shipping, and beard limits.",
    seoDescription: 'SayLess listing note. The brand site prices the strips in US dollars. Check postage, currency and beard fit. Not a wear test.',
    longDescription: "SayLess Night Lips are everyday mouth strips sold exclusively through getsayless.com, priced in US dollars (listed from $26.95 for 30 strips) with no Amazon UK storefront and no affiliate link from this site. For UK readers, the main decision factor is landed cost and convenience: once currency conversion, overseas shipping, and potential return friction are added, the per-night price can sit above UK-stocked strips such as Hostage Tape or MyoTape. The listing is also aimed at clean-shaven or light-stubble everyday sleepers rather than full beards. As with every tape on this site, this is a desk research note, not a wear test.",
    safetyNotes: [
      "Skip mouth tape whenever nasal airflow is restricted by congestion, rhinitis, or a cold.",
      "Not suitable for suspected sleep apnoea or unapproved CPAP combinations — consult a GP or sleep specialist.",
      "Avoid using after sedatives or heavy drinking, and remove immediately if breathing feels laboured."
    ],
    howToUse: [
      "Read the enclosed Night Lips leaflet carefully; SleepBetterHub has not applied the strip.",
      "Apply only to dry, oil-free skin around the mouth and confirm you can peel it off effortlessly in the dark.",
      "Stop using if redness or lip irritation appears the next morning."
    ],
    affiliateLink: 'https://getsayless.com/products/night-lips',
    linkNote: 'SayLess says Night Lips is sold on its own site, not Amazon. This button has no affiliate code.',
    image: '/images/value-mouth-tape.jpg',
    imageAlt: 'Mouth tape strips. This photo is shared with the ZzzTape listing and may not show SayLess.',
    inStock: true,
    faqs: [
      {
        "q": "How much does SayLess Night Lips cost in the UK?",
        "a": "SayLess lists prices in US dollars (shown from $26.95 for 30 strips), so the final GBP figure depends on your card exchange rate and international shipping at checkout. Compare that landed total with Amazon UK options like Hostage Tape (£12.90/30 check) or MyoTape (£14.99/30 check)."
      },
      {
        "q": "Does SayLess work with a beard?",
        "a": "This listing is not pitched for beards. Sleepers with facial hair usually look at dedicated beard-cut frames like MyoTape’s beard pack or wider high-tack strips after doing a skin patch test."
      }
    ],
  },
];

export const allProducts: Product[] = [
  ...mouthTapeProducts,
  // Nasal
  {
    id: 'n1',
    slug: 'breathe-right-clear',
    name: 'Breathe Right Clear Nasal Strips',
    brand: 'Breathe Right',
    category: 'nasal',
    price: '£8.98 / 20 strips',
    priceValue: 8.98,
    bestFor: ['Congestion', 'Allergies', 'Snoring'],
    pros: ['Drug-free strip worn on the outside of the nose', 'Easy to apply and remove', 'Widely available'],
    cons: ['Single-use only', 'Can leave slight mark on nose if worn long'],
    description: 'An external nasal strip. The linked Amazon UK pack is Clear, small/medium. This site has not tested it.',
    longDescription: 'Breathe Right Clear Nasal Strips are single-use adhesive spring bands worn across the outside of the nose to gently lift the nasal wings. This page is a buying note based on the product listing, not a wear test, and this site does not publish a star rating. External strips are often considered by people who want drug-free mechanical nasal support for night-time congestion or snoring, or as an alternative when mouth taping is not appropriate because the nose is blocked. Before buying, check the strip size (the linked Amazon UK pack is small/medium, two packs of 10) and skin type, as clear strips use a different adhesive feel from tan fabric versions. Stop using them if the bridge of the nose becomes red or sore, and speak to a GP if persistent congestion or loud snoring with gasping is disrupting your sleep.',
    safetyNotes: ['For external use only.', 'Discontinue if skin irritation occurs.'],
    howToUse: ['Clean nose. Peel and apply across bridge of nose. Press to activate spring action.'],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0CPY7QDWV',
    amazonAsin: 'B0CPY7QDWV', // Breathe Right Clear small/medium, 10 strips x 2, sold by Amazon UK
    linkNote: 'Clear small/medium strips, two packs of 10. £8.98 and in stock on Amazon UK on 30 November 2026, the same price as on 7 November.',
    image: '/images/nasal-product.jpg',
    inStock: true,
  },
  {
    id: 'n2',
    slug: 'nasal-dilator-pro',
    name: 'Mute Nasal Dilator',
    brand: 'Rhinomed',
    category: 'nasal',
    price: '£19.99 / 3-pack',
    priceValue: 19.99,
    bestFor: ['No Skin Adhesive', 'Stronger Dilation', 'Reusable'],
    pros: ['Reusable for months', 'Stronger physical dilation than external strips', 'No adhesive on skin'],
    cons: ['Can feel unusual inside nose at first', 'Needs regular cleaning'],
    description: 'Reusable internal nasal dilator from Rhinomed. The maker says trials found higher nasal airflow. Useful when adhesive strips irritate the skin.',
    longDescription: 'Mute is an internal nasal dilator made by Rhinomed. Soft stents sit inside the nostrils and hold the nasal valve slightly more open, which is the same job an external strip does, without adhesive across the nose. Rhinomed says its trials measured about 38% more nasal airflow. That figure is the manufacturer’s, not a measurement we made. The shop button opens the small 3-pack on Amazon UK, about £19.99 when checked in November 2026. Rinse it and do not share it. If small feels wrong, Rhinomed also sells a starter pack with more than one size.',
    safetyNotes: ['Clean thoroughly after each use. Do not share.'],
    howToUse: ['Insert gently into each nostril until secure but comfortable.'],
    affiliateLink: 'https://www.amazon.co.uk/dp/B011LR52UI',
    amazonAsin: 'B011LR52UI', // Mute nasal dilator, small 3-pack, Amazon UK
    linkNote: 'Mute small 3-pack. £19.99 and in stock on Amazon UK on 30 November 2026.',
    image: '/images/nasal-dilator.jpg',
    seoDescription: 'Mute nasal dilator listing note. The maker says trials found higher nasal airflow. Not a wear test, and not a snoring treatment.',
    inStock: true,
    faqs: [
      {
        q: 'What size Mute should I buy?',
        a: 'The shop button on this page opens the small 3-pack on Amazon UK. If small does not fit comfortably, Rhinomed also sells a starter pack with more than one size, so check which pack the listing shows before you pay.',
      },
      {
        q: 'How is Mute different from a nasal strip?',
        a: 'Mute is an internal dilator: soft stents sit inside the nostrils. A strip such as Breathe Right Clear is an external adhesive band worn across the outside of the nose. Mute is reusable and needs rinsing, while strips are single-use.',
      },
      {
        q: 'Can I share a Mute nasal dilator?',
        a: 'No. The care notes on this page say to rinse it after each use and not to share it. It is for one person only.',
      },
    ],
  },
  // Gadgets
  {
    id: 'g1',
    slug: 'oura-ring-4',
    name: 'Oura Ring 4',
    seoTitle: 'Oura Ring 4 UK 2027',
    seoDescription: 'Oura Ring 4 listing notes from ouraring.com on 26 December 2026. Specs are the maker’s. This page is not a wear test.',
    brand: 'Oura',
    category: 'gadgets',
    price: 'From £349 (check Oura site)',
    priceValue: 349,
    bestFor: ['Sleep Tracking', 'Health Monitoring', '24/7 Heart Rate'],
    pros: [
      'Oura Ring 4 is 40% smaller than Gen3, per ouraring.com on 26 December 2026',
      'Specs from Oura: width 7.90mm, thickness 2.88mm, weight 3.3-5.2g depending on size',
      'Battery life 5-8 days, water resistant to 100m (328ft), non-allergenic titanium',
      'Sleep, activity, and readiness scores via the Oura app (iOS and Android)',
    ],
    cons: [
      'Requires Oura membership: £5.99/month or £69.99/year after a free first month',
      'Ring 4 sizing differs from high-street ring sizes; Oura recommends a sizing kit',
      'Battery life and results vary by usage, settings, and ring size',
      'This site has not worn or tested the ring',
    ],
    description: 'Oura Ring 4 is the current flagship, succeeding Gen3 (launched Oct 2024). Specs from ouraring.com on 26 December 2026: titanium, 7.90mm wide, 2.88mm thick, 5-8 day battery. This site has not tested it.',
    longDescription: 'Oura Ring 4 is Oura\'s current flagship smart ring, succeeding the Gen3 Heritage and Horizon models. Per ouraring.com checked on 26 December 2026, the ring is made of non-allergenic titanium inside and out, is 40% smaller than Gen3, and is water resistant to 100m. The maker lists width at 7.90mm, thickness at 2.88mm, and weight at 3.3-5.2g depending on size. Battery life is stated as 5-8 days, with charging in 20-80 minutes. The Oura app (iOS and Android) provides sleep, activity, and readiness scores, plus features like blood oxygen sensing, heart rate variability, and cycle insights. Membership is £5.99/month or £69.99/year for UK members after a free first month. Oura recommends using a sizing kit before purchase as Oura sizes are unique. This site has not worn or tested the ring.',
    safetyNotes: ['Not a medical device. Consult professionals for diagnosed conditions.', 'Buy a size only after you have measured. Oura sizes are not high-street ring sizes.'],
    howToUse: ['Order a sizing kit from Oura to find your size before buying.', 'Set up via the Oura app. The ring syncs automatically via Bluetooth.', 'Wear it 24/7 for the most accurate data, including during sleep.'],
    affiliateLink: 'https://ouraring.com/product/rings',
    shopButtonLabel: 'View on ouraring.com',
    linkNote: 'Goes to Oura\'s official site. This is not an affiliate link. Oura Ring 4 succeeded Gen3; the Gen3 Heritage/Horizon sizing kit on Amazon UK (ASIN B0CSRF8JG7) may still be available but is for older models. Price check date: 26 December 2026.',
    image: '/images/gadget-tracker.jpg',
    featured: true,
    inStock: true,
  },
  {
    id: 'g2',
    slug: 'eight-sleep-pod-6',
    name: 'Eight Sleep Pod 6',
    brand: 'Eight Sleep',
    category: 'gadgets',
    price: '£2,099 (was £2,499) on 30 Nov 2026',
    priceValue: 2099,
    bestFor: ['Temperature Regulation', 'Hot Sleepers', 'Couples', 'Deep Recovery'],
    pros: [
      'Eight Sleep’s UK site states a range of 12°C to 43°C (about 54°F to 109°F), independently on each side. This site has not measured it.',
      'The same page says the Cover fits existing mattresses, in UK Single through UK Emperor, including solo sizes',
      'The maker describes sleep and health tracking in the Cover, plus a vibration and thermal alarm',
      'A 30-night trial and a 5-year warranty were listed on 30 November 2026; confirm the current terms',
    ],
    cons: [
      'It is still a large purchase. On 30 November 2026 the standard Cover price shown was still £2,499, with a sale price of £2,099',
      'Autopilot membership on that day was listed at £17 a month or £199 a year (Standard), or £25 / £299 (Enhanced). Confirm what still works without it',
      'The Hub needs space; official size on that day was 42 × 20 × 16.5 cm, 6.9 kg',
      'This site has not tested the Cover, and has not verified any Formula 1 or athlete use',
    ],
    description: 'Eight Sleep’s heated and cooled mattress cover. On 30 November 2026 the UK product page showed the Cover at £2,099, was £2,499. This site has not tested it.',
    longDescription: 'Eight Sleep’s UK Pod 6 product page, checked on 30 November 2026, describes a mattress Cover plus a Hub. The Cover is described as one inch thick, fitting over an existing mattress, in UK Single, Double, King, Super King, and Emperor, with solo sizes for one side of the bed. The site says each side can be cooled or heated independently from 12°C to 43°C (about 54°F to 109°F), that sensors in the Cover track sleep and health, and that a vibration and thermal alarm can wake one person without waking the other. The Hub is listed at 42 cm × 20 cm × 16.5 cm and 6.9 kg, with a 550 W output, and is said to fit under most bed frames. Those are the maker’s specifications. This site has not tested the Cover, and it has not verified any link to Formula 1 or professional athletes. On that date the standard Cover price shown was £2,499, with a sale price of £2,099 (£400 off). The product page also showed some solo prices at £1,399, against £1,699, and a Cyber Monday banner. Autopilot was listed at £17 a month or £199 a year (Standard), or £25 a month or £299 a year (Enhanced). A 30-night risk-free trial and a 5-year warranty were also listed; confirm what the warranty is tied to, and the current trial and sale terms, before you buy. The shop button goes to Eight Sleep’s UK site. No affiliate code is configured, so the click is not commissioned.',
    safetyNotes: [
      'Follow the setup guide carefully — the system uses water circulation.',
      'Not recommended for use with electric blankets or heated mattress pads.',
      'Consult your doctor before use if you have circulation disorders or temperature sensitivity conditions.',
      'Keep the Hub unit on a stable surface with adequate ventilation.',
    ],
    howToUse: [
      'Fit the Pod Cover over your existing mattress (check compatibility first).',
      'Position the Hub unit beside the bed and fill with distilled water.',
      'Connect to Wi-Fi and complete setup via the Eight Sleep app.',
      'Set your initial temperature preferences — the app guides you through onboarding.',
      'Autopilot learns your patterns over 1–2 weeks and begins automatic adjustments.',
    ],
    affiliateLink: 'https://www.eightsleep.com/uk/pod-cover/',
    linkNote: 'Goes to Eight Sleep\'s UK site. This is not an affiliate link. On 26 December 2026 the site showed a Boxing Day sale with up to £700 off Pod + Base. Pod 6 remains the current model. Confirm the current price and trial terms before you buy.',
    image: '/images/eight-sleep-pod.jpg',
    seoTitle: 'Eight Sleep Pod 6 UK 2027',
    seoDescription: 'Eight Sleep Pod 6 Cover listing notes. On 26 December 2026 the UK site showed a Boxing Day sale. This site has not tested it.',
    featured: true,
    inStock: true,
  },
  // Eight Sleep Accessories
  {
    id: 'g3',
    slug: 'eight-sleep-base',
    name: 'Eight Sleep Base',
    brand: 'Eight Sleep',
    category: 'bedding',
    price: '£1,699',
    priceValue: 1699,
    bestFor: ['Pod Users', 'Complete Setup', 'Bed Frame Upgrade'],
    pros: [
      "Engineered around Pod 4/5/6 cable management and Hub airflow clearance",
      "Clean low-profile frame aesthetic matched to the Eight Sleep ecosystem"
    ],
    cons: [
      "Adds £1,699 on top of the Pod Cover without providing independent active cooling",
      "Unnecessary if your current UK slatted or divan frame is structurally sound",
      "No dated UK price re-check on file — confirm current pricing and delivery terms on Eight Sleep UK"
    ],
    description: "Official £1,699 Eight Sleep structural bed foundation for Pod 4/5/6 covers. UK buyer note on cable routing, room access, and whether you actually need it.",
    longDescription: "The Eight Sleep Base (listed at £1,699, no dated re-check on file) is the structural bed foundation built specifically to sit underneath Eight Sleep Pod 4, 5, and 6 covers. Its practical selling points are neat power/water-hose routing, dedicated clearance for the bedside cooling Hub, and matching aesthetics — not active cooling of its own (cooling comes from the Pod Cover and Hub). Before adding £1,699 on top of a £2,099+ Pod Cover, UK buyers should check two basics: first, most sturdy existing UK slatted or solid divan bases already support a mattress with a Pod Cover cleanly; second, verify UK bed-size dimensions and hallway/staircase delivery access on Eight Sleep’s UK site before ordering.",
    safetyNotes: [
      "Check maximum weight load, UK mattress dimension match (Double/King/Super King), and floor clearance before delivery.",
      "Confirm electrical safety and UK 3-pin plug specifications for any powered or adjustable base variant."
    ],
    howToUse: [
      "Measure bedroom doorways, stair turns, and exact bed footprint before purchasing.",
      "Confirm Pod-generation compatibility (Pod 4, 5, or 6) on Eight Sleep’s UK checkout page."
    ],
    affiliateLink: 'https://www.eightsleep.com/uk/product/the-base/',
    linkNote: 'Goes to Eight Sleep’s UK site. No affiliate code is configured, so this click is not commissioned.',
    image: '/images/eight-sleep-pod.jpg',
    imageAlt: 'The Eight Sleep Pod on a bed. This is not a photograph of the Base.',
    inStock: true,
    faqs: [
      {
        "q": "Do I have to buy the Eight Sleep Base to use a Pod 6 Cover?",
        "a": "No. The Pod 6 Cover fits over an existing mattress on most sturdy standard bed frames. The Base is an optional £1,699 foundation for buyers wanting integrated cable routing and matched styling."
      }
    ],
  },
  {
    id: 'g4',
    slug: 'eight-sleep-blanket',
    name: 'Eight Sleep Blanket',
    brand: 'Eight Sleep',
    category: 'bedding',
    price: '£799',
    priceValue: 799,
    bestFor: ['Pod 5/6 Users', 'Extra Warmth Control', 'Cold Sleepers'],
    pros: [
      "Breathable top layer styled and weighted to complement an Eight Sleep Pod setup",
      "Adds no extra bedside hardware, noise, or water maintenance"
    ],
    cons: [
      "Passive textile layer — does not actively heat or cool on its own",
      "£799 listed price sits far above mainstream UK breathable 4.5 tog duvets",
      "No dated UK price re-check or hands-on wash test on file"
    ],
    description: "Eight Sleep’s £799 passive top blanket styled for Pod owners. UK buyer note clarifying it has no active water cooling vs standard low-tog UK duvets.",
    longDescription: "The Eight Sleep Blanket (listed at £799, no dated re-check on file) is a breathable top-layer blanket designed to pair with an Eight Sleep Pod cover rather than replace it. A common point of confusion is assuming the blanket contains active water tubing — it is a passive textile layer meant to complement the temperature-controlled mattress cover underneath. For UK shoppers who do not already own a Pod (or who simply want cooler nights), a standard 4.5 tog breathable cotton or bamboo UK duvet achieves passive top-layer ventilation for a fraction of £799. Confirm exact UK bed sizing, washability, and returns terms directly on Eight Sleep’s UK store before ordering.",
    safetyNotes: [
      "Adult bedding only; confirm exact fabric composition and washing instructions on Eight Sleep’s UK page."
    ],
    howToUse: [
      "Check UK Double/King/Super King dimensions against Eight Sleep’s size chart so overhang fits your bed.",
      "Follow the manufacturer’s wash care tag to avoid shrinking or damaging breathable fibres."
    ],
    affiliateLink: 'https://www.eightsleep.com/uk/product/the-blanket/',
    linkNote: 'Goes to Eight Sleep’s UK site. No affiliate code is configured, so this click is not commissioned.',
    image: '/images/eight-sleep-pod.jpg',
    imageAlt: 'The Eight Sleep Pod on a bed. This is not a photograph of the Blanket.',
    inStock: true,
    faqs: [
      {
        "q": "Does the Eight Sleep Blanket circulate water like the Pod Cover?",
        "a": "No — active water heating and cooling live in the Pod Cover and bedside Hub. The Blanket is a passive breathable top layer designed to pair with a Pod."
      }
    ],
  },
  {
    id: 'g5',
    slug: 'eight-sleep-pillow-cover',
    name: 'Eight Sleep Pillow Cover',
    brand: 'Eight Sleep',
    category: 'bedding',
    price: '£999',
    priceValue: 999,
    bestFor: ['Pod Users', 'Head Temperature Control', 'Hot Sleepers'],
    pros: [
      "Purpose-built to extend Eight Sleep’s ecosystem up to the head and neck zone",
      "Tailored for existing Pod owners who still feel warm around the pillow"
    ],
    cons: [
      "£999 listed price is strictly an ecosystem add-on, not a standalone pillow solution",
      "Requires checking UK (50×75cm) vs US pillow fit and exact Pod Hub compatibility",
      "No dated UK price re-check or wear test conducted by SleepBetterHub"
    ],
    description: "Eight Sleep’s £999 head-and-neck accessory for Pod ecosystems. UK buyer note on UK vs US pillow sizing and Pod-generation compatibility.",
    longDescription: "The Eight Sleep Pillow Cover (listed at £999, no dated re-check on file) targets sleepers within the Eight Sleep ecosystem who want temperature management extended up to the head and neck area alongside their Pod Cover. Because £999 is a major outlay for a pillow layer, UK buyers should verify two technical details on Eight Sleep’s UK site before checkout: exact Pod-generation compatibility (whether your existing Hub supports it and whether an Autopilot tier is required) and physical pillow dimensions, since standard UK pillows (50×75cm) differ slightly from US Standard/King pillows. If you do not own a Pod, look at ordinary breathable cotton pillowcases or UK pillow guides instead.",
    safetyNotes: [
      "Confirm electrical/tubing routing around the headboard and follow Eight Sleep’s UK setup instructions.",
      "Adult bedding accessory only."
    ],
    howToUse: [
      "Verify your Pod model generation and UK pillow dimensions on Eight Sleep’s compatibility chart before ordering.",
      "Check cover-washing rules on the brand’s care guide."
    ],
    affiliateLink: 'https://www.eightsleep.com/uk/product/the-pillow-cover/',
    linkNote: 'Goes to Eight Sleep’s UK site. No affiliate code is configured, so this click is not commissioned.',
    image: '/images/eight-sleep-pod.jpg',
    imageAlt: 'The Eight Sleep Pod on a bed. This is not a photograph of the pillow cover.',
    inStock: true,
    faqs: [
      {
        "q": "Can I use the Eight Sleep Pillow Cover without a Pod Hub?",
        "a": "No — it is designed as an add-on within the Eight Sleep Pod ecosystem. Confirm exact Hub and subscription requirements on Eight Sleep’s UK site before buying."
      }
    ],
  },
  // Mattresses & Bedding (abbreviated for space)
  {
    id: 'm1',
    slug: 'tempur-pedic-adapt',
    name: 'TEMPUR EASE Mattress Topper (Double, 135x190cm)',
    brand: 'TEMPUR',
    category: 'mattresses',
    price: '£339.99 (5 Dec 2026)',
    priceValue: 339.99,
    bestFor: ['Mattress topper', 'Double 135x190cm', 'TEMPUR Adapt material'],
    pros: [
      'The Amazon UK listing is for the TEMPUR EASE mattress topper, Double 135x190cm, 3cm thick',
      'The listing says it is made from TEMPUR Adapt material',
      'The listing says the cover is removable and washable',
    ],
    cons: [
      'This is a 3cm topper, not the TEMPUR Adapt mattress',
      'On 5 December 2026 one bullet said washable at 60°C and a heading said up to 40°C',
      'This site has not tested the topper. Confirm the size, price, and stock on Amazon before you buy',
    ],
    description: 'TEMPUR EASE mattress topper for a double bed (135x190cm), 3cm thick. The listing says it is made from TEMPUR Adapt material. This is a topper, not the TEMPUR Adapt mattress. This site has not tested it.',
    longDescription: 'This page is about the TEMPUR EASE mattress topper, not the TEMPUR Adapt mattress. On 5 December 2026 the Amazon UK listing (ASIN B0DYL16MFF) was still a Double 135x190cm topper, 3cm thick. The buy box was still £339.99, the page said only 8 left in stock (more on the way), and no crossed-out price was shown. The listing says it is made from TEMPUR Adapt material. One bullet says the cover is washable at 60°C. A heading on the same page says the covers are washable up to 40°C. The care field says machine washable cover and does not choose a temperature. The Adapt mattress itself was not the product on this listing; Tempur sells mattresses on its own site. Confirm the current price, size, and stock on Amazon. This site has not tested the topper.',
    safetyNotes: ['Follow the unpacking and care instructions on the listing.', 'The listing says to use it on a sleep surface that is already in good condition.'],
    howToUse: ['The listing says to add the topper to an existing mattress in good condition.', 'Check that you have ordered the Double 135x190cm size before you open the pack.'],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0DYL16MFF',
    amazonAsin: 'B0DYL16MFF',
    linkNote: 'This button goes to the Amazon UK listing for the TEMPUR EASE mattress topper (Double, 135x190cm), not the TEMPUR Adapt mattress. On 5 December 2026 the buy box was £339.99 and the page said only 8 left in stock (more on the way). One bullet says washable at 60°C and a heading says up to 40°C. Confirm the current price, size, and wash instruction before you buy.',
    shopButtonLabel: 'View TEMPUR EASE mattress topper on Amazon',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the TEMPUR EASE mattress topper.',
    seoTitle: 'TEMPUR EASE Mattress Topper UK 2027',
    inStock: true,
    directAnswers: [
      { q: 'Is this a Tempur-Pedic tripod, thermometer, mouse pad or blinds review?', a: 'This page is not a review of a Tempur-Pedic tripod, thermometer, mouse pad or blinds. Those searches can land here because of the brand name. The notes below are about the TEMPUR EASE mattress topper, made from TEMPUR Adapt material. It is not the TEMPUR Adapt mattress. This site has not tested the topper, and it does not sell those other products.' },
    ],
    faqs: [
      { q: 'Is this a Tempur-Pedic tripod review?', a: 'This page is not a Tempur-Pedic tripod review. Those searches can land here because of the brand name. The notes below are about the TEMPUR EASE mattress topper, made from TEMPUR Adapt material. It is not the TEMPUR Adapt mattress. This site has not tested the topper.' },
      { q: 'Is this a Tempur-Pedic thermometer review?', a: 'This page is not a review of a Tempur-Pedic thermometer. Those searches can land here because of the brand name. The notes below are about the TEMPUR EASE mattress topper, made from TEMPUR Adapt material. This site has not tested the topper.' },
      { q: 'Is this a Tempur-Pedic mouse pad review?', a: 'This page is not a review of a Tempur-Pedic mouse pad. Those searches can land here because of the brand name. The notes below are about the TEMPUR EASE mattress topper. This site does not sell a Tempur mouse pad and has not tested the topper.' },
      { q: 'Is this a Tempur-Pedic blinds review?', a: 'This page is not a review of Tempur-Pedic blinds. Those searches can land here because of the brand name. The notes below are about the TEMPUR EASE mattress topper. For darkening a bedroom, see the blackout curtains and blinds guide on this site. This site has not tested the topper.' },
    ],
  },
  {
    id: 'm8',
    slug: 'silentnight-impress-25-topper',
    name: 'Silentnight Impress 2.5cm Mattress Topper (Double)',
    seoTitle: 'Silentnight 2.5cm Mattress Topper UK 2027',
    seoDescription: '2027 UK guide: Silentnight Impress 2.5cm double mattress topper, £64.99 on Amazon UK on 5 December 2026. The bullet says front or back sleeping. This site has not slept on it.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£64.99 (5 Dec 2026)',
    priceValue: 64.99,
    bestFor: ['2.5cm', 'Front or back, on the listing', 'Double'],
    pros: [
      "Lowest cost (£64.99 check) and lightest handling in the Impress double topper trio",
      "Slim 2.5cm profile works with standard-depth UK double fitted sheets",
      "Listing explicitly targets front and back sleepers who dislike deep foam sink",
      "Removable cover listed as machine washable at 40°C"
    ],
    cons: [
      "Too shallow for bony side sleepers needing deep shoulder and hip pressure relief (see 5cm or 7cm)",
      "Listing bullets do not confirm corner straps even though some buyer reviews mention them",
      "Will not correct structural sagging in an ageing mattress"
    ],
    description: "Shallow 2.5cm memory-foam UK double topper (£64.99 check) aimed at front and back sleepers wanting mild surface softening without deep sink.",
    longDescription: "The Silentnight Impress 2.5cm Double Mattress Topper (model 357906GP, ASIN B00E9ZCYRE, £64.99 on Amazon UK checked 5 December 2026) is the slimmest and lightest option in Silentnight’s Impress memory-foam range. Silentnight’s own listing steers this 2.5cm depth toward front and back sleepers rather than side sleepers: a thin 2.5cm layer gently takes the edge off a slightly firm mattress surface without letting your hips sink out of alignment or forcing you to buy extra-deep fitted sheets. It comes with a 40°C machine-washable removable cover (foam core itself is not washed) and weighs around 3.53 lb per the listing table. Like any thin topper, it adds surface comfort only — it cannot rescue a dipped or sagging mattress.",
    safetyNotes: [
      "Mattress toppers are comfort layers, not clinical back-pain treatments — NHS guidance recommends staying active and seeing a GP if night-time back pain persists.",
      "Only place on a flat, supportive mattress; memory foam follows any existing dip underneath.",
      "Adult bedding only — never place soft memory-foam toppers in a cot."
    ],
    howToUse: [
      "Double-check the style selector on Amazon UK stays on 2.5cm (not Deep 5cm or Extra Deep 7cm) and UK Double.",
      "Unroll and allow the memory foam to expand fully in a ventilated bedroom before dressing the bed.",
      "Wash only the outer cover at 40°C as stated; never machine-wash the memory-foam slab."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B00E9ZCYRE',
    amazonAsin: 'B00E9ZCYRE',
    linkNote: 'Silentnight Impress 2.5cm, double (B00E9ZCYRE). On 5 December 2026 the buy box was £64.99 and the page said in stock. Sold by Branded_Bedding. The bullet says front or back sleeping. Confirm the title still says 2.5cm.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress topper.',
    inStock: true,
    faqs: [
      {
        "q": "Should side sleepers buy the 2.5cm Impress topper or step up to 5cm?",
        "a": "Silentnight’s own listing allocates the 2.5cm depth to front and back sleepers and the 5cm depth to back and side sleepers. Side sleepers with shoulder or hip pressure usually need at least 5cm to feel meaningful cushioning."
      },
      {
        "q": "Will standard UK double fitted sheets fit over a 2.5cm topper?",
        "a": "In most cases yes — adding 2.5cm rarely requires extra-deep sheets unless your mattress is already an extra-deep pillow-top."
      }
    ],
  },
  {
    id: 'm9',
    slug: 'silentnight-impress-5-topper',
    name: 'Silentnight Impress 5cm Mattress Topper (Double)',
    seoTitle: 'Silentnight 5cm Mattress Topper UK 2027',
    seoDescription: '2027 UK guide: Silentnight Impress 5cm double topper, £89.99 against a £134 list price on 5 December 2026. The bullet names side sleeping. This site has not slept on it.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£89.99 (5 Dec 2026)',
    priceValue: 89.99,
    bestFor: ['5cm', 'Side sleeping, on the listing', 'Double'],
    pros: [
      "Balanced 5cm depth explicitly aimed at back and side sleepers on Silentnight’s listing",
      "Stronger pressure-relief cushion than 2.5cm without the bulk or cost of the 7cm Extra Deep",
      "Significant discount off the £134.00 list price on our 5 December 2026 check (£89.99)"
    ],
    cons: [
      "Too soft/deep for many stomach sleepers, whose lower back can arch if hips sink",
      "Retains more body warmth than the thinner 2.5cm layer during warm summer nights",
      "May push standard shallow fitted sheets to their stretch limit on deeper mattresses"
    ],
    description: "Mid-depth 5cm memory-foam UK double topper (£89.99 check) pitched for back and side sleepers balancing cushioning, sheet fit, and cost.",
    longDescription: "Sitting in the middle of Silentnight’s Impress memory-foam range, the 5cm Double Mattress Topper (£89.99 against a £134.00 list price on Amazon UK, checked 5 December 2026) is the mainstream pick for back and side sleepers whose firm mattress feels unforgiving on shoulders and hips. At twice the thickness of the 2.5cm pad, 5cm gives noticeably more body contouring while avoiding the heavy bulk, extra heat build-up, and sheet-fit headaches of a 7cm slab. Confirm that your fitted sheets have at least 30cm pockets once 5cm of foam is stacked on your mattress, and remember that thicker memory foam naturally feels warmer in summer UK bedrooms than a thin pad.",
    safetyNotes: [
      "Not a medical remedy for back pain; consult a GP or physiotherapist for persistent or night-worsening pain.",
      "Cannot fix a broken spring unit or visibly dipped mattress core.",
      "Adult use only; unsuitable for infants or toddlers."
    ],
    howToUse: [
      "Verify the Amazon style selector reads 5cm Deep and UK Double (135×190cm) before paying.",
      "Let the rolled foam air out and settle flat for 24–48 hours before first sleep.",
      "Measure combined mattress + 5cm depth to check whether you need deeper fitted sheets."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B006DDGCSC',
    amazonAsin: 'B006DDGCSC',
    linkNote: 'Silentnight Impress 5cm, double (B006DDGCSC). On 5 December 2026 the buy box was £89.99, against a list price of £134.00, and the page said in stock. Sold by Branded_Bedding. The bullet says back or side sleeping. Confirm the title still says 5cm and Double.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress topper.',
    inStock: true,
    faqs: [
      {
        "q": "How do I choose between Silentnight Impress 2.5cm, 5cm, and 7cm?",
        "a": "Match depth to sleep position and mattress firmness: 2.5cm suits front/back sleepers wanting a light tweak, 5cm suits back and side sleepers on a moderately firm bed, and 7cm targets side sleepers on a rock-hard mattress who do not sleep hot."
      },
      {
        "q": "Does a 5cm memory-foam topper sleep warm?",
        "a": "Traditional memory foam insulates more than fibre or wool toppers. Pairing it with a breathable cotton fitted sheet and a lighter summer duvet helps regulate bed temperature."
      }
    ],
  },
  {
    id: 'm10',
    slug: 'silentnight-impress-7-topper',
    name: 'Silentnight Impress 7cm Mattress Topper (Double)',
    seoTitle: 'Silentnight 7cm Mattress Topper UK 2027',
    seoDescription: '2027 UK guide: Silentnight Impress double topper titled 7cm, £112.99 on 5 December 2026. One bullet still says 5cm. This site has not slept on it.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£112.99 (5 Dec 2026)',
    priceValue: 112.99,
    bestFor: ['Title says 7cm', 'Double', 'Read the 5cm bullet'],
    pros: [
      "Deepest memory-foam cushioning in Silentnight’s Impress range for heavy shoulder/hip pressure points",
      "Useful when a brand-new UK double mattress turned out far firmer than expected"
    ],
    cons: [
      "Amazon listing showed a depth mismatch (title said 7cm while a bullet said 5cm) — verify before paying",
      "Warmest and heaviest option in the trio; awkward to lift when changing sheets",
      "Requires deep-pocket fitted sheets and can feel too sinky for front or combination sleepers"
    ],
    description: "Extra-deep 7cm memory-foam UK double topper (£112.99 check) for side sleepers on very firm beds — with a listing depth discrepancy to verify first.",
    longDescription: "The Silentnight Impress 7cm Extra Deep Double Mattress Topper (£112.99 against £118.99 list on Amazon UK, checked 5 December 2026) is the thickest cushion in the Impress line, intended for side sleepers trying to soften an overly firm but structurally sound mattress. Before ordering, check one clear red flag on the Amazon page: our 5 December 2026 check found the headline title stated 7cm while one product bullet still said 5cm — confirm the exact centimetre depth in the selected variant and seller notes before paying £23 more than the 5cm model. At 7cm, expect a much deeper hugging feel, noticeably higher heat retention for hot sleepers, and the need for deep-pocket (35cm+) fitted sheets.",
    safetyNotes: [
      "Thick memory foam does not treat chronic back pain or repair a sagging mattress.",
      "Deep sink can make turning over harder for sleepers with limited mobility.",
      "Never use soft deep toppers in children’s cots."
    ],
    howToUse: [
      "Confirm the live Amazon UK specification table and style dropdown explicitly match 7cm Extra Deep Double.",
      "Check your mattress depth plus 7cm before ordering so your fitted sheets still reach underneath.",
      "Air the foam in a ventilated room upon unboxing and launder only the removable cover per label rules."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B07BDYHY2M',
    amazonAsin: 'B07BDYHY2M',
    linkNote: 'Silentnight Impress double titled 7cm (B07BDYHY2M). On 5 December 2026 the buy box was £112.99, against a list price of £118.99, and the page said in stock. Sold by Branded_Bedding. One bullet still says 5cm. Confirm the depth before you pay.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress topper.',
    inStock: true,
    faqs: [
      {
        "q": "Why does the Silentnight 7cm listing mention 5cm in a bullet?",
        "a": "Retailers sometimes share bullet templates across size/depth variants on Amazon UK. Always check the selected Style option and dimensions table at checkout before paying the extra-deep price."
      },
      {
        "q": "Will I need new fitted sheets for a 7cm topper?",
        "a": "Most likely yes. Adding 7cm on top of a typical 25–28cm UK mattress creates a 32–35cm total depth, which usually requires deep-pocket or extra-deep fitted sheets."
      }
    ],
  },
  {
    id: 'm2',
    slug: 'silentnight-adjustable-pillow',
    name: 'Silentnight Adjustable Memory Foam Pillow (2 pack)',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£38.24 / 2 pack',
    priceValue: 38.24,
    bestFor: ['Side Sleepers', 'Adjustable Height', 'Unknown Loft'],
    pros: [
      'Zip so you can add or remove shredded memory foam and change the height',
      'Silentnight surrounds the foam with hollowfibre and mesh sides',
      'The cover is removable and the listing says it can be machine washed',
      'A 2 pack, so there is a spare in the box',
    ],
    cons: [
      'Shopper comments on the listing disagree about whether it stays high enough',
      'The single-pillow listing (B0DJW5XZSR) was £23.18, against a list price of £25.00, and in stock on 30 November 2026',
      'Sold by Branded_Bedding, not Amazon',
      'We have not measured the loft or slept on it',
    ],
    description: 'The same Silentnight adjustable shredded-foam pillow, sold as a 2 pack. On 30 November 2026 this Amazon UK listing was £38.24 and in stock.',
    longDescription: 'Side sleepers mostly need a pillow that fills the gap between the shoulder and the head. The single Silentnight adjustable pillow (model 589963GE, ASIN B0DJW5XZSR) was £23.18, against a list price of £25.00, and in stock on 30 November 2026, sold by Amazon. This button still opens the 2-pack of the same pillow (ASIN B0DK78ZGZS, the same model number 589963GE). It uses shredded memory foam inside a zip, so the height can be changed by adding or removing fill. Silentnight says a hollowfibre layer and mesh sides sit around that foam, and that the cover comes off for the washing machine. The listing does not publish a loft in centimetres. On 30 November 2026 the buy box was £38.24, against a list price of £44.99, and the page said in stock. Branded_Bedding sells and dispatches it. Amazon was showing 4.4 out of 5 from 211 ratings on that page. Those are Amazon’s shopper ratings, not a score from us.',
    safetyNotes: [
      'A pillow will not fix arm weakness, severe neck pain, or headaches. NHS 111 is the right call for those.',
      'If it goes flat, add fill back or replace it. A collapsed pillow lets the head drop.',
    ],
    howToUse: [
      'Lie on your side and check that your nose is roughly level with the middle of your chest, not tipped up or down.',
      'Open the zip and add or remove shredded foam until that line is level.',
      'Use a pillowcase. Wash the removable cover as the label says.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0DK78ZGZS',
    amazonAsin: 'B0DK78ZGZS',
    linkNote: 'Silentnight Adjustable Memory Foam Pillow, 2 pack (B0DK78ZGZS, model 589963GE). On 30 November 2026 the buy box was £38.24, against a list price of £44.99, and the page said in stock. Sold by Branded_Bedding. The 1-pack listing (B0DJW5XZSR) was £23.18, against a list price of £25.00, and in stock on that day, sold by Amazon. This button still opens the 2-pack.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight pillow.',
    seoDescription: 'Silentnight adjustable pillow 2-pack listing note. £38.24 on Amazon UK on 30 November 2026. This site has not slept on it.',
    inStock: true,
  },
  {
    id: 'm3',
    slug: 'silentnight-ultragel-pillow',
    name: 'Silentnight Ultragel Premier Pillow',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£25.41',
    priceValue: 25.5,
    bestFor: ['Side Sleepers', 'Hot Sleepers', 'Shape Retention'],
    pros: [
      'A gel-foam core rather than loose fibre that collapses overnight',
      'Silentnight says the core is five times more breathable than standard memory foam',
      'Mesh sides, a hollowfibre wrap, and a 2-year guarantee on the listing',
      'Amazon lists it for side and back sleeping',
    ],
    cons: [
      'The title says firm support, while Amazon’s firmness field says Medium',
      'Shopper comments disagree on how cool and how hard it feels',
      'The height is fixed. We have not measured it.',
    ],
    description: 'A gel-foam pillow Silentnight aims at side sleepers who want the shape to last and the surface to sleep cooler.',
    longDescription: 'The Ultragel Premier (model 430388GE, ASIN B00U8WJM8Q) has a gel-foam core surrounded by hollowfibre, in a knitted cover with mesh sides. Silentnight says the open-cell core is five times more breathable than standard memory foam and that it keeps its shape instead of going flat. That breathability figure is the manufacturer’s, not a test we ran. The product title says firm support. Amazon’s firmness field on the same page says Medium. The listing names side and back sleepers and a 2-year guarantee. It does not state a height in centimetres. On 30 November 2026 the buy box was £25.41, against a list price of £28.98, and the page said in stock. Sold by Branded_Bedding. Amazon was showing 4.2 out of 5 from 1,202 ratings. Those ratings are Amazon’s.',
    safetyNotes: [
      'Do not treat a cooler pillow as a fix for night sweats that come with illness. Speak to a GP if that is new for you.',
      'Replace it if the core collapses and your head starts to drop toward the mattress.',
    ],
    howToUse: [
      'Use it on your side and check that your head stays level with your spine.',
      'If your neck bends upward, this pillow is too high for you. Try the adjustable Silentnight instead.',
      'The listing does not say the foam core is machine-washable. Use a pillowcase and follow the care label.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B00U8WJM8Q',
    amazonAsin: 'B00U8WJM8Q',
    linkNote: 'Silentnight Ultragel Premier, one pillow, £25.41 and in stock on Amazon UK on 30 November 2026, against a list price of £28.98. Sold by Branded_Bedding. The “5× more breathable” line is Silentnight’s claim.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the Ultragel pillow.',
    inStock: true,
  },
  {
    id: 'm4',
    slug: 'slumberdown-memory-foam-pillow',
    name: 'Slumberdown Memory Foam Plus Pillow (2 pack)',
    seoTitle: 'Slumberdown Memory Foam Pillow UK 2027',
    brand: 'Slumberdown',
    category: 'mattresses',
    price: '£27.11 / 2 pack',
    priceValue: 27.11,
    bestFor: ['Side Sleepers', 'Value', 'Pairs'],
    pros: [
      'Two pillows, about £15.95 each at the checked price',
      'A memory-foam wrap around hollowfibre, which is firmer than fibre alone',
      'The title says UK-made, with a 2-year guarantee in the bullet points',
      'Marketed for back and side sleeping',
    ],
    cons: [
      'The title says 38 × 64 cm and the description says 74 × 48 cm. Check the size menu.',
      'Wipe clean only, so use a protector',
      'We have not measured how high it stays after a night',
    ],
    description: 'A two-pack with a memory-foam shell over fibre filling. Read the size on the listing before you buy, because the page disagrees with itself.',
    longDescription: 'Slumberdown’s Memory Foam Plus 2-pack (ASIN B01N46GW3H) puts a memory-foam wrap around what the brand calls Cloud Cluster hollowfibre. The listing says the foam is there to mould around the neck while the fibre keeps the feel softer, and the title says the pillows are UK-made and non-allergenic, with a 2-year guarantee. The cover is polyester and the filling is hollowfibre. Care is wipe clean only. On 30 November 2026 the 2-pack was £27.11 and in stock. The page priced that at £13.56 a pillow and showed 15% savings. Amazon was showing 4.1 out of 5 from 936 ratings. The title and the dimensions field say 38 × 64 cm. The description on the same page says L74, W48 cm. Those are different pillows. Confirm the size in the menu before you order. We have not slept on it.',
    safetyNotes: [
      'A cheaper pair is not a reason to keep a pillow that lets your head drop.',
      'Neck pain with weakness, numbness, or a bad headache needs a clinician, not another pillow.',
    ],
    howToUse: [
      'Confirm the size on the Amazon page. The title and the description do not match.',
      'Use a washable protector, because the pillow itself is wipe clean only.',
      'On your side, your head should stay level with your spine. If it does not, this fill is the wrong height.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B01N46GW3H',
    amazonAsin: 'B01N46GW3H',
    linkNote: 'Slumberdown Memory Foam Plus, 2-pack, £27.11 and in stock on Amazon UK on 30 November 2026. The title says 38 × 64 cm and the description says L74, W48 cm.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Slumberdown pillows.',
    seoDescription: 'Slumberdown memory foam pillow 2-pack listing note. The title and size field disagree. This site has not slept on it.',
    inStock: true,
  },
  {
    id: 'm5',
    slug: 'silentnight-45-tog-duvet',
    name: 'Silentnight Summer Breeze 4.5 Tog Duvet (Double)',
    seoTitle: 'Silentnight 4.5 Tog Duvet UK 2027',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£20.99',
    priceValue: 20.99,
    bestFor: ['4.5 Tog', 'Hot Sleepers', 'Warm Rooms'],
    pros: [
      'The title and the selected size are Double, and the measurements field says 2 × 2 metres',
      'Silentnight calls 4.5 tog a summer weight for warm nights and people who overheat',
      'The material fields say microfibre and hollowfibre, and the bullets say it is machine washable',
      'The bullets say it does not include contents likely to cause allergies',
    ],
    cons: [
      'Which? puts summer duvets at 1 to 4 tog. 4.5 is slightly warmer than that band.',
      'The listing does not state a wash temperature or a guarantee',
      'The age field includes “Kid”. This is not a baby sleep bag.',
      'We have not slept under it',
    ],
    description: 'Silentnight’s lightweight double duvet. The buy box was £20.99, in stock, on 30 November 2026, against a list price of £24.99. Use it when the bedroom runs warm.',
    longDescription: 'The Summer Breeze (model 609722GE, ASIN B00TQWMVV4) is the 4.5 tog double. On 30 November 2026 the title still said Double, and the buy box was £20.99 and in stock. The same page showed a list price of £24.99. Silentnight’s bullets call the filling lightweight and breathable, say the cover is moisture-wicking, and say 4.5 tog is for summer and for people who overheat. Those are Silentnight’s words. The material fields say microfibre and hollowfibre. The care field says machine wash and does not give a temperature. The bullets say it is hypoallergenic because it “does not include any contents likely to cause allergies.” That is not an Allergy UK mark. Amazon was showing 4.6 out of 5 from 12,204 ratings. Those ratings are Amazon’s. The age field says Adult, Youth, Kid. Do not use an adult duvet tog chart for a baby.',
    safetyNotes: [
      'Night sweats that are new, with fever, or with a pregnancy or menopause symptom you are worried about, belong with a GP. A lighter duvet is not the treatment.',
      'Baby sleep bags use a different tog scale. See the Lullaby Trust and NHS Start for Life, not this listing.',
    ],
    howToUse: [
      'Put it in a duvet cover. The listing is the duvet, not the cover.',
      'Use it when the room is warm or you already throw a heavier duvet off. If you wake cold, it is too light.',
      'Wash it only as the care label allows. The Amazon page does not state the temperature.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B00TQWMVV4',
    amazonAsin: 'B00TQWMVV4',
    linkNote: 'Silentnight Summer Breeze 4.5 tog, double, £20.99 and in stock on Amazon UK on 30 November 2026. The page showed a list price of £24.99. Confirm the size menu still says Double.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the Silentnight duvet.',
    inStock: true,
  },
  {
    id: 'm6',
    slug: 'silentnight-105-tog-duvet',
    name: 'Silentnight Deep Sleep 10.5 Tog Duvet (Double)',
    seoTitle: 'Silentnight 10.5 Tog Duvet UK 2027',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£23.99',
    priceValue: 23.99,
    bestFor: ['10.5 Tog', 'All Year', 'Heated Rooms'],
    pros: [
      'The title says 200 × 200 cm, and the size selected was Double',
      'Silentnight’s bullet says 10.5 tog is for all year round, and that it is made in the UK',
      'Hollowfibre filling in a microfibre cover, machine washable, on the listing',
      'The cheapest of the three Silentnight doubles checked that day',
    ],
    cons: [
      'The bullets promise a 5-year guarantee. The details table says a two-year warranty.',
      'Amazon’s seasons field says Spring, while the bullet says all year. The warmth field says Heavyweight.',
      'Which? puts 10.5 at the cool end of a winter duvet. A cold room can leave you chilly.',
      'On 5 December 2026 this listing had no featured offer. On 12 December 2026 a buy box was back at £17.99, sold by NEEHAM LTD. On 19 December 2026 the buy box was £23.99, in stock, sold by Branded_Bedding',
      'We have not slept under it',
    ],
    description: 'A 10.5 tog double Silentnight calls all-year. On 19 December 2026 the buy box was £23.99 and in stock, sold by Branded_Bedding. Read the guarantee line twice: the page disagrees with itself.',
    longDescription: 'The Deep Sleep 10.5 tog double (model 444736GE, ASIN B075X1QXK6) is titled as 200 × 200 cm. On 30 November 2026 the title still said 200 × 200 cm. The buy box was £26.59, the page said in stock, and the seller line said Sold by Amazon. On 5 December 2026 the same listing had no featured offer. Amazon’s line said it had recently seen better prices on Amazon or from other retailers, and that the price was higher than typical. There was no buy box to record that day. On 12 December 2026 a buy box was back: £17.99, only 8 left in stock, sold by NEEHAM LTD. On 19 December 2026 the buy box was £23.99, the page said in stock, and the seller line said sold by Branded_Bedding. The £26.59 figure is a 30 November reading, not the price on the later checks. The bullets say 10.5 tog is ideal all year, the filling is generous, it is hypoallergenic in the sense that it does not include known allergy-causing contents, it is machine washable, it is made in the UK, and there is a 5-year manufacturer’s guarantee. The details table on the same page says “Two-year warranty from the date of purchase against defects in materials and workmanship.” The product description says machine washable at 40°C. The seasons field says Spring. The fabric-warmth field says Heavyweight. Amazon was showing 4.7 out of 5 from 9,190 ratings on 5 December 2026. Those ratings are Amazon’s. We have not washed it or slept under it.',
    safetyNotes: [
      'A medium tog will not fix night sweats from illness. Speak to a GP if that is new.',
      'This is an adult duvet. Baby sleep-bag togs are a different scale.',
    ],
    howToUse: [
      'Use a cover. Check the size menu still says Double, 200 × 200 cm, before you pay.',
      'If you wake hot, step down to the 4.5 tog. If you wake cold after the heating goes off, step up to 13.5.',
      'The product description says machine washable at 40°C. Follow the care label on the pack.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B075X1QXK6',
    amazonAsin: 'B075X1QXK6',
    linkNote: 'Silentnight Deep Sleep 10.5 tog, double (B075X1QXK6). On 30 November 2026 the buy box was £26.59 and in stock, sold by Amazon. On 5 December 2026 the same page had no featured offer. On 12 December 2026 a buy box was back at £17.99, only 8 left, sold by NEEHAM LTD. On 19 December 2026 the buy box was £23.99 and in stock, sold by Branded_Bedding. The bullets say a 5-year guarantee and the details table says two years.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight duvet.',
    inStock: true,
  },
  {
    id: 'm7',
    slug: 'silentnight-135-tog-duvet',
    name: 'Silentnight Deep Sleep 13.5 Tog Duvet (Double)',
    seoTitle: 'Silentnight 13.5 Tog Duvet UK 2027',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£25.98',
    priceValue: 22.05,
    bestFor: ['13.5 Tog', 'Winter', 'Cold Sleepers'],
    pros: [
      'Silentnight’s bullet says 13.5 tog is for winter, and the seasons field also says Winter',
      'The size selected was Double, and the measurements field says 2 × 2 metres',
      'Made in the UK, hollowfibre, machine washable, on the listing',
      'Which? says most people find 13.5 tog enough for a British winter',
    ],
    cons: [
      'The bullets say a 5-year guarantee. The details table says two years.',
      'The warmth field says Heavyweight. A bedroom that stays at 18°C can be too warm under it.',
      'The listing does not state a wash temperature',
      'We have not slept under it',
    ],
    description: 'Silentnight’s winter-weight double. £25.98 and in stock on 30 November 2026. The right starting point when the heating goes off and you feel the cold.',
    longDescription: 'The Deep Sleep 13.5 tog double (model 444767GE, ASIN B01N12TK0A) was in stock at £25.98 on 30 November 2026, and the title still said Double. The bullets say 13.5 tog is ideal for winter, the duvet is made in the UK, it is machine washable, and there is a 5-year manufacturer’s guarantee. The details table says a two-year warranty against defects in materials and workmanship. The product description says machine washable at 40°C. The seasons field says Winter and the warmth field says Heavyweight, which matches the bullet better than the 10.5 tog page does. The filling fields say hollowfibre and microfibre. Hypoallergenic, on this listing, means Silentnight says it does not include contents likely to cause allergies. Amazon was showing 4.7 out of 5 from 2,690 ratings. Those ratings are Amazon’s.',
    safetyNotes: [
      'Feeling the cold every night, with shivering, confusion, or an illness, is a reason to talk to a clinician. A higher tog is not the treatment.',
      'Do not put this over a baby. Adult winter togs and baby sleep-bag togs are not the same number.',
    ],
    howToUse: [
      'Use a cover, and confirm Double is still the size in the menu.',
      'If you wake sweaty in a room that stays around 16 to 18°C, this is too much insulation. Use the 10.5 tog.',
      'Wash only as the label allows. The Amazon page does not give the temperature.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B01N12TK0A',
    amazonAsin: 'B01N12TK0A',
    linkNote: 'Silentnight Deep Sleep 13.5 tog, double, £25.98 and in stock on Amazon UK on 30 November 2026. Sold by Branded_Bedding. The bullets say a 5-year guarantee, the details table says two years, and the description says wash at 40°C.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight duvet.',
    inStock: true,
  },
  {
    id: 'sm1',
    slug: 'manta-pro-sleep-mask',
    name: 'Manta Pro Sleep Mask',
    seoTitle: 'Manta Pro Sleep Mask UK 2027',
    seoDescription: 'Manta Pro sleep mask listing notes, including the £55.20 Amazon UK price from 30 November 2026. Not a wear test, and no star rating.',
    brand: 'Manta Sleep',
    category: 'sleep-masks',
    price: '£55.20',
    priceValue: 55.2,
    bestFor: ['Side Sleepers', 'Flat Cups', 'Blackout'],
    pros: [
      'The listing is written for side sleeping: a slim angled strap and C-shaped eye cups',
      'Manta says the cups sit flat against the temple so nothing sits between your head and the pillow',
      'Polyester, and the care field says machine wash',
      'Sold by MantaSleep and dispatched by Amazon',
    ],
    cons: [
      '£55.20 on 30 November 2026, the expensive one of the three',
      'The colour field says “Blackone”, which is Amazon’s label, not a colour we have seen',
      'The safety line says not to use it if you cannot remove the mask yourself, and not for children without supervision',
      'We have not worn it',
    ],
    description: 'Manta’s side-sleeper mask. £55.20 and in stock on Amazon UK on 30 November 2026. The listing’s point is cups that sit flat against the temple.',
    longDescription: 'The Manta Pro (model PRO, ASIN B0C36K8SJJ) is titled as a light-blocking sleep mask for side sleepers. On 30 November 2026 the buy box was £55.20 and the page said in stock. MantaSleep sells it and Amazon dispatches it. The bullets say a slim angled strap and C-shaped eye cups are there so the mask is comfortable on your side, and that the cups block light. The product description says the cups sit flat against the temple so there is nothing between your head and the pillow. That is Manta’s claim. The material field says polyester. Care says machine wash. The age field says Adult. The colour field says “Blackone”. Amazon showed 4.1 out of 5 from 1,801 ratings, and the mask was number 70 in Sleep Masks. The safety line says: do not use it if the user has difficulty breathing or removing the mask themselves, and it is not suitable for children without supervision. We have not worn it.',
    safetyNotes: [
      'Do not use a sleep mask if you cannot take it off yourself.',
      'Manta says this one is not suitable for children without supervision.',
      'A mask does not treat insomnia, snoring, or a stiff neck.',
    ],
    howToUse: [
      'Lie on your side with it on before you rely on it. The cup should not dig into the temple that is against the pillow.',
      'Adjust the eye cups and the strap. Manta’s directions say the cups should sit flat against the temples.',
      'The listing says it is machine washable. Follow the label in the parcel.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0C36K8SJJ',
    amazonAsin: 'B0C36K8SJJ',
    linkNote: 'Manta Pro sleep mask, ASIN B0C36K8SJJ. £55.20 and in stock on Amazon UK on 30 November 2026. Sold by MantaSleep.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the Manta sleep mask.',
    inStock: true,
  },
  {
    id: 'sm2',
    slug: 'myhalos-3d-sleep-mask',
    name: 'MyHalos 3D Sleep Mask',
    seoTitle: 'MyHalos 3D Sleep Mask UK 2027',
    brand: 'myhalos',
    category: 'sleep-masks',
    price: '£9.99',
    priceValue: 9.99,
    bestFor: ['3D Cups', 'Eyelashes', 'Best Seller'],
    pros: [
      'Number 1 in Amazon UK Sleep Masks on 30 November 2026, at £9.99',
      'The bullets describe 3D cups and no pressure on the eyes',
      'The longer product title says side-sleeper friendly, and the page includes a storage pouch',
      'Dispatched by Amazon. The seller was First Option Products',
    ],
    cons: [
      'The short title says cotton. The material field says memory foam. The page does not settle that.',
      'The five bullets do not describe a flat side-sleep strap. “Side sleeper” is in the longer title only.',
      'Hand wash only. The safety line says keep it away from fire.',
      'We have not worn it',
    ],
    description: 'The Amazon UK sleep-mask bestseller on 30 November 2026. £9.99, grey, with 3D cups. The listing disagrees with itself about cotton and foam.',
    longDescription: 'The MyHalos mask opened on grey (model HM-SL3P-MASK, ASIN B0F7HJ428M). On 30 November 2026 the buy box was £9.99, in stock, against a list price of £13.99. The page said 200+ bought in the past month. It was number 1 in Sleep Masks, with 4.6 out of 5 from 27,193 ratings. Those ratings are Amazon’s. First Option Products sells it and Amazon dispatches it. The short title says “Cotton 3D Sleep Mask”. The material field says memory foam. The longer title says soft cotton and side-sleeper friendly. The bullets talk about blackout, a flexible nose piece, no pressure on the eyes, memory foam, a travel pouch, and a 1-year warranty. They do not describe cups that sit flat on a pillow. Dimensions on the page: 27.38 × 13.16 × 1.88 cm, 60 g. Care is hand wash only. The safety line says hand wash only, keep away from fire, and do not use it if you have difficulty breathing or removing the mask yourself. The age field says Adult. We have not worn it.',
    safetyNotes: [
      'Do not use it if you cannot take the mask off yourself. That warning is on the listing.',
      'The page says hand wash only and keep it away from fire.',
      'A bestseller rank is not a sleep test.',
    ],
    howToUse: [
      'Check the colour menu. This button opened the grey one.',
      'Lie on your side. If the cup digs into your temple, this shape is wrong for you even if the longer title says side sleeper.',
      'Hand wash only, as the listing says.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0F7HJ428M',
    amazonAsin: 'B0F7HJ428M',
    linkNote: 'MyHalos 3D sleep mask, grey, ASIN B0F7HJ428M. £9.99 and in stock on Amazon UK on 30 November 2026. List price on the page was £13.99.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the MyHalos sleep mask.',
    seoDescription: 'MyHalos 3D sleep mask listing note. £9.99 on Amazon UK on 30 November 2026. The listing disagrees about cotton and foam. Not a wear test.',
    inStock: true,
  },
  {
    id: 'sm3',
    slug: 'umisleep-side-sleeper-mask',
    name: 'Umisleep Side Sleeper Mask',
    seoTitle: 'Umisleep Side Sleeper Mask UK 2027',
    brand: 'Umisleep',
    category: 'sleep-masks',
    price: '£5.12',
    priceValue: 5.12,
    bestFor: ['Side Sleepers', 'Low Price', '3D Cups'],
    pros: [
      'The title and the first bullet both say it is for side sleepers',
      '£5.12 on 30 November 2026, in stock, against a list price of £7.99',
      'The bullets describe a curved shape, a nose seal, and 3D space for eyelashes',
      'Dispatched by Amazon. The seller was PRDE',
    ],
    cons: [
      'The material field lists “100% Memory Foam” and “83% Nylon and 17% Spandex” on the same line',
      'Hand wash only. The safety line is one sentence about allergies',
      'Amazon’s Choice and a low price are not a measurement of how it feels at 3am',
      'We have not worn it',
    ],
    description: 'A £5.12 mask whose Amazon title is written for side sleepers. In stock on 30 November 2026. The materials line lists two different fabrics.',
    longDescription: 'The Umisleep mask (model YZ01, ASIN B09DXYX7BQ) is titled “Sleep Mask for Side Sleepers” and the colour on the page was black. On 30 November 2026 the buy box was £5.12, in stock, against a list price of £7.99. The page showed Amazon’s Choice and said 100+ bought in the past week. It was number 16 in Sleep Masks, with 4.5 out of 5 from 3,481 ratings. Those ratings are Amazon’s. PRDE sells it and Amazon dispatches it. The first bullet says a curved structure, designed for side sleepers, to avoid pressure on the face. Later bullets say it meets the bridge of the nose, the strap adjusts, and a 3D eye socket leaves room for eyelashes. The material field says “100% Memory Foam, 83% Nylon and 17% Spandex”, which is two compositions. Care is hand wash only. Closure is hook and loop. Dimensions: 22 × 1.2 × 10 cm, 38 g. The age field says Women, Men. The safety line says to check for material compatibility to avoid allergic reactions. We have not worn it.',
    safetyNotes: [
      'The only safety line on the listing is to check the material if you react to fabrics.',
      'The age field says women and men. It does not describe a child’s mask.',
      'A mask will not fix a pillow that lets your head drop.',
    ],
    howToUse: [
      'The page says hand wash it. One shopper review said it asks you to wash it before first use. Follow the label.',
      'Lie on your side and see whether the curved edge digs in. The bullet claims it will not. That is Umisleep’s claim.',
      'If you see light at the nose, this one has not sealed, whatever the title says.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B09DXYX7BQ',
    amazonAsin: 'B09DXYX7BQ',
    linkNote: 'Umisleep side-sleeper mask, black, ASIN B09DXYX7BQ. £5.12 and in stock on Amazon UK on 30 November 2026. List price on the page was £7.99.',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Umisleep sleep mask.',
    seoDescription: 'Umisleep side-sleeper mask listing note. £5.12 on Amazon UK on 30 November 2026. The materials line lists two fabrics. Not a wear test.',
    inStock: true,
  },
  {
    id: 'ep1',
    slug: 'loop-quiet-2',
    name: 'Loop Quiet 2 Earplugs',
    seoTitle: 'Loop Quiet 2 Earplugs UK 2027',
    brand: 'Loop',
    category: 'earplugs',
    price: '£15.95',
    priceValue: 15.95,
    bestFor: ['Side Sleepers', 'Reusable', 'Low Profile'],
    pros: [
      'The bullets say the plugs are comfortable for side-sleepers and should not stick out when inserted correctly',
      'Four tip sizes, XS to L, and a carry case',
      'The bullets say 24 dB (SNR). Sold by Loop Earplugs UK and dispatched by Amazon',
    ],
    cons: [
      '£15.95 on 30 November 2026, against a list price of £19.95',
      'The safety line is a choking warning for children under 3',
      'We have not worn them',
    ],
    description: 'White, £15.95, in stock on 30 November 2026. The listing says they should not stick out.',
    longDescription: 'The Loop Quiet 2 (model en-qt-wht-03, ASIN B0D3V4V1KD) opened on white. On 30 November 2026 the buy box was £15.95, in stock, against a list price of £19.95. Loop Earplugs UK sells it and Amazon dispatches it. The material field says silicone. The bullets say up to 24 dB (SNR), four tip sizes from XS to L, and that the plugs offer comfort day and night, even for side-sleepers. One bullet says that, inserted correctly, they should not stick out. The product information table lists the single number rating and the noise reduction rating as 24 as well. Amazon showed 4.1 out of 5 from 35,393 ratings, and the page said it was number 1 in Ear Plugs. Those ratings and that rank are Amazon’s. The safety line says the product contains small parts and may be a choking hazard for children under 3. We have not worn them.',
    safetyNotes: [
      'Loop says this contains small parts and may be a choking hazard for children under 3. Keep it away from young children.',
      'A plug that hurts, or that you cannot get out, is a reason to stop and ask NHS 111 or a GP. Do not dig in the ear.',
      'Earplugs are not a treatment for the person who snores. Pauses, choking, or daytime sleepiness belong with a GP.',
    ],
    howToUse: [
      'The listing says to use the QR code in the pack for the fitting steps, and to twist the plug so it sits in.',
      'Try it on your side before you rely on it. The bullet claims it should not stick out. That is Loop’s claim.',
      'Check you can still hear a smoke alarm. This page has not measured that.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0D3V4V1KD',
    amazonAsin: 'B0D3V4V1KD',
    linkNote: 'Loop Quiet 2, white, ASIN B0D3V4V1KD. £15.95 and in stock on Amazon UK on 30 November 2026. List price on the page was £19.95. Sold by Loop Earplugs UK.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the Loop earplugs.',
    inStock: true,
  },
  {
    id: 'ep2',
    slug: 'alpine-sleepdeep',
    name: 'Alpine SleepDeep Earplugs',
    seoTitle: 'Alpine SleepDeep Earplugs UK 2027',
    brand: 'Alpine',
    category: 'earplugs',
    price: '£12.99',
    priceValue: 12.99,
    bestFor: ['Side Sleepers', 'Snoring Noise', 'Three Sizes'],
    pros: [
      'The title and the first bullet both say the plugs are for side sleeping',
      'Three sizes in the pack, small, medium and large',
      'The bullet says up to 27 dB (SNR), and that you should still hear an alarm or a baby monitor',
    ],
    cons: [
      'The bullets say silicone-free. The material field says thermoplastic polyurethane',
      'The bullets say 27 dB (SNR). The details table also lists a noise reduction rating of 27. Those are different rating names',
      'A line on the page says “While promotional stock lasts.” We have not worn them',
    ],
    description: 'Three sizes, £12.99, in stock on 30 November 2026. The title says side sleeping.',
    longDescription: 'The Alpine SleepDeep multi-size pack (model 111.21.168, ASIN B0GMQV4K1C) is titled for sleep, and the title includes “Side Sleeping”. On 30 November 2026 the buy box was £12.99, in stock, against a list price of £16.95. Alpine Hearing Protection sells it and Amazon dispatches it. The colour field says White/Blue. The material field says thermoplastic polyurethane. The bullets say the plugs are silicone-free and hypoallergenic, reusable for up to 6 months, and designed for side sleepers, with an oval shape that uses body heat to mould. Those are Alpine’s claims. The noise bullet says up to 27 dB (SNR), and that you can still hear an alarm or a baby monitor. The product information table lists both the single number rating and the noise reduction rating as 27. A later paragraph on the same page says 27 dB NRR. SNR and NRR are not the same system. The page uses both labels for 27. A line under the rating says “While promotional stock lasts.” Amazon showed 3.8 out of 5 from 27,257 ratings, and the page said it was number 11 in Ear Plugs. Those figures are Amazon’s. The bullets on this page did not include a child warning. We have not worn them.',
    safetyNotes: [
      'The bullets say you should still hear an alarm or a baby monitor. Check that yourself. This site has not measured it.',
      'The bullets we read did not state an age limit. Do not use an adult plug for a baby.',
      'If a plug will not come out, do not dig. Contact NHS 111 or a GP.',
    ],
    howToUse: [
      'The listing says to start with the multi-size pack and watch Alpine’s how-to video so the size stays in.',
      'Lie on your side. The first bullet claims the oval shape is comfortable there. That is Alpine’s claim.',
      'The page says they are reusable for up to 6 months and easy to clean. Follow the pack.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0GMQV4K1C',
    amazonAsin: 'B0GMQV4K1C',
    linkNote: 'Alpine SleepDeep, 3-size pack, ASIN B0GMQV4K1C. £12.99 and in stock on Amazon UK on 30 November 2026. List price on the page was £16.95. Sold by Alpine Hearing Protection.',
    image: '/images/hero-bedroom.jpg',
    imageAlt: 'A dim bedroom. This is not a photograph of the Alpine earplugs.',
    inStock: true,
  },
  {
    id: 'ep3',
    slug: 'macks-pillow-soft',
    name: "Mack's Pillow Soft Earplugs",
    seoTitle: "Mack's Pillow Soft Earplugs UK 2027",
    brand: "Mack's",
    category: 'earplugs',
    price: '£7.95 / 6 pairs',
    priceValue: 7.95,
    bestFor: ['Side Sleepers', 'Mouldable', 'Cover the Ear'],
    pros: [
      'The safety line says to cover the ear and not to force the plug into the canal',
      'The description says mouldable silicone putty that reduces noise by 22 decibels',
      '£7.95 for a 6-pair pack on 30 November 2026, in stock, dispatched by Amazon',
    ],
    cons: [
      'One bullet is still in German: “Ungiftiger, hypoallergener Schutz.”',
      'The title says 6 pairs. The net content field says 12 pair. Check the pack size',
      'The warning says adult supervision under 15, and that a misused plug can lodge in the ear. We have not worn them',
    ],
    description: 'Silicone putty, £7.95 for 6 pairs, in stock on 30 November 2026. Cover the ear. Do not push it in.',
    longDescription: "Mack's Pillow Soft (model 7, ASIN B003LZQGN6) is a mouldable silicone putty. On 30 November 2026 the buy box was £7.95 and the page said in stock. Ana Wiz Ltd sells it and Amazon dispatches it. The title says 6 pairs, 12 count. The package size field says 6 pairs. The net content field on the same page says 12 pair, and the number-of-items field says 12. Those counts do not agree. Confirm the pack before you pay. The bullets are short, and one of them is the German sentence “Ungiftiger, hypoallergener Schutz.” The description says the putty moulds to the ear and reduces noise by 22 decibels, and that the plugs are for sleeping and snoring among other uses. The product information table lists the single number rating and the noise reduction rating as 22. Amazon showed 4.3 out of 5 from 42,466 ratings, and the page said it was number 26 in Ear Plugs. Those ratings are Amazon’s. The safety text says: use the whole earplug, cover only, do not force it into the ear canal, and do not cut or stretch it. It says a misused plug may lodge and should be removed by an ear, nose and throat doctor only. It also says adult supervision is required for children under 15, and to keep the plugs away from infants. We have not worn them.",
    safetyNotes: [
      "Mack's says cover only, and do not force the plug into the ear canal. Do not cut it up.",
      'The same warning says a lodged plug should be removed by an ENT doctor only. In the UK, that is NHS 111 or a GP, not a cotton bud.',
      'Adult supervision under 15, on the listing. Keep it away from infants. The warning says a swallowed plug can block the airway.',
    ],
    howToUse: [
      'Soften a whole piece and cover the ear opening. The listing says not to push it into the canal.',
      'Lie on your side. Putty sits over the opening, so there is less of a stem for the pillow to press in. That is how the product is described, not a test we ran.',
      'The title and the net content field disagree about how many pairs are in the box. Read both before you buy.',
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B003LZQGN6',
    amazonAsin: 'B003LZQGN6',
    linkNote: "Mack's Pillow Soft, 6-pair pack, ASIN B003LZQGN6. £7.95 and in stock on Amazon UK on 30 November 2026, with an RRP of £12.99 shown on the page. Sold by Ana Wiz Ltd. The title says 6 pairs and the net content field says 12 pair.",
    image: '/images/mattress.jpg',
    imageAlt: "A made bed. This is not a photograph of Mack's earplugs.",
    inStock: true,
  },
  // Supplements
  {
    id: 's1',
    slug: 'magnesium-glycinate-sleep',
    name: 'EVO Nutrition Magnesium Glycinate 1875mg',
    brand: 'EVO Nutrition',
    category: 'supplements',
    price: '£7.60 / 120 capsules (30 Nov 2026)',
    priceValue: 7.60,
    bestFor: ['375mg elemental magnesium (listing)', '120-capsule pot', 'Listed as UK made'],
    pros: [
      "Chelated magnesium glycinate form, commonly chosen over oxide by shoppers watching digestive comfort",
      "Low per-capsule UK Amazon price (£7.60 for 120 capsules on 30 Nov 2026 check)",
      "Clear two-capsule serving reference (375mg stated) to compare against NHS supplemental thresholds"
    ],
    cons: [
      "375mg per serving sits close to the NHS 400mg supplemental threshold — easy to overshoot if stacking multivitamins",
      "Not lab-tested by SleepBetterHub for purity or dissolution, and not a treatment for insomnia",
      "Must be cleared with a GP or pharmacist if you have kidney disease or take interacting medicines"
    ],
    description: "EVO Nutrition Magnesium Glycinate 120 capsules (£7.60 check). UK buyer note on chelated form, elemental mg labelling, and NHS 400mg supplemental limits.",
    longDescription: "EVO Nutrition Magnesium Glycinate (120 capsules, ASIN B0CJJS3Y85, £7.60 vs £8.95 list on Amazon UK checked 30 November 2026) is a mineral supplement using magnesium bound to the amino acid glycine — a chelated form many UK shoppers compare against cheaper magnesium oxide or citrate because glycinate is widely described as gentler on digestion. The most important label check on any UK magnesium bottle is distinguishing total compound weight from elemental magnesium: this listing states 375mg per two-capsule serving. Compare that directly against NHS guidance, which sets adult dietary needs at 300mg/day for men and 270mg/day for women (19–64) and cautions that taking more than 400mg/day from supplements can cause diarrhoea. Always total up any multivitamin or electrolyte powder you already take.",
    safetyNotes: [
      "NHS vitamins and minerals guidance states adults aged 19–64 need 300mg/day (men) or 270mg/day (women) from a balanced diet, and warns that over 400mg/day from supplements can trigger diarrhoea.",
      "Check kidney health and prescription interactions (such as certain antibiotics or bisphosphonates) with a GP or pharmacist first.",
      "Do not exceed the bottle’s stated serving; avoid unapproved use during pregnancy or breastfeeding."
    ],
    howToUse: [
      "Read the physical back-of-pack nutrition table on delivery to verify elemental magnesium per capsule.",
      "Follow the manufacturer’s stated direction (two capsules daily with food and water) only after checking total daily magnesium from other products.",
      "Stop and seek pharmacist advice if loose stools or stomach upset occur."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0CJJS3Y85',
    amazonAsin: 'B0CJJS3Y85',
    linkNote: 'Goes to the Amazon UK listing for EVO Nutrition Magnesium Glycinate, 120 capsules (ASIN B0CJJS3Y85). The price shown here is from 30 November 2026: £7.60, against a list price of £8.95, in stock. Read the elemental magnesium on the label. This site has not tested it.',
    image: '/images/magnesium-supplement.jpg',
    seoTitle: 'EVO Magnesium Glycinate UK 2027',
    seoDescription: 'EVO magnesium glycinate listing note. Check elemental magnesium on the label. Not a treatment for insomnia, and not a lab test.',
    inStock: true,
    faqs: [
      {
        "q": "Why do UK buyers check elemental magnesium on glycinate labels?",
        "a": "Some supplement labels headline the total weight of the magnesium glycinate compound (e.g. 1,500mg+) while the actual elemental magnesium is much smaller. Always read the back nutrition table against the NHS 400mg supplemental upper limit."
      },
      {
        "q": "How does magnesium glycinate differ from L-theanine or apigenin?",
        "a": "Magnesium is an essential dietary mineral with established NHS daily reference intakes, whereas L-theanine is a tea-derived amino acid and apigenin is a plant flavonoid with no NHS daily requirement. None of the three is a clinical treatment for insomnia."
      }
    ],
  },
  {
    id: 's2',
    slug: 'apigenin-50mg',
    name: 'Time Health Apigenin 50mg',
    brand: 'Time Health',
    category: 'supplements',
    price: '£18.26 / 120 capsules (was £21.49, 30 Nov 2026)',
    priceValue: 18.26,
    bestFor: ['50mg capsules', '120-capsule pot', 'UK made (listing)'],
    pros: [
      "Clearly stated 50mg flavonoid strength per capsule in a 120-capsule UK Amazon pack",
      "Single-ingredient listing lets buyers avoid bundled herbal stacks"
    ],
    cons: [
      "Human clinical evidence for isolated apigenin capsules and sleep outcomes is very limited",
      "Priciest upfront bottle (£18.26 check) of the three supplement listings on this site",
      "Potential liver-enzyme/medication interactions warrant a pharmacist check before trying"
    ],
    description: "Time Health Apigenin 50mg, 120 capsules (£18.26 check). UK buyer note on chamomile-linked plant flavonoid, sparse human trial data, and pharmacist checks.",
    longDescription: "Time Health Apigenin 50mg (120 capsules, ASIN B0C3J54NZJ, £18.26 vs £21.49 list on Amazon UK checked 30 November 2026) is a concentrated plant flavonoid naturally present in small amounts in chamomile, parsley, and celery. Podcast interest has made 50mg apigenin capsules popular among UK supplement shoppers, yet buyers should know that dedicated human sleep trials on isolated apigenin capsules are far sparser than for standard behavioural sleep fixes. Compared with EVO Magnesium Glycinate (£7.60/120 caps) and Nature’s Best L-Theanine (£11.00/60 caps), apigenin sits at the pricier, more experimental end of the category. SleepBetterHub has not lab-tested Time Health’s capsules and does not treat apigenin as a proven sleep aid.",
    safetyNotes: [
      "Food supplement only — not a substitute for GP assessment or CBT-I for ongoing insomnia.",
      "Flavonoids can interact with how the body processes certain prescription drugs; ask a GP or pharmacist first.",
      "Avoid during pregnancy, trying to conceive, or breastfeeding unless explicitly cleared by a clinician."
    ],
    howToUse: [
      "Verify the 50mg per-capsule label and full excipients list on delivery.",
      "Stick strictly to the pack instructions and avoid stacking with multiple new supplements at the same time."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0C3J54NZJ',
    amazonAsin: 'B0C3J54NZJ',
    linkNote: 'Goes to the Amazon UK listing for Time Health Apigenin 50mg, 120 capsules (ASIN B0C3J54NZJ). The price shown here is from 30 November 2026: £18.26, against a list price of £21.49, in stock. Read the milligrams on the label. This site has not tested it.',
    image: '/images/apigenin-supplement.jpg',
    seoTitle: 'Apigenin 50mg UK 2027',
    seoDescription: 'Time Health apigenin 50mg listing note, Amazon UK price from 30 November 2026. Not a lab review, and not a treatment for insomnia.',
    inStock: true,
    directAnswers: [
      {
        "q": "How is apigenin different from chamomile tea?",
        "a": "Apigenin is one plant flavonoid found naturally in chamomile, parsley, and celery. A 50mg capsule delivers a concentrated isolated compound rather than a mild evening herbal drink, and human sleep-trial data on isolated capsules remains sparse."
      }
    ],
    faqs: [
      {
        "q": "Is apigenin proven to cure insomnia?",
        "a": "No. Apigenin is sold as a UK food supplement, not a licensed sleep medicine, and robust human insomnia trials are lacking. Speak to your GP if sleep trouble lasts for months."
      },
      {
        "q": "Should you check with a pharmacist before taking 50mg apigenin?",
        "a": "Yes — especially if you take prescription medicines, are pregnant or breastfeeding, or already use other herbal or sleep supplements."
      }
    ],
  },
  {
    id: 's3',
    slug: 'l-theanine-200mg',
    name: 'Nature’s Best L-Theanine 200mg',
    brand: 'Nature’s Best',
    category: 'supplements',
    price: '£11.00 / 60 capsules (was £13.75, 30 Nov 2026)',
    priceValue: 11.00,
    bestFor: ['200mg capsules', '60-capsule pot', 'Listed as L-theanine'],
    pros: [
      "Single-ingredient 200mg amino-acid format with no hidden herbal proprietary blend",
      "Established UK supplement brand (Nature’s Best), stocked on Amazon UK (£11.00 / 60 caps check)",
      "Caffeine-free way to inspect L-theanine separately from green tea"
    ],
    cons: [
      "Human clinical evidence for sleep improvement remains emerging rather than established NHS care",
      "Higher cost per capsule than basic mineral supplements like EVO Magnesium Glycinate",
      "Not independently lab-assayed by this site; check with a pharmacist if taking other medicines"
    ],
    description: "Nature’s Best L-Theanine 200mg, 60 capsules (£11.00 check). UK buyer note on green-tea amino acid format, standalone dosing, and emerging sleep evidence.",
    longDescription: "Nature’s Best L-Theanine 200mg (60 capsules, ASIN B0FVGC5GX4, £11.00 vs £13.75 list on Amazon UK checked 30 November 2026) supplies a standalone amino acid naturally found in green tea leaves, without bundled caffeine, melatonin, or herbal extracts. Unlike magnesium (an essential dietary mineral), L-theanine has no NHS daily requirement; buyers usually look at single-ingredient 200mg capsules to keep track of exact milligrams rather than using proprietary “sleep blends”. Sleep Foundation’s review (checked 30 November 2026) notes that human sleep research on L-theanine is still emerging and advises speaking to a healthcare professional before using it for sleep. SleepBetterHub has not lab-tested these capsules and does not recommend supplements for insomnia.",
    safetyNotes: [
      "L-theanine does not treat chronic insomnia — see your GP if poor sleep persists for months or disrupts daily life.",
      "Speak to a pharmacist or GP before use if you take blood-pressure medication, sedatives, or stimulants, or if pregnant or breastfeeding.",
      "Do not combine multiple calming supplements without professional review."
    ],
    howToUse: [
      "Check the bottle label on arrival to confirm 200mg L-theanine per capsule and any allergen notices.",
      "Follow only the manufacturer’s stated daily limit; SleepBetterHub does not prescribe supplement timing or doses."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B0FVGC5GX4',
    amazonAsin: 'B0FVGC5GX4',
    linkNote: 'Goes to the Amazon UK listing for Nature’s Best L-Theanine 200mg, 60 capsules (ASIN B0FVGC5GX4). The price shown here is from 30 November 2026: £11.00, against a list price of £13.75, in stock. Read the milligrams on the label. This site has not tested it.',
    image: '/images/magnesium-supplement.jpg',
    imageAlt: 'A supplement photo also used on the magnesium page. Not a confirmed photo of this L-theanine product.',
    seoTitle: 'L-Theanine 200mg UK 2027',
    seoDescription: 'Nature’s Best L-theanine 200mg listing note, Amazon UK price from 30 November 2026. Not a lab review, and not a treatment for insomnia.',
    inStock: true,
    directAnswers: [
      {
        "q": "What is L-theanine and why is it sold separately from magnesium?",
        "a": "L-theanine is a non-dietary amino acid naturally occurring in green tea, whereas magnesium is an essential mineral. Nature’s Best sells it as a standalone 200mg capsule so buyers can see the exact milligram amount rather than guessing inside a multi-ingredient blend."
      }
    ],
    faqs: [
      {
        "q": "Does L-theanine have strong clinical proof for insomnia?",
        "a": "No. As Sleep Foundation noted when we checked on 30 November 2026, research into L-theanine for sleep is still emerging and it is not a treatment for insomnia. NHS guidance points to sleep habits and GP-referred CBT-I for persistent sleep problems."
      },
      {
        "q": "Can you take L-theanine with prescription medicines?",
        "a": "Ask a UK pharmacist or GP before starting L-theanine, particularly if you take blood-pressure drugs, anxiety or sleep medicines, or are pregnant or breastfeeding."
      }
    ],
  },
  {
    id: 'm11',
    slug: 'silentnight-waterproof-protector',
    name: 'Silentnight Waterproof Mattress Protector (Double)',
    seoTitle: 'Silentnight Waterproof Protector UK 2027',
    seoDescription: '2027 UK guide: Silentnight waterproof double protector, £16.99 against £26.99 on 12 December 2026. The field says Waterproof. This site has not slept on it.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£16.99 (12 Dec 2026)',
    priceValue: 16.99,
    bestFor: ['Water-resistance field says Waterproof', '30cm fitted skirt', 'Double'],
    pros: [
      "Water-resistance spec explicitly confirms “Waterproof” (clearer than the Supersoft or Anti-Allergy siblings)",
      "Mid-range Amazon UK price (£16.99 vs £26.99 list on 12 Dec 2026 check)",
      "Protects mattress warranty conditions that void cover when liquid stains appear"
    ],
    cons: [
      "Waterproof membranes trap more heat and humidity than unbacked quilted or cotton protectors",
      "Some light sleepers notice faint crinkle noise when turning over (not lab-tested on this site)",
      "High-heat washing or tumble drying can peel or crack waterproof backings prematurely"
    ],
    description: "Dedicated liquid-barrier UK double protector (£16.99 check) explicitly listed as Waterproof. Covers membrane noise, heat trade-offs, and backing care.",
    longDescription: "The Silentnight Waterproof Double Mattress Protector (£16.99 against a £26.99 list price on Amazon UK, checked 12 December 2026) is the most explicit liquid-barrier option of Silentnight’s three UK double protectors on this site: Amazon’s water-resistance field clearly states “Waterproof” rather than “Water-Resistant” or “Water Repellent”. That makes it the practical candidate when your main goal is defending an expensive mattress against spilled drinks, night sweats, or family accidents. The trade-off with any polyurethane-style waterproof membrane is airflow and sound: waterproof backings breathe less freely than unbacked cotton and can produce a subtle rustle if the top fabric is thin. Protect the membrane by avoiding bleach, fabric softener, and high-heat tumble cycles.",
    safetyNotes: [
      "Designed for adult UK double mattresses; never use adult waterproof sheets in an infant cot.",
      "Check skirt elasticity against deep pillow-top mattresses (over 30cm) so corners do not ping off."
    ],
    howToUse: [
      "Verify the live Amazon UK listing still shows UK Double (135×190cm) and 1 Pack before ordering.",
      "Wash cool-to-warm per the care tag without fabric conditioner, which can coat breathable membranes.",
      "Line-dry away from direct radiator heat so the waterproof backing stays intact."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B08FRKXJ9R',
    amazonAsin: 'B08FRKXJ9R',
    linkNote: 'Silentnight waterproof mattress protector, double, 1 pack (B08FRKXJ9R). On 12 December 2026 the buy box was £16.99, against a list price of £26.99, and the page said in stock. The water-resistance field says Waterproof. Confirm Double and 1 Pack.',
    shopButtonLabel: 'View Silentnight waterproof protector on Amazon',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress protector.',
    inStock: true,
    faqs: [
      {
        "q": "How is this different from the Silentnight Supersoft or Anti-Allergy protectors?",
        "a": "This model explicitly lists “Waterproof” in its water-resistance field, whereas Supersoft shows “Water-Resistant” in specs and Anti-Allergy is only “Water Repellent” with corner straps. Choose this one if blocking liquid spills is your top priority."
      },
      {
        "q": "Will a waterproof mattress protector make me sweat?",
        "a": "Any waterproof membrane reduces downward airflow compared with an unbacked cotton pad. Using a breathable 100% cotton fitted sheet on top and keeping bedroom temperatures near 16–18°C helps offset extra warmth."
      }
    ],
  },
  {
    id: 'm12',
    slug: 'silentnight-supersoft-protector',
    name: 'Silentnight Supersoft Mattress Protector (Double)',
    seoTitle: 'Silentnight Supersoft Protector UK 2027',
    seoDescription: '2027 UK guide: Silentnight Supersoft quilted double protector, £18.99 on 12 December 2026. The title says waterproof. The feature field says water-resistant.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£18.99 (12 Dec 2026)',
    priceValue: 18.99,
    bestFor: ['Quilted', 'Title says waterproof', 'Read the water-resistant field'],
    pros: [
      "Pitched for a softer, cushioned microfibre surface rather than a noisy plastic feel",
      "UK Double size stocked directly on Amazon UK (£18.99 checked 12 Dec 2026)",
      "Machine washable for routine bedroom hygiene (check exact care label on arrival)"
    ],
    cons: [
      "Title says “Waterproof” but the spec table says “Water-Resistant” — verify before buying for heavy spills",
      "Slightly pricier (£18.99) than both the standard Waterproof (£16.99) and Anti-Allergy (£14.99) Silentnight siblings",
      "Added surface padding can feel warmer for hot sleepers than a thin plain cotton protector"
    ],
    description: "Quilted-feel UK double protector (£18.99 check) with a listing mismatch between “waterproof” title and “Water-Resistant” spec. Comfort vs spill trade-off note.",
    longDescription: "The Silentnight Supersoft Waterproof Double Mattress Protector (£18.99 on Amazon UK, checked 12 December 2026) sits between a basic hollowfibre pad and a crisp waterproof sheet, aiming for a softer quilted microfibre surface you barely notice under a fitted sheet. However, buyers need to spot one important listing inconsistency before clicking buy: the product title calls it “Waterproof”, while Amazon’s own Special Feature specification field lists it as “Water-Resistant”. If you want padded everyday comfort against light perspiration and minor marks, this softer surface may appeal more than a bare membrane; if you need guaranteed protection against full liquid spills or children’s night-time accidents, compare the explicitly Waterproof Silentnight protector (£16.99 check) instead.",
    safetyNotes: [
      "Adult UK double bedding only; never layer loose or quilted adult protectors in a baby cot.",
      "Check the exact mattress skirt depth so the protector sits flat without bunching under fitted sheets.",
      "Follow the sewn-in drying icon — high-heat tumble drying can degrade water-resistant backings."
    ],
    howToUse: [
      "Confirm both “Double” size and whether the seller’s current listing clarifies waterproof vs water-resistant backing.",
      "Wash before first use at the temperature shown on the care tag and air-dry or low-tumble as permitted.",
      "Pair with a breathable cotton fitted sheet if you tend to sleep warm."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B076H4XGH9',
    amazonAsin: 'B076H4XGH9',
    linkNote: 'Silentnight Supersoft quilted protector, double (B076H4XGH9). On 12 December 2026 the buy box was £18.99 and the page said in stock. Sold by Branded_Bedding. The title says waterproof and the special-feature field says Water-Resistant.',
    shopButtonLabel: 'View Silentnight Supersoft protector on Amazon',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress protector.',
    inStock: true,
    faqs: [
      {
        "q": "Is the Silentnight Supersoft protector truly waterproof or just water-resistant?",
        "a": "On our 12 December 2026 check, the Amazon title said waterproof while the product specification table said Water-Resistant. If full liquid-spill protection is essential, confirm the backing material on the live listing or compare the dedicated Silentnight Waterproof Protector."
      },
      {
        "q": "Does a quilted microfibre protector make a bed hotter?",
        "a": "Adding a synthetic padded layer plus a moisture barrier generally traps more warmth than a single thin cotton sheet. Hot sleepers often pair any moisture-resistant protector with a lower-tog duvet (4.5 or 7.5 tog)."
      }
    ],
  },
  {
    id: 'm13',
    slug: 'silentnight-anti-allergy-protector',
    name: 'Silentnight Anti-Allergy Mattress Protector (Double)',
    seoTitle: 'Silentnight Anti-Allergy Protector UK 2027',
    seoDescription: '2027 UK guide: Silentnight anti-allergy double protector, £14.99 on 12 December 2026. The field says water-repellent. The wash line says 40°C.',
    brand: 'Silentnight',
    category: 'mattresses',
    price: '£14.99 (12 Dec 2026)',
    priceValue: 14.99,
    bestFor: ['Straps, on this title', 'Wash line says 40°C', 'Double 135×190cm'],
    pros: [
      "Lowest price of the three Silentnight double protectors (£14.99 checked 12 Dec 2026)",
      "Elasticated corner straps make fitting and stripping far quicker on heavy mattresses than a full skirt",
      "Hollowfibre top adds light cushioning without a plasticky waterproof membrane underneath"
    ],
    cons: [
      "Water Repellent only — will not stop soaked-through drinks or major liquid spills",
      "Wash label says 40°C, below the 60°C temperature usually cited for dust-mite removal",
      "Open sides with corner straps do not enclose the mattress like a medical-grade zipped encasement"
    ],
    description: "Budget UK double corner-strap hollowfibre protector (£14.99 check, 40°C wash, Water Repellent only). Honest note on dust-mite allergy limits.",
    longDescription: "At £14.99 on Amazon UK (checked 12 December 2026), the Silentnight Anti-Allergy Double Mattress Protector (ASIN B076HGVP88) is the lowest-priced and simplest to fit of Silentnight’s three double protectors here, using four elastic corner straps rather than a full fitted skirt. Its hollowfibre filling is marketed with anti-allergy fibres and a British Allergy Foundation mention on the brand’s copy, but buyers with genuine dust-mite allergies should note two practical caveats: first, the care line specifies a 40°C wash rather than the 60°C wash typically recommended to kill house dust mites; second, corner straps cover only the top sleeping surface, unlike a fully zipped, breathable allergen encasement. Also note the spec field says “Water Repellent”, meaning it sheds light splashes but is not waterproof against full spills.",
    safetyNotes: [
      "Do not treat a 40°C strap protector as a medical dust-mite encasement if you have severe allergic rhinitis or asthma.",
      "Adult UK double bedding only; keep away from cots and infant sleep spaces."
    ],
    howToUse: [
      "Confirm the title specifies corner straps (a fitted-skirt variant is also mentioned in bullets) and UK Double.",
      "Hook all four elastic straps securely under mattress corners so the quilted pad stays taut.",
      "Launder at 40°C per the pack instructions; do not assume 60°C hot washes are safe for the fibres."
    ],
    affiliateLink: 'https://www.amazon.co.uk/dp/B076HGVP88',
    amazonAsin: 'B076HGVP88',
    linkNote: 'Silentnight anti-allergy mattress protector, double, straps (B076HGVP88). On 12 December 2026 the buy box was £14.99 and the page said in stock. Sold by Amazon. The water-resistance field says Water Repellent. The wash line says 40°C.',
    shopButtonLabel: 'View Silentnight anti-allergy protector on Amazon',
    image: '/images/mattress.jpg',
    imageAlt: 'A made bed. This is not a photograph of the Silentnight mattress protector.',
    inStock: true,
    faqs: [
      {
        "q": "Does the Silentnight Anti-Allergy protector replace a zipped dust-mite mattress encasement?",
        "a": "No. While Silentnight’s listing highlights anti-allergy fibres and references the British Allergy Foundation, NHS allergy leaflets describe full breathable zipped encasements for diagnosed dust-mite allergy. A 40°C top-only strap pad is an everyday comfort layer, not a sealed barrier."
      },
      {
        "q": "Is the Silentnight Anti-Allergy protector waterproof?",
        "a": "No — Amazon’s water-resistance specification states “Water Repellent”. If you need spill or accident defence, look at the dedicated Silentnight Waterproof Protector instead."
      }
    ],
  },
];

// Helper functions
export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

/** Products whose own note page is still live (merged notes 301 to their buying guide). */
export function getLiveProducts(): Product[] {
  return allProducts.filter((p) => !isMergedProductSlug(p.slug));
}

export function getProductsByCategory(category: Product['category']): Product[] {
  return getLiveProducts().filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return getLiveProducts().filter((p) => p.featured);
}

export const bestForOptions = [
  'Side Sleepers',
  'Beards',
  'Sensitive Skin',
  'CPAP Users',
  'Value',
  'Heavy Mouth Breathers',
  'Beginners',
  'Congestion',
  'Sleep Tracking',
  'Temperature Regulation',
];

export const categoryLabels: Record<Product['category'], string> = {
  'mouth-tape': 'Mouth Tape & Sleep Strips',
  'nasal': 'Nasal Strips & Dilators',
  'gadgets': 'Sleep Trackers & Gadgets',
  'mattresses': 'Mattresses & Bedding',
  'supplements': 'Supplements & Routines',
  'bedding': 'Eight Sleep Accessories',
  'sleep-masks': 'Sleep Masks',
  'earplugs': 'Earplugs',
};
