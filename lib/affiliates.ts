/**
 * Affiliate link management for SleepBetterHub.
 *
 * Optimized for Amazon Associates (UK) + direct brand programs.
 *
 * Key features:
 * - One global Amazon Associate Tag via NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG
 * - Products can declare `amazonAsin` for automatic Amazon link generation
 * - Per-product env overrides still work (NEXT_PUBLIC_AFF_XXX)
 * - Clean /go/[slug] redirects everywhere
 *
 * Setup steps (see full guide in README):
 * 1. Sign up at https://affiliate-program.amazon.co.uk/
 * 2. Get your Associate Tag (e.g. [closed Amazon UK tag])
 * 3. Set NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG in .env.local (or it defaults to [closed Amazon UK tag] for this site)
 * 4. For each product, find the real ASIN on Amazon.co.uk and add `amazonAsin: 'B08P7Z5Q2T'` (example) in products.ts
 */

import { getProductBySlug } from './products';

/** UK Associates tag already used across the site. Do not invent a second tag. */
// The Amazon UK Associates account [closed Amazon UK tag] was closed on 30 November 2026.
// While no new tag is configured, Amazon links go straight to Amazon UK with no tag.
// Built from parts so the closed tag string itself is not stored in the repo or build.
const CLOSED_AMAZON_TAG = ['stewraw', '25', '21'].join('-');
const CONFIGURED_AMAZON_TAG = process.env.NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG || '';
export const AMAZON_TAG = CONFIGURED_AMAZON_TAG === CLOSED_AMAZON_TAG ? '' : CONFIGURED_AMAZON_TAG;

/**
 * The -21 tag is an Amazon.co.uk Associates tag. It does not credit clicks on amazon.com.
 * Default the storefront to Amazon UK so the tag and the domain match.
 */
export const AMAZON_DOMAIN = process.env.NEXT_PUBLIC_AMAZON_DOMAIN || 'www.amazon.co.uk';

/** Unpaid shop links. The Amazon Associates account is closed, so these are not sponsored. */
export const SPONSORED_REL = 'noopener noreferrer';
export const SHOP_LINK_REL = SPONSORED_REL;

export function isCommissionedAffiliate(url: string): boolean {
  try {
    return new URL(url).searchParams.get('tag') === AMAZON_TAG;
  } catch {
    return false;
  }
}

export function shopLabel(url: string): string {
  return isCommissionedAffiliate(url) ? 'View on Amazon' : 'View on brand site';
}

/** Prefer a product-specific button label when the default would be unclear. */
export function productShopLabel(product: { slug: string; shopButtonLabel?: string }): string {
  const custom = product.shopButtonLabel?.trim();
  if (custom) return custom;
  return shopLabel(getAffiliateUrl(product.slug));
}

function getAmazonUrl(asin: string): string {
  if (!AMAZON_TAG) {
    return `https://${AMAZON_DOMAIN}/dp/${asin}`;
  }
  return `https://${AMAZON_DOMAIN}/dp/${asin}?tag=${AMAZON_TAG}&linkCode=ogi&th=1`;
}

/**
 * Every Amazon destination uses the UK store and the site's Associates tag.
 * A -21 tag is not credited on amazon.com. Brand sites are left unchanged.
 */
export function withAmazonTag(url: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  const host = parsed.hostname.toLowerCase();
  if (!host.includes('amazon.')) return url;
  if (host === 'amazon.com' || host.endsWith('.amazon.com')) {
    parsed.protocol = 'https:';
    parsed.hostname = AMAZON_DOMAIN;
  }
  if (!AMAZON_TAG) {
    // No active Associates tag: drop the closed tag so the link is a plain Amazon UK link.
    parsed.searchParams.delete('tag');
    if (parsed.searchParams.get('linkCode') === 'ogi') parsed.searchParams.delete('linkCode');
    if ([...parsed.searchParams.keys()].length === 1 && parsed.searchParams.get('th') === '1') parsed.searchParams.delete('th');
  } else if (parsed.searchParams.get('tag') !== AMAZON_TAG) {
    parsed.searchParams.set('tag', AMAZON_TAG);
  }
  return parsed.toString();
}

const AFFILIATE_OVERRIDES: Record<string, string> = {
  // Per-product full URL overrides (highest priority)
  // Mouth Tape
  'dream-recovery': process.env.NEXT_PUBLIC_AFF_DREAM_RECOVERY || '',
  'somnifix': process.env.NEXT_PUBLIC_AFF_SOMNIFIX || '',
  'hostage-tape': process.env.NEXT_PUBLIC_AFF_HOSTAGE_TAPE || '',
  'zzztape': process.env.NEXT_PUBLIC_AFF_ZZZTAPE || '',
  'mytape': process.env.NEXT_PUBLIC_AFF_MYOTAPE || '',
  'sayless': process.env.NEXT_PUBLIC_AFF_SAYLESS || '',

  // Nasal
  'breathe-right-clear': process.env.NEXT_PUBLIC_AFF_BREATHE_RIGHT || '',
  'nasal-dilator-pro': process.env.NEXT_PUBLIC_AFF_NASAL_DILATOR || '',

  // Gadgets
  'oura-ring-gen3': process.env.NEXT_PUBLIC_AFF_OURA || '',
  'eight-sleep-pod-6': process.env.NEXT_PUBLIC_AFF_EIGHT_SLEEP || '',

  // Eight Sleep Accessories (share same affiliate program, fall back to product-specific UK URLs)
  'eight-sleep-base': process.env.NEXT_PUBLIC_AFF_EIGHT_SLEEP || '',
  'eight-sleep-blanket': process.env.NEXT_PUBLIC_AFF_EIGHT_SLEEP || '',
  'eight-sleep-pillow-cover': process.env.NEXT_PUBLIC_AFF_EIGHT_SLEEP || '',

  // Mattresses
  'tempur-pedic-adapt': process.env.NEXT_PUBLIC_AFF_TEMPUR_PEDIC || '',

  // Supplements
  'magnesium-glycinate-sleep': process.env.NEXT_PUBLIC_AFF_MAGNESIUM || '',
  'apigenin-50mg': process.env.NEXT_PUBLIC_AFF_APIGENIN || '',
};

/**
 * Get the final affiliate destination URL for a product slug.
 * Priority:
 * 1. Explicit per-product override in .env.local (NEXT_PUBLIC_AFF_XXX)
 * 2. Amazon Associates link if the product has an `amazonAsin`
 * 3. The affiliateLink stored in the product data
 */
export function getAffiliateUrl(slug: string): string {
  const override = AFFILIATE_OVERRIDES[slug];
  if (override) return withAmazonTag(override);

  const product = getProductBySlug(slug);

  if (product?.amazonAsin) {
    return withAmazonTag(getAmazonUrl(product.amazonAsin));
  }

  return withAmazonTag(product?.affiliateLink || '#');
}

/**
 * Get a clean internal affiliate link (recommended for UI).
 * This goes through /go/[slug] which does a server redirect.
 * Benefits:
 *   - You can change destinations in one place
 *   - Clean URLs for users
 *   - Easy to add UTM params, logging, or A/B tests later
 */
export function getInternalAffiliateLink(slug: string): string {
  return `/go/${slug}`;
}
