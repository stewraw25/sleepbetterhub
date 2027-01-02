import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getPublishedPosts, getPostBySlug } from '@/lib/blog';
import { Newsletter } from '@/components/Newsletter';
import { BlogBody, renderInline } from '@/components/BlogBody';
import { JsonLd } from '@/components/JsonLd';
import { pageMeta } from '@/lib/seo';
import { articleJsonLd, faqJsonLd } from '@/lib/schema';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { EvaluationNote } from '@/components/EvaluationNote';
import { AffiliateDisclosure } from '@/components/AffiliateDisclosure';
import { hubForPost } from '@/lib/content-hubs';
import { isMergedBlogSlug, isNoindexBlogSlug } from '@/lib/consolidation';
import { SleepMaskClusterNav } from '@/components/SleepMaskClusterNav';
import { relatedSleepMaskSlugs } from '@/lib/sleep-mask-hub';
import { articleHeadings, articleSources } from '@/lib/article-nav';
import { ArticleToc } from '@/components/ArticleToc';
import { ArticleSources } from '@/components/ArticleSources';
import { ShortAnswer } from '@/components/ShortAnswer';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || isMergedBlogSlug(slug)) return {};
  const description = post.seoDescription || post.excerpt;
  return pageMeta({
    title: post.seoTitle || post.title,
    description,
    path: `/blog/${post.slug}`,
    type: 'article',
    ...(isNoindexBlogSlug(slug) ? { robots: { index: false, follow: true } } : {}),
  });
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  // Merged guides are 301-redirected in next.config.ts; never serve them as a page.
  if (!post || isMergedBlogSlug(slug)) notFound();

  const publishDate = new Date(post.date);
  publishDate.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (publishDate > today) {
    notFound();
  }

  const hub = hubForPost(post.slug);
  const others = getPublishedPosts().filter((candidate) => candidate.slug !== post.slug);
  const preferred = relatedSleepMaskSlugs(post.slug)
    .map((relatedSlug) => others.find((candidate) => candidate.slug === relatedSlug))
    .filter((candidate): candidate is NonNullable<typeof candidate> => Boolean(candidate));
  const sameHub = others.filter((candidate) => hubForPost(candidate.slug).id === hub.id);
  const tagged = others.filter((candidate) =>
    !sameHub.includes(candidate) && (
      candidate.category === post.category || candidate.tags.some((tag) => post.tags.includes(tag))
    ),
  );
  const related = [...preferred, ...sameHub, ...tagged]
    .filter((candidate, index, list) => list.findIndex((item) => item.slug === candidate.slug) === index)
    .slice(0, 3);

  return (
    <article className="container max-w-3xl py-10">
      <JsonLd data={articleJsonLd(post)} />
      {post.faqs && post.faqs.length > 0 ? <JsonLd data={faqJsonLd(post.faqs)} /> : null}

      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: hub.name, path: hub.path },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <header className="mt-6 mb-8">
        <div className="text-xs uppercase tracking-widest text-primary">{post.category} • {post.readTime} read</div>
        <h1 className="mt-3 text-4xl md:text-5xl font-semibold tracking-tighter leading-none">{post.title}</h1>
        <div className="mt-4 text-muted-foreground">
          <Link href="/about" className="underline underline-offset-2 hover:text-foreground">{post.author}</Link>
          {' • Published '}
          {new Date(post.date).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' })}
          {' • Last reviewed '}
          {new Date(post.updated || post.date).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' })}
        </div>
      </header>

      <ShortAnswer text={post.excerpt} />

      {post.image && (
        <div className="mb-10 rounded-2xl overflow-hidden border relative aspect-[1200/630]">
          <Image src={post.image} alt={post.imageAlt || post.title} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
        </div>
      )}

      <div className="mb-6">
        <AffiliateDisclosure>
          {/no shop buttons/i.test(post.content) && !/amazon\./i.test(post.content) ? (
            <>This page has no shop buttons. Other guides on this site may link to Amazon UK with this site’s affiliate tag.</>
          ) : undefined}
        </AffiliateDisclosure>
      </div>
      <EvaluationNote className="mb-6" />
      {post.slug === 'best-sleep-mask-uk' ? <SleepMaskClusterNav currentPath={`/blog/${post.slug}`} /> : null}
      <ArticleToc headings={articleHeadings(post.content)} />
      <BlogBody content={post.content} />
      <ArticleSources sources={articleSources(post.content)} />

      <p className="mt-10 text-sm text-muted-foreground">
        This guide sits in the{' '}
        <Link href={hub.path} className="text-primary underline underline-offset-2">{hub.name}</Link>
        {' '}section.
        {hub.id === 'sleep-masks' ? (
          <>
            {' '}
            Use the{' '}
            <Link href="/sleep-mask-selector" className="text-primary underline underline-offset-2">
              sleep mask selector
            </Link>
            {' '}if you want a short path to the matching guide.
          </>
        ) : null}
      </p>

      {post.faqs && post.faqs.length > 0 && (
        <section className="mt-12 border-t pt-8">
          <h2 id="questions-people-ask" className="scroll-mt-24 text-2xl font-semibold tracking-tight">Questions people ask</h2>
          <div className="mt-4 space-y-5">
            {post.faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold">{faq.q}</h3>
                <p className="mt-1 text-muted-foreground">{renderInline(faq.a)}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {hub.id === 'sleep-masks' && post.slug !== 'best-sleep-mask-uk' ? (
        <SleepMaskClusterNav currentPath={`/blog/${post.slug}`} />
      ) : null}

      {related.length > 0 && (
        <section className="mt-12 border-t pt-8">
          <h2 className="text-2xl font-semibold tracking-tight">Keep reading</h2>
          <ul className="mt-4 space-y-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-2">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-12 border-t pt-10">
        <h2 className="font-medium mb-4">Get a short note when a new guide goes up</h2>
        <Newsletter />
      </div>

      <div className="mt-10 text-xs text-muted-foreground">
        This article is for information, not medical advice. Talk to a clinician about snoring with pauses, choking, or daytime sleepiness.
      </div>
    </article>
  );
}
