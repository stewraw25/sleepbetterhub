import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, Users, Shield, CheckCircle, FileText, Search, HelpCircle } from 'lucide-react';
import { pageMeta } from '@/lib/seo';
import { SPONSORED_REL } from '@/lib/affiliates';

export const metadata: Metadata = pageMeta({
  title: 'SleepBetterHub | UK Sleep Mask and Mouth Tape Guides',
  description: 'Research-based UK guides on sleep masks, mouth tape, nasal strips, pillows, and earplugs for 2027. Prices from live listings. Not a wear test.',
  path: '/',
  absoluteTitle: true,
});
import { buttonVariants } from '@/components/ui/button-variants';
import { cn } from '@/lib/utils';
import { ProductCard } from '@/components/ProductCard';
import { QuickPicksTable, pickIcons } from '@/components/QuickPicksTable';
import { LazyNewsletter } from '@/components/LazyNewsletter';
import { allProducts, mouthTapeProducts } from '@/lib/products';
import { getPublishedPosts } from '@/lib/blog';
import { JsonLd } from '@/components/JsonLd';
import { HeroBackgroundVideo } from '@/components/HeroBackgroundVideo';
import { faqJsonLd } from '@/lib/schema';

const homepageFaqs = [
  {
    q: "What is the best sleep mask for side sleepers in 2027?",
    a: "Side sleepers need a contoured mask that doesn't press on the eyes when lying on a pillow. Look for masks with deep eye cups or a 3D moulded design. The UK sleep mask chooser compares listings by shape, material, and stated features. This site has not worn the masks."
  },
  {
    q: "Is mouth tape safe to use while sleeping?",
    a: "Mouth tape is not for everyone. Do not use it if you cannot breathe through your nose, have sleep apnoea without medical clearance, or are under the influence of alcohol or sedatives. Every mouth-tape page on this site includes safety notes and who should not use it."
  },
  {
    q: "How do I choose between nasal strips and mouth tape?",
    a: "Nasal strips widen the nostrils from outside; mouth tape keeps the lips closed. If your nose is blocked, strips may help. If you mouth-breathe despite clear nostrils, tape addresses that habit. Neither replaces medical advice for snoring with pauses or daytime sleepiness."
  },
  {
    q: "Does SleepBetterHub actually test the products?",
    a: "No. This site publishes research-based buying notes, not wear tests. Prices come from the live listing when checked, descriptions restate what the maker says, and safety notes sit on every mouth-tape page. No star ratings or invented test scores are published."
  },
  {
    q: "Are the reviews on this site paid or sponsored?",
    a: "Shop links may earn a commission, but no brand pays for placement or wording. The legacy Amazon UK Associates account was closed on 30 November 2026, so many Amazon clicks currently earn nothing. Each page discloses how the shop link works."
  }
];

