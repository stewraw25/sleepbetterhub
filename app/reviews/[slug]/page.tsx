import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Check, X, ArrowLeft } from 'lucide-react';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { SafetyAlert } from '@/components/SafetyAlert';
import { SupplementCaution } from '@/components/SupplementCaution';
import { getProductBySlug, getLiveProducts, categoryLabels } from '@/lib/products';
import { reviewPriceNote, reviewAudience } from '@/lib/review-notes';
import { buyerNotes } from '@/lib/buyer-notes';
import { getInternalAffiliateLink, productShopLabel, SPONSORED_REL } from '@/lib/affiliates';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { UsReaderNote, US_READER_NOTE_SLUGS } from '@/components/UsReaderNote';
import { EvaluationNote } from '@/components/EvaluationNote';
import { JsonLd } from '@/components/JsonLd';
import { faqJsonLd } from '@/lib/schema';
import { isMergedProductSlug } from '@/lib/consolidation';

/** Renders [label](/path) links inside buyer-note paragraphs. */
function renderNoteInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={'bn-' + i++} href={m[2]} className="text-primary underline underline-offset-2">
        {m[1]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getLiveProducts().map((product) => ({
    slug: product.slug,
  }));
}

const categoryMeta: Record<string, { label: string; backLink: string; backText: string }> = {
  'mouth-tape': { label: 'Mouth Tape', backLink: '/mouth-tape', backText: 'Back to Mouth Tape Hub' },
  'nasal': { label: 'Nasal Product', backLink: '/blog/mouth-tape-vs-nasal-strips-for-snoring', backText: 'Back to Nasal Products' },
  'gadgets': { label: 'Sleep Tech', backLink: '/blog/sleep-trackers-what-they-mean', backText: 'Back to Sleep Tech' },
  'mattresses': { label: 'Mattress', backLink: '/categories/mattresses', backText: 'Back to Mattresses' },
  'supplements': { label: 'Supplement', backLink: '/blog/sleep-supplements-stack-2027', backText: 'Back to Supplements' },
  'bedding': { label: 'Eight Sleep accessory', backLink: '/reviews/eight-sleep-pod-6', backText: 'Back to Eight Sleep accessories' },
  'sleep-masks': { label: 'Sleep Mask', backLink: '/blog/best-sleep-mask-uk', backText: 'Back to Sleep Masks' },
  'earplugs': { label: 'Earplugs', backLink: '/blog/best-earplugs-uk', backText: 'Back to Earplugs' },
};

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || isMergedProductSlug(slug)) return { title: 'Listing note not found' };

  const mytape = product.slug === 'mytape';
  const description = mytape
    ? 'MyoTape listing note: the shop button opens the standard medium 30-night pack while the sensitive-skin medium pack is out of stock. Not a wear test.'
    : product.seoDescription || `${product.name}. ${product.description}`;

  return pageMeta({
    title: mytape ? 'MyoTape Medium 30 Nights' : product.seoTitle || product.name,
    description,
    path: `/reviews/${product.slug}`,
  });
}

