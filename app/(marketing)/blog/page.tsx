import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { getPublishedPosts } from '@/lib/blog';
import { pageMeta } from '@/lib/seo';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { listedHubs, hubForPost } from '@/lib/content-hubs';

export const metadata: Metadata = pageMeta({
  title: 'UK Sleep Guides',
  description: 'UK guides on earplugs, sleep masks, mouth tape, snoring, side-sleeper pillows, and duvet tog. Prices are from the listings. This site does not lab-test products.',
  path: '/blog',
});

export default function BlogIndex() {
  const publishedPosts = getPublishedPosts();
  const hubs = listedHubs()
    .map((hub) => ({
      hub,
      posts: publishedPosts.filter((post) => hubForPost(post.slug).id === hub.id),
    }))
    .filter((group) => group.posts.length > 0);

  return (
    <div className="container py-12">
      <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Guides', path: '/blog' }]} />
      <div className="max-w-2xl mt-6">
        <h1 className="text-4xl font-semibold tracking-tighter">UK sleep guides</h1>
        <p className="mt-2 text-muted-foreground">Guides on earplugs, sleep masks, mouth tape, snoring, side-sleeper pillows, and duvet tog, grouped by topic. Prices are from the listings. This site does not lab-test products.</p>
      </div>

      {hubs.map(({ hub, posts }) => (
        <section key={hub.id} className="mt-12">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight">
              <Link href={hub.path} className="hover:text-primary">
                {hub.name}
              </Link>
            </h2>
            <Link href={hub.path} className="text-sm text-primary underline underline-offset-2">
              Open the hub
            </Link>
          </div>
          <div className="mt-6 grid md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block rounded-2xl border overflow-hidden bg-card hover:border-primary/40 transition">
                {post.image && (
                  <div className="h-48 bg-muted overflow-hidden relative">
                    <Image src={post.image} alt={post.imageAlt || post.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition" />
                  </div>
                )}
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{post.category}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                    <span>•</span>
                    <span>{new Date(post.date).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })}</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-primary transition line-clamp-2">{post.title}</h3>
                  <p className="mt-3 text-muted-foreground line-clamp-3">{post.excerpt}</p>
                  <div className="mt-4 text-sm text-primary font-medium">Read full article →</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
