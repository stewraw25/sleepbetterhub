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

type StartRow = {
  problem: string;
  start: { label: string; href: string };
  also?: { label: string; href: string };
  extra?: { label: string; href: string };
};

/** “Where to start” shortcuts. Links only; no new claims, prices or tests. */
const startRows: StartRow[] = [
  {
    problem: 'Light in the bedroom, or early summer mornings',
    start: { label: 'Sleep mask selector', href: '/sleep-mask-selector' },
    also: { label: 'Sleep mask vs blackout curtains', href: '/blog/sleep-mask-vs-blackout-curtains' },
  },
  {
    problem: 'Noise, or a partner who snores',
    start: { label: 'How to choose earplugs for sleep', href: '/blog/best-earplugs-uk' },
    also: { label: 'Sleeping next to someone who snores', href: '/blog/sleeping-with-a-partner-who-snores' },
  },
  {
    problem: 'Light and noise together',
    start: { label: 'Sleep mask with earplugs or headphones', href: '/blog/sleep-mask-with-earplugs-or-headphones' },
    also: { label: 'How to clean sleep earplugs', href: '/blog/how-to-clean-sleep-earplugs' },
  },
  {
    problem: 'A child’s bedroom is too bright',
    start: { label: 'Kids’ blackout and night lights', href: '/blog/kids-blackout-and-night-lights' },
    also: { label: 'Sleep masks and children', href: '/blog/sleep-masks-and-children' },
  },
  {
    problem: 'Contact lenses, hearing aids, or a sunrise alarm',
    start: { label: 'Sleep masks and contact lenses', href: '/blog/sleep-masks-and-contact-lenses' },
    also: { label: 'Sleep masks and hearing aids', href: '/blog/sleep-masks-and-hearing-aids' },
    extra: { label: 'Sleep mask and sunrise alarm', href: '/blog/sleep-mask-and-sunrise-alarm' },
  },
  {
    problem: 'A worn mask, a blocked nose, or a partner’s light',
    start: { label: 'When to replace a sleep mask', href: '/blog/when-to-replace-a-sleep-mask' },
    also: { label: 'Sleep masks and a blocked nose', href: '/blog/sleep-masks-and-a-blocked-nose' },
    extra: { label: 'Sleep mask and a partner’s light', href: '/blog/sleep-mask-and-a-partners-light' },
  },
  {
    problem: 'Red, sticky or gritty eyes',
    start: { label: 'Sleep masks and conjunctivitis', href: '/blog/sleep-masks-and-conjunctivitis' },
    also: { label: 'Sleep masks and dry eyes', href: '/blog/sleep-masks-and-dry-eyes' },
  },
  {
    problem: 'Cataract surgery, or a painful eyelid lump',
    start: { label: 'Sleep masks after cataract surgery', href: '/blog/sleep-masks-after-cataract-surgery' },
    also: { label: 'Sleep masks and a stye', href: '/blog/sleep-masks-and-a-stye' },
  },
  {
    problem: 'Halls, a dormitory, or a shared house',
    start: { label: 'Sleep masks for shared rooms and halls', href: '/blog/sleep-masks-for-shared-rooms-and-halls' },
    also: { label: 'Sleep mask with earplugs or headphones', href: '/blog/sleep-mask-with-earplugs-or-headphones' },
  },
  {
    problem: 'Waking with a dry mouth or breathing through your mouth',
    start: { label: 'Mouth breathing at night: what to check first', href: '/blog/how-to-stop-mouth-breathing-at-night' },
    also: { label: 'Is mouth tape safe?', href: '/blog/is-mouth-tape-safe' },
  },
  {
    problem: 'A stiff neck, depending on how you sleep',
    start: { label: 'Best pillow for side sleepers', href: '/blog/best-pillow-for-side-sleepers' },
    also: { label: 'Best pillow for back sleepers', href: '/blog/best-pillow-for-back-sleepers' },
  },
  {
    problem: 'A mattress that feels too firm or too soft',
    start: { label: 'Best mattress topper UK', href: '/blog/best-mattress-topper-uk' },
    also: { label: 'Mattresses category', href: '/categories/mattresses' },
  },
  {
    problem: 'Keeping spills, sweat and dust off the mattress',
    start: { label: 'Best mattress protector UK', href: '/blog/best-mattress-protector-uk' },
  },
  {
    problem: 'Waking up too hot',
    start: { label: 'Hot sleepers: what usually helps', href: '/blog/hot-sleepers-temperature-solutions' },
    also: { label: 'What tog duvet do I need?', href: '/blog/what-tog-duvet' },
  },
  {
    problem: 'Getting back into a routine after Christmas',
    start: { label: 'January sleep routine UK', href: '/blog/january-sleep-routine-uk' },
    also: { label: 'A simple UK bedtime routine', href: '/blog/bedtime-routine-uk' },
  },
  {
    problem: 'The spring clock change',
    start: { label: 'Clocks go forward 2027: sleep tips', href: '/blog/clocks-go-forward-sleep-2027' },
  },
  {
    problem: 'Lying awake and struggling to drop off',
    start: { label: 'How to fall asleep faster without pills', href: '/blog/how-to-fall-asleep-fast-naturally' },
    also: { label: 'Sleep anxiety routines', href: '/blog/sleep-anxiety-remedies' },
  },
];