export default async function ProductReviewPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  // Merged notes are 301-redirected in next.config.ts; never serve them as a page.
  if (!product || isMergedProductSlug(slug)) {
    notFound();
  }

  const displayName = product.slug === 'mytape' ? 'MyoTape Medium, 30 nights' : product.name;
  const displayDescription = product.slug === 'mytape'
    ? 'MyoTape is an elastic frame that sits around the lips rather than sealing them. On 2 January 2027 the sensitive-skin medium pack (B0G54CZM1F) said temporarily out of stock, so the shop button opens the standard medium 30-night pack (B0G548W3WP). That page showed £14.99 and only 5 left. It is a different listing from the sensitive-skin pack. A bullet on the standard pack mentions children. Do not buy mouth tape for a child. This site has not tested the hold.'
    : product.longDescription;
  const priceNote = product.slug === 'mytape'
    ? 'On 2 January 2027 the sensitive-skin medium pack (B0G54CZM1F) said temporarily out of stock. The shop button opens the standard medium 30-night pack (B0G548W3WP), which showed £14.99 and only 5 left that day. Confirm the current buy box, and that this is the pack you want, before you pay.'
    : reviewPriceNote(product);
  const audience = product.slug === 'mytape'
    ? {
        whoItsFor: [
          'Adults who dislike a full-seal strip across the lips and want an elastic frame that surrounds the mouth instead.',
          'UK Amazon shoppers who can use the standard medium 30-night pack while the sensitive-skin medium pack is out of stock.',
        ],
        whoShouldSkip: [
          'Anyone who specifically wants the sensitive-skin medium pack. That listing said temporarily out of stock on 2 January 2027, and the shop button does not open it.',
          'Sleepers with beards or coarse stubble. Check the separate beard pack (B0G54DFVX7) yourself.',
          'Anyone buying for a child. A bullet on the standard medium listing mentions children. Do not buy mouth tape for a child.',
          'Anyone who cannot nose-breathe comfortably while awake, or who uses CPAP without clinic advice.',
        ],
      }
    : reviewAudience(product);

  // Walk forward through the same category so every product note is linked
  // from its neighbours. Taking the first three of the category left the
  // later notes with no links in from related products.
  const peers = getLiveProducts().filter((p) => p.category === product.category);
  const peerIndex = peers.findIndex((p) => p.id === product.id);
  const related = Array.from({ length: Math.min(3, peers.length - 1) }, (_, i) =>
    peers[(peerIndex + i + 1) % peers.length],
  );

  const catInfo = categoryMeta[product.category] || { backLink: '/categories', backText: 'Back to Categories' };
  // Breadcrumb hub: merged or noindexed category hubs point at the kept page for that topic.
  const categoryHubPaths: Record<string, string> = {
    'mouth-tape': '/mouth-tape',
    nasal: '/blog/mouth-tape-vs-nasal-strips-for-snoring',
    gadgets: '/blog/sleep-trackers-what-they-mean',
    mattresses: '/categories/mattresses',
    supplements: '/blog/sleep-supplements-stack-2027',
    bedding: '/reviews/eight-sleep-pod-6',
    'sleep-masks': '/blog/best-sleep-mask-uk',
    earplugs: '/blog/best-earplugs-uk',
  };
  const categoryPath = categoryHubPaths[product.category] ?? '/categories';

  return (
    <div className="bg-background">
      <div className="container py-8">
        <Breadcrumbs
          items={[
            { name: 'Home', path: '/' },
            { name: categoryLabels[product.category], path: categoryPath },
            { name: displayName, path: `/reviews/${product.slug}` },
          ]}
        />
        <Link href={catInfo.backLink} className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mt-4 mb-6">
          <ArrowLeft className="h-4 w-4" /> {catInfo.backText}
        </Link>

        <div className="grid lg:grid-cols-12 gap-x-10 gap-y-8">
          {/* LEFT: MAIN CONTENT */}
          <div className="lg:col-span-7">
            <div className="flex items-start gap-4">
              <div>
                <Badge variant="secondary" className="mb-2">{product.brand}</Badge>
                <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter leading-none">{displayName}</h1>
                <div className="mt-3 flex items-center gap-3 text-muted-foreground">
                  <div>Listing notes, not a scored review (<Link href="/how-we-research" className="underline underline-offset-2 hover:text-foreground">how we research</Link>)</div>
                  <div>• {product.price}</div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {(product.slug === 'mytape' ? ['Standard medium pack', 'Around the lips'] : product.bestFor).map((tag) => (
                <Badge key={tag} variant="outline">{tag}</Badge>
              ))}
            </div>

            <EvaluationNote className="mt-3 max-w-prose" />

            <div className="mt-6 rounded-3xl overflow-hidden border bg-card aspect-[16/9] md:aspect-[16/8.5] relative">
              <Image src={product.image} alt={product.imageAlt || `${displayName} by ${product.brand}`} fill sizes="(max-width: 1024px) 100vw, 800px" className="object-cover" priority />
            </div>

            <div className="prose review-prose mt-8 max-w-none">
              <p className="text-lg text-foreground">{displayDescription}</p>
              <section className="not-prose my-8">
                <h2 className="text-2xl font-semibold tracking-tight">Who it&apos;s for / who should skip it</h2>
                <div className="grid sm:grid-cols-2 gap-4 mt-4">
                  <div className="rounded-xl border bg-muted/30 p-4">
                    <h3 className="font-semibold mb-2">Who it&apos;s for</h3>
                    <ul className="text-sm space-y-1.5 text-muted-foreground">
                      {audience.whoItsFor.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl border bg-muted/30 p-4">
                    <h3 className="font-semibold mb-2">Who should skip it</h3>
                    <ul className="text-sm space-y-1.5 text-muted-foreground">
                      {audience.whoShouldSkip.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
              <p className="mt-4 text-sm text-muted-foreground">
                This listing sits in the{' '}
                <Link href={categoryPath} className="text-primary underline underline-offset-2">{categoryLabels[product.category]}</Link>
                {' '}section.
                {product.category === 'mouth-tape' ? (
                  <> Also see <Link href="/blog/is-mouth-tape-safe" className="text-primary underline underline-offset-2">is mouth tape safe</Link> and <Link href="/blog/mouth-tape-with-cpap" className="text-primary underline underline-offset-2">mouth tape with CPAP</Link>.</>
                ) : null}
                {product.slug === 'l-theanine-200mg' ? (
                  <> A source for the buying note is the <a href="https://www.sleepfoundation.org/sleep-aids/l-theanine-for-sleep" className="text-primary underline underline-offset-2">Sleep Foundation L-theanine page</a>, opened on 30 November 2026.</>
                ) : null}
                {product.slug === 'tempur-pedic-adapt' ? (
                  <> For darkening a room, see <Link href="/blog/blackout-curtains-uk" className="text-primary underline underline-offset-2">blackout curtains and blinds</Link>.</>
                ) : null}
              </p>
              {US_READER_NOTE_SLUGS.has(product.slug) ? <UsReaderNote /> : null}
              {product.slug === 'tempur-pedic-adapt' && (
                <p>
                  This page is about the TEMPUR EASE mattress topper made from TEMPUR Adapt material. It is not the TEMPUR Adapt mattress.
                </p>
              )}
              {product.category === 'earplugs' && (
                <p>
                  Side sleeping changes which plug is comfortable. The buying guide is <Link href="/blog/best-earplugs-for-side-sleepers" className="text-primary underline underline-offset-2">best earplugs for side sleepers</Link>.
                  Light is a separate problem: <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary underline underline-offset-2">best sleep mask for side sleepers</Link>.
                </p>
              )}
              {product.category === 'sleep-masks' && (
                <p>
                  A general chooser is <Link href="/blog/best-sleep-mask-uk" className="text-primary underline underline-offset-2">how to choose a sleep mask in the UK</Link>. Side sleeping changes which mask is comfortable; that guide is <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary underline underline-offset-2">best sleep mask for side sleepers</Link>.
                </p>
              )}
              {product.slug.includes('tog-duvet') && (
                <p>
                  Which tog to buy depends on the room, not the brand. The buying guide is <Link href="/blog/what-tog-duvet" className="text-primary underline underline-offset-2">what tog duvet do I need</Link>.
                </p>
              )}
              {product.category === 'mattresses' && !product.slug.includes('tog-duvet') && (
                <p>
                  Pillow height and the mattress are separate choices. The buying guide is <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">best pillow for side sleepers</Link>.
                  The duvet is a third choice: <Link href="/blog/what-tog-duvet" className="text-primary underline underline-offset-2">what tog duvet do I need</Link>.
                  {(product.slug.includes('topper') || product.slug === 'tempur-pedic-adapt') && (
                    <> Depth and side sleeping are in <Link href="/blog/best-mattress-topper-uk" className="text-primary underline underline-offset-2">best mattress topper UK</Link>. A washable cover is a different product: <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">best mattress protector UK</Link>.</>
                  )}
                  {product.slug.includes('protector') && (
                    <> Which listing says waterproof, and which field says water-repellent, is in <Link href="/blog/best-mattress-protector-uk" className="text-primary underline underline-offset-2">best mattress protector UK</Link>. A layer that changes how the bed feels is <Link href="/blog/best-mattress-topper-uk" className="text-primary underline underline-offset-2">best mattress topper UK</Link>.</>
                  )}
                </p>
              )}
              {product.slug === 'eight-sleep-pillow-cover' && (
                <p>
                  This cover only works with an Eight Sleep Pod. For an ordinary pillow, read <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary underline underline-offset-2">best pillow for side sleepers</Link>.
                </p>
              )}

              {(product.slug === 'mytape' || buyerNotes[product.slug]) && (
                <section className="my-8">
                  <h2>{product.slug === 'mytape' ? 'MyoTape: which pack the shop button opens' : buyerNotes[product.slug].heading}</h2>
                  {(product.slug === 'mytape'
                    ? [
                        'On 2 January 2027 the sensitive-skin medium pack (B0G54CZM1F) said temporarily out of stock, and the sensitive-skin large pack (B0G54CPQXQ) said the same. The shop button on this page opens the standard medium 30-night pack (B0G548W3WP). That page showed £14.99, only 5 left, and £4.49 delivery. It is a different listing from the sensitive-skin pack: the manufacturer reference is MT-STD-M-001, and a bullet mentions children. Do not buy mouth tape for a child.',
                        'The beard pack (B0G54DFVX7) was £14.99 and in stock on 2 January 2027. The button does not switch to it. If you have facial hair, open that listing yourself and read the title before you pay. A bullet on the beard pack also mentions children. This site has not tested hold on skin or on a beard.',
                        'If you specifically want the sensitive-skin medium pack, wait until that listing is buyable again, or compare another shape on the [mouth tape hub](/mouth-tape). Do not assume a different size or version is the same product.',
                      ]
                    : buyerNotes[product.slug].paragraphs
                  ).map((para) => (
                    <p key={para}>{renderNoteInline(para)}</p>
                  ))}
                  {(product.slug === 'mytape' || buyerNotes[product.slug].checks) && (
                    <>
                      <h3>{product.slug === 'mytape' ? 'Before you order MyoTape' : (buyerNotes[product.slug].checksHeading ?? 'Before you buy')}</h3>
                      <ul>
                        {(product.slug === 'mytape'
                          ? [
                              'Confirm the shop button opens the standard medium pack (B0G548W3WP), and that it is still in stock.',
                              'If you want the sensitive-skin medium pack, check B0G54CZM1F yourself. The button does not open it while that pack is out of stock.',
                              'If you have a beard or stubble, open the beard pack (B0G54DFVX7) yourself.',
                              'Do not buy any of these packs for a child.',
                              'Patch-test on daytime skin, and do not use any mouth-closure product if your nose is blocked.',
                            ]
                          : buyerNotes[product.slug].checks!
                        ).map((c) => (
                          <li key={c}>{c}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <p className="text-sm text-muted-foreground">
                    These notes restate the listing details recorded on this page and general UK buying checks. They are research, not a wear test.
                  </p>
                </section>
              )}

              {product.directAnswers && product.directAnswers.length > 0 && product.directAnswers.map((item) => (
                <section key={item.q}>
                  <h2>{item.q}</h2>
                  <p>{item.a}</p>
                </section>
              ))}

              <h2>Pros</h2>
              <ul>
                {(product.slug === 'mytape' ? [
                  'The listing describes an open-centre frame that sits around the lips rather than sealing across them',
                  'On 2 January 2027 the standard medium 30-night pack was buyable on Amazon UK at £14.99',
                  'A separate beard pack (B0G54DFVX7) was £14.99 and in stock that day',
                ] : product.pros).map((pro, i) => (
                  <li key={i} className="flex gap-2"><Check className="mt-1 h-4 w-4 text-emerald-600 shrink-0" /> {pro}</li>
                ))}
              </ul>

              <h2>Cons</h2>
              <ul>
                {(product.slug === 'mytape' ? [
                  'The sensitive-skin medium pack said temporarily out of stock on 2 January 2027, so the shop button opens a different pack',
                  'The standard pack showed only 5 left that day, and a bullet on that listing mentions children',
                  'Not wear-tested by this site. Comfort and hold are listing descriptions only',
                ] : product.cons).map((con, i) => (
                  <li key={i} className="flex gap-2"><X className="mt-1 h-4 w-4 text-rose-600 shrink-0" /> {con}</li>
                ))}
              </ul>

              <h2>How to Use</h2>
              <ol className="list-decimal pl-5 space-y-1">
                {product.howToUse.map((step, i) => <li key={i}>{step}</li>)}
              </ol>

              {product.ingredients && (
                <>
                  <h2>Materials / Ingredients</h2>
                  <p>{product.ingredients}</p>
                </>
              )}
            </div>

            {/* SAFETY - only show mouth tape safety alert for mouth-tape products */}
            {product.category === 'mouth-tape' && (
              <div className="mt-10">
                <SafetyAlert />
              </div>
            )}

            {product.faqs && product.faqs.length > 0 && (
              <section className="mt-10">
                <h2 className="text-2xl font-semibold tracking-tight">Questions people ask</h2>
                <div className="mt-4 space-y-5">
                  {product.faqs.map((faq) => (
                    <div key={faq.q}>
                      <h3 className="font-semibold">{faq.q}</h3>
                      <p className="mt-1 text-muted-foreground">{faq.a}</p>
                    </div>
                  ))}
                </div>
                <JsonLd data={faqJsonLd(product.faqs)} />
              </section>
            )}
            {product.category === 'supplements' && <SupplementCaution className="mt-10 rounded-xl border bg-muted/30 p-5 text-sm text-muted-foreground" />}

            <div className="mt-6 rounded-xl border bg-muted/30 p-5">
              <div className="font-medium mb-2 text-sm tracking-tight">Full Safety Information &amp; Who Should NOT Use</div>
              <ul className="space-y-1.5 text-sm text-muted-foreground">
                {product.safetyNotes.map((note, i) => (
                  <li key={i}>• {note}</li>
                ))}
                <li className="pt-1.5 text-foreground">If you experience any discomfort, remove immediately. This is not medical advice.</li>
              </ul>
            </div>
          </div>

          {/* RIGHT: SIDEBAR - AFFILIATE + QUICK INFO + ADS */}
          <div className="lg:col-span-5">
            <div className="sticky top-20 space-y-6">
              <div className="rounded-2xl border bg-card p-6">
                <div className="text-sm uppercase tracking-widest text-muted-foreground">{product.priceValue > 0 ? 'Price when checked' : 'Price'}</div>
                <div className={`${product.price.length > 18 ? 'text-2xl' : 'text-4xl'} font-semibold tabular-nums mt-1 tracking-tighter`}>{product.price}</div>
                <p className="mt-2 text-xs text-muted-foreground">{priceNote}</p>

                <a
                  href={getInternalAffiliateLink(product.slug)}
                  target="_blank"
                  rel={SPONSORED_REL}
                  className={cn(buttonVariants({ size: 'lg' }), 'mt-5 w-full text-base h-12')}
                >
                  {productShopLabel(product)}
                </a>
                <div className="mt-3">
                  <AffiliateDisclosure />
                </div>
                {(product.slug === 'mytape' || product.linkNote) && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {product.slug === 'mytape'
                      ? 'The shop button opens MyoTape standard medium, 30 nights (B0G548W3WP), not the sensitive-skin medium pack. On 2 January 2027 the sensitive-skin medium pack said temporarily out of stock. The standard pack showed £14.99 and only 5 left. A bullet on that listing mentions children. Do not buy mouth tape for a child. The beard pack is a separate listing (B0G54DFVX7).'
                      : product.linkNote}
                  </p>
                )}

                <Separator className="my-5" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Best For</span> <span className="font-medium text-right">{(product.slug === 'mytape' ? ['Standard medium pack', 'Around the lips'] : product.bestFor).join(', ')}</span></div>
                </div>
              </div>

              {/* Trust note */}
              <div className="text-xs bg-muted/60 border rounded-xl p-4 text-muted-foreground">
                The dated price note above is a snapshot of a page that was opened, or a statement that no dated check is on file. Prices change. This page is a buying note, not a test and not a medical recommendation.
              </div>

              <div>
                {product.category === 'mouth-tape' ? (
                <Link href="/quiz" prefetch={false} className="text-sm underline text-primary">Not sure tape is appropriate? Take the 2-minute quiz →</Link>
              ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="mt-14">
            <h3 className="font-semibold text-xl mb-4 tracking-tight">You may also like</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {related.map((r) => (
                <Link key={r.id} href={`/reviews/${r.slug}`} className="block rounded-xl border p-4 hover:bg-muted/40 transition">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.price}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
