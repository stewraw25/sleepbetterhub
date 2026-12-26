export type ListingTableRow = {
  name: string;
  href: string;
  price: string;
  was?: string;
  note: string;
};

export type ListingTable = {
  caption: string;
  checkedOn: string;
  rows: ListingTableRow[];
};

export const listingTables: Record<string, ListingTable> & Record<'sleep-masks' | 'silk-masks' | 'earplugs' | 'white-noise' | 'blackout' | 'sunrise', ListingTable> = {
  'sleep-masks': {
    caption: 'Sleep mask listings already on this site',
    checkedOn: '26 December 2026',
    rows: [
      {
        name: 'Manta Pro Sleep Mask',
        href: '/reviews/manta-pro-sleep-mask',
        price: '£69.00',
        note: 'In stock. The listing’s point is cups that sit flat against the temple. Care field says machine wash. Confirm the seller on the listing.',
      },
      {
        name: 'MyHalos 3D Sleep Mask',
        href: '/reviews/myhalos-3d-sleep-mask',
        price: '£13.99',
        was: '£17.49',
        note: 'In stock. A short title says cotton 3D; the material field says memory foam. Care is hand wash only. Confirm the seller on the listing.',
      },
      {
        name: 'Umisleep Side Sleeper Mask',
        href: '/reviews/umisleep-side-sleeper-mask',
        price: '£5.39',
        was: '£7.99',
        note: 'In stock. The title is written for side sleepers. The materials line lists two different fabrics. Confirm the seller on the listing.',
      },
    ],
  },
  'silk-masks': {
    caption: 'Silk sleep mask listings checked for the silk guide',
    checkedOn: '30 November 2026',
    rows: [
      {
        name: 'Aosun silk sleep mask, black',
        href: 'https://www.amazon.co.uk/dp/B0C7GPGR19?tag=stewraw25-21',
        price: '£9.02',
        was: '£12.99',
        note: 'In stock. Title says 22-momme 100% pure mulberry silk; the material field lists cotton and silk. Care: hand wash only. Sold by CAITLIN LOUISE LIMITED.',
      },
      {
        name: 'OLESILK sleep mask, navy',
        href: 'https://www.amazon.co.uk/dp/B07QKSCMGS?tag=stewraw25-21',
        price: '£12.74',
        was: '£14.99',
        note: 'In stock. Material field says silk. A bullet says “19mm premium silk”; that is the listing’s wording. Care: hand wash only. Sold by MZT EU.',
      },
      {
        name: 'Slip silk contour, Lovely Lashes',
        href: 'https://www.amazon.co.uk/dp/B09CLHKX26?tag=stewraw25-21',
        price: '£51.00',
        was: '£62.05',
        note: 'In stock. “Lovely Lashes” is the product name, not a test. Material field lists cotton, polyurethane, and silk. Care: machine wash. Sold by Discovered Brands.',
      },
    ],
  },
  earplugs: {
    caption: 'Earplug listings already on this site',
    checkedOn: '30 November 2026',
    rows: [
      {
        name: 'Loop Quiet 2',
        href: '/reviews/loop-quiet-2',
        price: '£15.95',
        note: 'In stock, white. The listing says they should not stick out. Reusable.',
      },
      {
        name: 'Alpine SleepDeep',
        href: '/reviews/alpine-sleepdeep',
        price: '£12.99',
        note: 'In stock. Three sizes. The title says side sleeping.',
      },
      {
        name: "Mack's Pillow Soft",
        href: '/reviews/macks-pillow-soft',
        price: '£7.95 / 6 pairs',
        note: 'In stock. Silicone putty; the safety text says cover the ear, do not push it in. The title says 6 pairs; the net content field says 12 pair. Confirm the pack. Sold by Ana Wiz Ltd.',
      },
    ],
  },
  'white-noise': {
    caption: 'White noise machine listings checked for the UK guide',
    checkedOn: '26 December 2026',
    rows: [
      {
        name: 'Hotmoon Cocoon 2',
        href: 'https://www.amazon.co.uk/dp/B0G2XBCTQT?tag=stewraw25-21',
        price: '£29.99',
        note: 'In stock. Replacement listing for the Cocoon 2 after ASIN B0CJCBHNCJ was unavailable. Title says 40 sounds, dual-speaker, plug in.',
      },
      {
        name: 'Color Noise machine',
        href: 'https://www.amazon.co.uk/dp/B093P2D8SS?tag=stewraw25-21',
        price: '£19.53',
        was: '£26.99',
        note: 'In stock. Title says 25 soothing sounds and a 10-colour night light. Lowest of the three buy boxes that day. This is not a Dreamegg listing.',
      },
      {
        name: 'Zello white noise machine',
        href: 'https://www.amazon.co.uk/dp/B098XX32MB?tag=stewraw25-21',
        price: '£29.98',
        note: 'In stock. The listing describes 30 sounds, a 7-colour night light, and a rechargeable unit. “Award Winning” in the Amazon title is the seller’s wording, not a prize this site has checked.',
      },
    ],
  },
  sunrise: {
    caption: 'Sunrise alarm clock listings checked for the UK guide',
    checkedOn: '26 December 2026',
    rows: [
      {
        name: 'Lumie Sunrise Alarm',
        href: 'https://www.amazon.co.uk/dp/B07GB2MMK5?tag=stewraw25-21',
        price: '£35.99',
        was: '£49.99',
        note: 'In stock, only 2 left. Sold by Amazon. Bullets say a 30-minute sunrise, a 30-minute sunset, 5 natural sounds, and a display that can be high, low or off at night.',
      },
      {
        name: 'Famgoods sunrise alarm clock',
        href: 'https://www.amazon.co.uk/dp/B0HDS2QFQX?tag=stewraw25-21',
        price: '£34.99',
        note: 'In stock, only 1 left. Title names weekday/weekend dual alarms, 30 nature sounds, a sleep timer and Bluetooth. Sold by BLR GROUP LTD. Needs a power outlet. Lowest of the three buy boxes that day.',
      },
      {
        name: 'Lumie Bodyclock Glow 150',
        href: 'https://www.amazon.co.uk/dp/B07HWGS78Y?tag=stewraw25-21',
        price: '£118.96',
        note: 'In stock, only 13 left. Bullets say a 20, 30 or 45-minute sunrise and sunset, 10 sounds including white noise, and an auto-dimming display. SAD wording on the listing is Lumie’s claim.',
      },
    ],
  },
  blackout: {
    caption: 'Blackout curtain listings checked for the UK guide',
    checkedOn: '30 November 2026',
    rows: [
      {
        name: 'PONY DANCE grey blackout curtains',
        href: 'https://www.amazon.co.uk/dp/B01CNV25VU?tag=stewraw25-21',
        price: '£9.23',
        was: '£12.98',
        note: 'In stock. Two eyelet panels, each 117 × 137 cm (46 × 54 inch). Sold by RYB HOME EU.',
      },
      {
        name: 'Deconovo black thermal blackout curtains',
        href: 'https://www.amazon.co.uk/dp/B00VWMGLVM?tag=stewraw25-21',
        price: '£9.24',
        was: '£12.97',
        note: 'In stock. Two panels, each 117 × 138 cm (46 × 54 inch). The page describes the opacity as blackout. Sold by Deconovo-Home.',
      },
      {
        name: 'PONY DANCE white double-layer curtains',
        href: 'https://www.amazon.co.uk/dp/B07QGF8P8Q?tag=stewraw25-21',
        price: '£23.52',
        was: '£30.95',
        note: 'In stock. Two panels, each 52 × 54 inch. The listing describes a full blackout lining; that is the maker’s claim, not a light test. Sold by RYB HOME EU.',
      },
    ],
  },
};

export type ListingTableId = keyof typeof listingTables;