export default function Home() {
  const trending = allProducts.filter((p) => p.featured).slice(0, 6);
  const latestPosts = getPublishedPosts().slice(0, 3);
  
  const topMouthTapePicks = mouthTapeProducts.slice(0, 3).map((p, i) => ({
    product: p,
    badge: i === 0 ? 'Top Pick' : i === 1 ? 'Best Value' : 'Popular',
    badgeIcon: i === 0 ? pickIcons.topPick : i === 1 ? pickIcons.bestValue : pickIcons.bestFor,
    highlight: p.bestFor.slice(0, 2).join(' • '),
  }));

  const sleepMaskPicks = allProducts.filter(p => p.category === 'sleep-masks').slice(0, 3).map((p, i) => ({
    product: p,
    badge: i === 0 ? 'Top Pick' : i === 1 ? 'Side Sleeper Design' : 'Best Value',
    badgeIcon: i === 0 ? pickIcons.topPick : i === 1 ? pickIcons.listedForComfort : pickIcons.bestValue,
    highlight: p.bestFor.slice(0, 2).join(' • '),
  }));

  return (
    <div className="overflow-hidden">
      {/* HERO — 2027 Redesign */}
      <section className="hero-video-section relative border-b bg-[#0b1622] overflow-hidden">
        <HeroBackgroundVideo />
        
        <div className="container pt-12 pb-16 md:pt-16 md:pb-20 relative">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-medium tracking-wide text-teal-100 mb-6 shadow-sm">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                UPDATED FOR 2027
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tighter leading-[1.08] mb-6 text-white">
                Sleep better tonight.<br />
                <span className="text-teal-200">Research-based UK guides</span> you can trust.
              </h1>
              
              <p className="max-w-xl text-lg md:text-xl text-slate-100 mb-8 leading-relaxed">
                Honest buying notes on sleep masks, mouth tape, nasal strips, pillows, and earplugs. 
                Prices from live listings. No invented tests or fake ratings.
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/blog/best-sleep-mask-uk" prefetch={false} className={cn(buttonVariants({ size: 'lg' }), 'group h-12 px-6 text-base')}>
                  Sleep Mask Buying Guide <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition" />
                </Link>
                <Link href="/mouth-tape" prefetch={false} className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'h-12 px-6 text-base border-white/60 bg-white/10 text-white hover:bg-white/20 hover:text-white dark:border-white/60 dark:bg-white/10 dark:hover:bg-white/20')}>
                  Mouth Tape Comparison
                </Link>
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-slate-100">
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-300" />
                  <span>Not a wear test</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-300" />
                  <span>No fake ratings</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle className="h-4 w-4 text-emerald-300" />
                  <span>Safety notes included</span>
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="lg:col-span-5 hidden lg:block">
              <div className="relative">
                <div className="relative aspect-[4/3] w-full rounded-3xl overflow-hidden shadow-2xl ring-1 ring-black/5">
                  <Image 
                    src="/images/hero-bedroom.jpg" 
                    alt="A calm, dark bedroom optimised for sleep" 
                    fill
                    className="object-cover" 
                    sizes="40vw"
                    quality={80}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                </div>
                
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-4 bg-card rounded-2xl border shadow-lg p-4 max-w-[200px]">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                    <FileText className="h-3.5 w-3.5" />
                    Research-based
                  </div>
                  <div className="font-semibold text-sm">Every product page shows how the notes were written</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-b bg-muted/30 py-4">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span>Safety notes on every mouth-tape page</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-4 w-4 text-primary" />
              <span>Prices checked against live listings</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span>Research-based, not wear tests</span>
            </div>
          </div>
        </div>
      </section>

      {/* AT-A-GLANCE QUICK PICKS — Mouth Tape */}
      <section className="section bg-background">
        <div className="container">
          <div className="max-w-3xl mb-8">
            <div className="uppercase tracking-[2px] text-xs font-medium text-primary mb-2">TOP PICKS 2027</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter">Mouth tape comparison</h2>
            <p className="text-muted-foreground mt-2">
              Quick comparison of UK mouth tape options. Full safety notes and who should not use them on each page.
            </p>
          </div>
          
          <QuickPicksTable 
            picks={topMouthTapePicks}
            title="Best Mouth Tapes for 2027"
            subtitle="Listing notes based on manufacturer descriptions and UK pricing. Not a wear test."
          />
          
          <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              <strong>Important:</strong> Mouth tape is not suitable for everyone. Read the{' '}
              <Link href="/blog/is-mouth-tape-safe" className="text-primary underline underline-offset-2">safety guide</Link>
              {' '}before buying.
            </p>
            <Link href="/mouth-tape" prefetch={false} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
              View all mouth tapes →
            </Link>
          </div>
        </div>
      </section>

      {/* SLEEP MASKS SECTION */}
      <section className="section bg-muted/20 border-y">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <div className="uppercase tracking-[2px] text-xs font-medium text-primary mb-2">SLEEP MASKS</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">
                Block light. Sleep deeper.
              </h2>
              <p className="text-muted-foreground mb-6">
                Contoured masks, silk masks, and weighted options compared. 
                Listings checked for UK availability and stated features—this is not a wear test.
              </p>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-primary/10 p-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Side sleeper masks</div>
                    <div className="text-sm text-muted-foreground">Contoured shapes that don&apos;t press when lying sideways</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-primary/10 p-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Silk and fabric options</div>
                    <div className="text-sm text-muted-foreground">Material notes from the listing, not our own tests</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-full bg-primary/10 p-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">Care and washing</div>
                    <div className="text-sm text-muted-foreground">What the labels say about washing each mask</div>
                  </div>
                </div>
              </div>
              
              <Link href="/blog/best-sleep-mask-uk" className={cn(buttonVariants({ size: 'lg' }))}>
                Sleep Mask Buying Guide →
              </Link>
            </div>
            
            <div>
              <QuickPicksTable 
                picks={sleepMaskPicks}
                title="Best Sleep Masks for 2027"
                subtitle="UK listings compared by shape, material, and care instructions."
              />
            </div>
          </div>
        </div>
      </section>

      {/* EIGHT SLEEP FEATURE */}
      <section className="section bg-gradient-to-b from-background to-muted/20">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-5 order-2 md:order-1">
              <div className="rounded-3xl bg-card border p-2 shadow-sm relative aspect-[4/3]">
                <Image 
                  src="/images/eight-sleep-pod.jpg" 
                  alt="Eight Sleep Pod temperature-controlled mattress cover" 
                  fill
                  className="rounded-2xl object-cover" 
                  sizes="(min-width: 768px) 40vw, 100vw"
                />
              </div>
            </div>

            <div className="md:col-span-7 order-1 md:order-2">
              <div className="uppercase tracking-[2px] text-xs text-primary mb-3 font-medium">FEATURED LISTING NOTE</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4 leading-tight">
                Eight Sleep Pod<br />UK listing note
              </h2>
              <p className="max-w-lg text-muted-foreground mb-4">
                Eight Sleep&apos;s temperature-controlled cover. The product note repeats a stated range of 12°C to 43°C and dual-zone control. 
                This site has not tested it, and it has not verified athlete or Formula 1 use.
              </p>
              <p className="text-muted-foreground mb-6">
                <span className="font-medium text-foreground">Listed from £2,099</span> • Confirm the current price on Eight Sleep&apos;s site
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/reviews/eight-sleep-pod-6" className={cn(buttonVariants({ size: 'lg' }))}>
                  Read the listing note
                </Link>
                <a href="/go/eight-sleep-pod-6" target="_blank" rel={SPONSORED_REL} className={cn(buttonVariants({ size: 'lg', variant: 'outline' }))}>
                  Shop Eight Sleep UK
                </a>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Link to Eight Sleep. No affiliate code is attached yet.{' '}
                <Link href="/reviews/eight-sleep-pod-6" className="underline hover:text-foreground">Eight Sleep and Formula 1 notes →</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS GRID */}
      <section className="section bg-background">
        <div className="container">
          <div className="flex items-end justify-between mb-8">
            <div>
              <div className="uppercase tracking-[2px] text-xs font-medium text-primary mb-1">TRENDING IN 2027</div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter">Featured products</h2>
            </div>
            <Link href="/categories" prefetch={false} className="hidden md:flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all categories <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {trending.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-6 text-center md:hidden">
            <Link href="/categories" prefetch={false} className={cn(buttonVariants({ variant: 'outline' }))}>
              Browse all categories →
            </Link>
          </div>
        </div>
      </section>

      {/* HOW WE RESEARCH / METHODOLOGY */}
      <section className="section border-y bg-muted/30">
        <div className="container">
          <div className="text-center mb-10">
            <div className="uppercase tracking-[2px] text-xs font-medium text-primary mb-2">OUR APPROACH</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">How these pages are written</h2>
            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
              We research product specs, manufacturer claims, and public owner feedback. 
              We do not test products, and we do not publish star ratings, review counts, or test scores.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { 
                icon: <FileText className="h-5 w-5" />,
                label: "Listing-based research", 
                desc: "Notes restate what the product page says, with the date it was checked" 
              },
              { 
                icon: <Shield className="h-5 w-5" />,
                label: "Safety notes", 
                desc: "Every mouth-tape page says who should not use it" 
              },
              { 
                icon: <Search className="h-5 w-5" />,
                label: "Price snapshots", 
                desc: "A dated reading from the shop page. Prices change after the check." 
              },
              { 
                icon: <Users className="h-5 w-5" />,
                label: "No fake experts", 
                desc: "No invented doctors, tester panels, or customer quotes" 
              },
            ].map((stat, i) => (
              <div key={i} className="rounded-2xl border bg-card p-6 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary mb-4">
                  {stat.icon}
                </div>
                <div className="font-semibold mb-1">{stat.label}</div>
                <div className="text-sm text-muted-foreground">{stat.desc}</div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Link href="/how-we-research" className="text-sm text-primary hover:underline inline-flex items-center gap-1">
              Read the full methodology <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* TAKE THE QUIZ CTA */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <div className="max-w-xl mx-auto">
            <div className="uppercase text-xs tracking-[3px] mb-3 text-primary-foreground">TWO-MINUTE QUIZ</div>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-4">Not sure where to start?</h2>
            <p className="text-primary-foreground/90 text-lg mb-8">
              Answer a few questions about your sleep, breathing, and lifestyle. 
              Get pointed to guides already on this site—no diagnosis or ranking.
            </p>
            <Link href="/quiz" prefetch={false} className={cn(buttonVariants({ size: 'lg', variant: 'secondary' }), 'px-10 h-12 text-base')}>
              Start the Free Sleep Quiz →
            </Link>
            <p className="text-xs mt-4 text-primary-foreground">Takes about two minutes. No email required.</p>
          </div>
        </div>
      </section>

      {/* START HERE: MAIN GUIDES */}
      <section className="section border-t">
        <div className="container">
          <div className="text-xs uppercase tracking-widest text-primary mb-1">START HERE</div>
          <h2 className="text-3xl font-semibold tracking-tight mb-2">Popular UK sleep guides</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">Research-based buying guides and explainers. This site has not tested the products, and none of these pages is medical advice.</p>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <li>
                <Link href="/blog/best-sleep-mask-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Best sleep masks UK</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Flat, contoured, silk and cooling masks, by shape and sleeper</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/sleep-headphones-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Sleep headphones and sleep buds</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Headband vs mask with speakers vs buds</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/sunrise-alarm-clocks-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Sunrise alarm clocks UK</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Sunrise length, sounds and alarms compared</span>
                </Link>
              </li>
              <li>
                <Link href="/mouth-tape" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Best mouth tape UK</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Strip types, beards, side sleepers, CPAP and safety</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/white-noise-machines-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">White noise machines</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Machine vs app vs fan, and how loud is too loud</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/best-earplugs-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Best earplugs for sleeping</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Foam, reusable and putty shapes</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/best-sleep-mask-for-side-sleepers" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Sleep mask for side sleepers</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Pillow pressure, straps and nose bridge</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/best-earplugs-for-side-sleepers" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Earplugs for side sleepers</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Low-profile fit and a side-sleeper checklist</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/how-much-sleep-do-i-need" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">How much sleep do I need?</span>
                  <span className="mt-1 block text-sm text-muted-foreground">NHS and Sleep Foundation figures by age</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/what-tog-duvet" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">What tog duvet do I need?</span>
                  <span className="mt-1 block text-sm text-muted-foreground">4.5, 10.5 and 13.5 tog compared</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/sleep-masks-and-migraines" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Sleep masks and migraines</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Light, a dark room, and mask fit</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/mouth-tape-with-cpap" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Mouth tape with CPAP</span>
                  <span className="mt-1 block text-sm text-muted-foreground">What to ask your sleep clinic first</span>
                </Link>
              </li>
              <li>
                <Link href="/reviews/eight-sleep-pod-6" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Eight Sleep Pod 6</span>
                  <span className="mt-1 block text-sm text-muted-foreground">UK prices, membership and accessories</span>
                </Link>
              </li>
              <li>
                <Link href="/blog/blackout-curtains-uk" className="block h-full rounded-xl border bg-card p-4 card-hover">
                  <span className="font-medium text-primary">Blackout curtains and blinds</span>
                  <span className="mt-1 block text-sm text-muted-foreground">Linings, made-to-measure vs ready-made</span>
                </Link>
              </li>
          </ul>
        </div>
      </section>

      {/* LATEST GUIDES */}
      <section className="section">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary mb-1">LEARN</div>
              <h3 className="text-3xl font-semibold tracking-tight">Latest guides</h3>
            </div>
            <Link href="/blog" className="text-sm hidden md:block text-primary hover:underline">All articles →</Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {latestPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group block rounded-2xl border bg-card overflow-hidden card-hover">
                {post.image && (
                  <div className="h-40 overflow-hidden bg-muted">
                    <Image src={post.image} alt={post.imageAlt || post.title} width={400} height={200} className="w-full h-full object-cover group-hover:scale-[1.03] transition" />
                  </div>
                )}
                <div className="p-5">
                  <div className="text-xs text-muted-foreground mb-2">{post.category} • {post.readTime}</div>
                  <h4 className="font-semibold leading-snug tracking-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h4>
                  <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-sm text-muted-foreground">
            Popular guides: <Link href="/blog/best-sleep-mask-uk" className="text-primary hover:underline">best sleep mask UK</Link> · <Link href="/blog/best-sleep-mask-for-side-sleepers" className="text-primary hover:underline">best sleep mask for side sleepers</Link> · <Link href="/blog/best-earplugs-for-side-sleepers" className="text-primary hover:underline">best earplugs for side sleepers</Link> · <Link href="/blog/what-tog-duvet" className="text-primary hover:underline">what tog duvet do I need</Link> · <Link href="/blog/best-pillow-for-side-sleepers" className="text-primary hover:underline">best pillow for side sleepers</Link> · <Link href="/mouth-tape" prefetch={false} className="text-primary hover:underline">best mouth tape UK</Link>
          </div>
        </div>
      </section>

      {/* FAQ SECTION — AI Search Optimised */}
      <section className="section border-t bg-muted/20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 text-primary mb-2">
                <HelpCircle className="h-5 w-5" />
                <span className="text-xs uppercase tracking-widest font-medium">FAQ</span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight">Questions people ask</h2>
              <p className="text-muted-foreground mt-2">Short answers to common questions about sleep products and this site.</p>
            </div>
            
            <div className="space-y-6">
              {homepageFaqs.map((faq, i) => (
                <div key={i} className="rounded-xl border bg-card p-5">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <JsonLd data={faqJsonLd(homepageFaqs)} />
      </section>

      {/* NEWSLETTER */}
      <section className="section border-t bg-background">
        <div className="container">
          <LazyNewsletter />
        </div>
      </section>
    </div>
  );
}