function GuideLink({ link }: { link: { label: string; href: string } }) {
  return (
    <Link href={link.href} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-2">
      {link.label}
    </Link>
  );
}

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

      <section className="mt-10" aria-labelledby="where-to-start">
        <h2 id="where-to-start" className="text-2xl font-semibold tracking-tight">Where to start</h2>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Find the problem closest to yours and open the guide that covers it. The topic sections below list every guide.
          For how these guides are put together, see{' '}
          <GuideLink link={{ label: 'how we research', href: '/how-we-research' }} />.
        </p>
        <ul className="mt-6 space-y-3 md:hidden">
          {startRows.map((row) => (
            <li key={row.problem} className="rounded-xl border bg-card p-4">
              <p className="font-medium text-foreground">{row.problem}</p>
              <p className="mt-2 text-sm text-muted-foreground">
                Start with <GuideLink link={row.start} />
              </p>
              {row.also ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  Also useful: <GuideLink link={row.also} />
                </p>
              ) : null}
              {row.extra ? (
                <p className="mt-1 text-sm text-muted-foreground">
                  Also useful: <GuideLink link={row.extra} />
                </p>
              ) : null}
            </li>
          ))}
        </ul>
        <div className="mt-6 hidden overflow-x-auto rounded-xl border md:block">
          <table className="w-full border-collapse text-left text-sm leading-relaxed">
            <thead>
              <tr className="border-b bg-muted/40">
                <th scope="col" className="px-4 py-2.5 align-bottom font-semibold text-foreground">If your problem is…</th>
                <th scope="col" className="px-4 py-2.5 align-bottom font-semibold text-foreground">Start with</th>
                <th scope="col" className="px-4 py-2.5 align-bottom font-semibold text-foreground">Also useful</th>
              </tr>
            </thead>
            <tbody>
              {startRows.map((row) => (
                <tr key={row.problem} className="border-b last:border-b-0 align-top even:bg-muted/15">
                  <th scope="row" className="px-4 py-3 text-left align-top font-medium text-foreground">{row.problem}</th>
                  <td className="px-4 py-3 align-top text-muted-foreground"><GuideLink link={row.start} /></td>
                  <td className="px-4 py-3 align-top text-muted-foreground">
                    {row.also || row.extra ? (
                      <span className="flex flex-col gap-1">
                        {row.also ? <GuideLink link={row.also} /> : null}
                        {row.extra ? <GuideLink link={row.extra} /> : null}
                      </span>
                    ) : (
                      <span aria-hidden="true">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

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
