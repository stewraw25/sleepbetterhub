import type { BlogPost } from './blog';
import { AUTHOR_NAME, AUTHOR_PATH, getSiteUrl, SITE_NAME } from './site';

export type BreadcrumbItem = { name: string; path: string };

export function jsonLdScript(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * BreadcrumbList for Google. `item` is the page URL, which is the form in
 * Google's breadcrumb documentation. A nested WebPage object had been showing
 * as "Unnamed item" in URL Inspection.
 */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  const site = getSiteUrl();
  const crumbs = items.filter((item) => item.name.trim().length > 0);
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((item, index) => {
      const url = `${site}${item.path === '/' ? '' : item.path}`;
      const name = item.name.trim();
      return {
        '@type': 'ListItem',
        position: index + 1,
        name,
        item: url,
      };
    }),
  };
}

// Listing pages are affiliate notes, not a checkout. Do not emit Product or
// Offer JSON-LD. This site does not sell or ship, and the notes do not show
// a first-party rating. Offers are read as merchant listings (return policy
// and shipping). A Product with no review, aggregateRating, or offer is an
// incomplete product snippet. PR #6 removed the old editorial star markup
// for the same reason: those numbers were not reviews collected here.

export function articleJsonLd(post: BlogPost) {
  const site = getSiteUrl();
  const authorName = post.author?.trim() || AUTHOR_NAME;
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: {
      '@type': 'Person',
      name: authorName,
      url: `${site}${AUTHOR_PATH}`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: site,
      logo: {
        '@type': 'ImageObject',
        url: `${site}/images/logo.jpg`,
      },
    },
    image: post.image ? [`${site}${post.image}`] : undefined,
    mainEntityOfPage: `${site}/blog/${post.slug}`,
  };
}

/** FAQ answers are stored as markdown-ish text; structured data should carry the plain wording only. */
function plainText(text: string) {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1');
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: plainText(faq.q),
      acceptedAnswer: { '@type': 'Answer', text: plainText(faq.a) },
    })),
  };
}
