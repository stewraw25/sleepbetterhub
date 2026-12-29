import Link from 'next/link';
import Image from 'next/image';
import { ContactEmail } from '@/components/ContactEmail';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-muted/30">
      <div className="container py-12 grid grid-cols-2 md:grid-cols-4 gap-y-10 text-sm">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <Image 
              src="/images/logo.jpg" 
              alt="SleepBetterHub logo" 
              width={48} 
              height={48} 
              className="h-12 w-12 rounded-full object-cover ring-1 ring-border" 
            />
            <div className="font-semibold tracking-tight text-lg">SleepBetterHub</div>
          </div>
          <p className="text-muted-foreground leading-relaxed pr-4">
            Guides and product notes for readers in the UK.
          </p>
        </div>

        <div>
          <div className="font-medium mb-3">Explore</div>
          <ul className="space-y-1 text-muted-foreground break-words">
            <li><Link href="/mouth-tape" className="inline-flex min-h-11 items-center hover:text-foreground">Mouth Tape Hub</Link></li>
            <li><Link href="/find" prefetch={false} className="inline-flex min-h-11 items-center hover:text-foreground">Find a guide</Link></li>
            <li><Link href="/quiz" prefetch={false} className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Assessment Quiz</Link></li>
            <li><Link href="/blog" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Guides &amp; Research</Link></li>
            <li><Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="inline-flex min-h-11 items-center hover:text-foreground">Tape vs Nasal Strips</Link></li>
            <li><Link href="/blog/best-pillow-for-side-sleepers" className="inline-flex min-h-11 items-center hover:text-foreground">Pillow for Side Sleepers</Link></li>
            <li><Link href="/blog/best-mattress-protector-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Mattress Protector (UK)</Link></li>
            <li><Link href="/blog/best-mattress-topper-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Mattress Topper (UK)</Link></li>
            <li><Link href="/blog/what-tog-duvet" className="inline-flex min-h-11 items-center hover:text-foreground">What Tog Duvet</Link></li>
            <li><Link href="/blog/weighted-blankets-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Weighted Blankets (UK)</Link></li>
            <li><Link href="/blog/hot-water-bottle-vs-electric-blanket" className="inline-flex min-h-11 items-center hover:text-foreground">Hot Water Bottle vs Electric Blanket</Link></li>
            <li><Link href="/blog/best-sleep-mask-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask Guide (UK)</Link></li>
            <li><Link href="/sleep-mask-selector" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask Selector</Link></li>
            <li><Link href="/blog/best-sleep-mask-for-side-sleepers" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask for Side Sleepers</Link></li>
            <li><Link href="/blog/sleep-masks-for-back-sleepers" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks for Back Sleepers</Link></li>
            <li><Link href="/blog/sleep-mask-light-leaks-nose-bridge" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask Light Leaks</Link></li>
            <li><Link href="/blog/sleep-mask-strap-pressure" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask Strap Pressure</Link></li>
            <li><Link href="/blog/sleep-mask-vs-blackout-curtains" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask vs Blackout Curtains</Link></li>
            <li><Link href="/blog/sleep-masks-and-dry-eyes" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and Dry Eyes</Link></li>
            <li><Link href="/blog/sleep-masks-with-cpap" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and CPAP</Link></li>
            <li><Link href="/blog/sleep-masks-and-children" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and Children</Link></li>
            <li><Link href="/blog/sleep-mask-with-earplugs-or-headphones" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask with Earplugs</Link></li>
            <li><Link href="/blog/how-to-clean-sleep-earplugs" className="inline-flex min-h-11 items-center hover:text-foreground">How to Clean Sleep Earplugs</Link></li>
            <li><Link href="/blog/sleep-masks-and-contact-lenses" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and Contact Lenses</Link></li>
            <li><Link href="/blog/sleep-masks-and-hearing-aids" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and Hearing Aids</Link></li>
            <li><Link href="/blog/sleep-mask-and-sunrise-alarm" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask and Sunrise Alarm</Link></li>
            <li><Link href="/blog/when-to-replace-a-sleep-mask" className="inline-flex min-h-11 items-center hover:text-foreground">When to Replace a Sleep Mask</Link></li>
            <li><Link href="/blog/sleep-masks-and-a-blocked-nose" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and a Blocked Nose</Link></li>
            <li><Link href="/blog/sleep-mask-and-a-partners-light" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Mask and a Partner’s Light</Link></li>
            <li><Link href="/blog/sleep-masks-and-conjunctivitis" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and Conjunctivitis</Link></li>
            <li><Link href="/blog/sleep-masks-after-cataract-surgery" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks After Cataract Surgery</Link></li>
            <li><Link href="/blog/sleep-masks-and-a-stye" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks and a Stye</Link></li>
            <li><Link href="/blog/sleep-masks-for-shared-rooms-and-halls" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks for Shared Rooms</Link></li>
            <li><Link href="/blog/best-earplugs-for-side-sleepers" className="inline-flex min-h-11 items-center hover:text-foreground">Earplugs for Side Sleepers</Link></li>
            <li><Link href="/blog/blackout-curtains-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Blackout Curtains and Blinds</Link></li>
            <li><Link href="/blog/is-mouth-tape-safe" className="inline-flex min-h-11 items-center hover:text-foreground">Is Mouth Tape Safe?</Link></li>
            <li><Link href="/blog/mouth-tape-with-cpap" className="inline-flex min-h-11 items-center hover:text-foreground">Mouth Tape and CPAP</Link></li>
            <li><Link href="/blog/bedtime-routine-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Bedtime Routine</Link></li>
            <li><Link href="/blog/how-to-wash-a-sleep-mask" className="inline-flex min-h-11 items-center hover:text-foreground">How to Wash a Sleep Mask</Link></li>
            <li><Link href="/blog/sleep-headphones-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Headphones and Sleep Buds</Link></li>
            <li><Link href="/blog/sunrise-alarm-clocks-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Sunrise Alarm Clocks</Link></li>
            <li><Link href="/categories" className="inline-flex min-h-11 items-center hover:text-foreground">Bedroom Environment</Link></li>
            <li><Link href="/blog/best-bedroom-temperature-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Bedroom Temperature (UK)</Link></li>
            <li><Link href="/blog/shift-worker-daytime-sleep" className="inline-flex min-h-11 items-center hover:text-foreground">Daytime Sleep for Shift Workers</Link></li>
            <li><Link href="/blog/sleeping-with-a-partner-who-snores" className="inline-flex min-h-11 items-center hover:text-foreground">If Your Partner Snores</Link></li>
            <li><Link href="/about" className="inline-flex min-h-11 items-center hover:text-foreground">About Us</Link></li>
            <li><Link href="/how-we-research" className="inline-flex min-h-11 items-center hover:text-foreground">How we research</Link></li>
            <li><Link href="/contact" className="inline-flex min-h-11 items-center hover:text-foreground">Contact and corrections</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-medium mb-3">Categories</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="/mouth-tape" className="inline-flex min-h-11 items-center hover:text-foreground">Mouth Tape &amp; Strips</Link></li>
            <li><Link href="/reviews/eight-sleep-pod-6" className="inline-flex min-h-11 items-center hover:text-foreground">Eight Sleep Pod 6 Review</Link></li>
            <li><Link href="/blog/mouth-tape-vs-nasal-strips-for-snoring" className="inline-flex min-h-11 items-center hover:text-foreground">Nasal Strips &amp; Dilators</Link></li>
            <li><Link href="/blog/sleep-trackers-what-they-mean" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Trackers &amp; Tech</Link></li>
            <li><Link href="/blog/sleep-supplements-stack-2027" className="inline-flex min-h-11 items-center hover:text-foreground">Supplements</Link></li>
            <li><Link href="/categories/mattresses" className="inline-flex min-h-11 items-center hover:text-foreground">Mattresses &amp; Duvets</Link></li>
            <li><Link href="/reviews/eight-sleep-pod-6" className="inline-flex min-h-11 items-center hover:text-foreground">Eight Sleep Accessories</Link></li>
            <li><Link href="/blog/best-sleep-mask-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Sleep Masks</Link></li>
            <li><Link href="/blog/best-earplugs-uk" className="inline-flex min-h-11 items-center hover:text-foreground">Earplugs</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-medium mb-3">Trust &amp; Legal</div>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="/editorial-policy" className="inline-flex min-h-11 items-center hover:text-foreground">Editorial policy</Link></li>
            <li><Link href="/about#affiliate-disclosure" className="inline-flex min-h-11 items-center hover:text-foreground">Affiliate Disclosure</Link></li>
            <li><Link href="/about#medical-disclaimer" className="inline-flex min-h-11 items-center hover:text-foreground">Medical Disclaimer</Link></li>
            <li><Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-foreground">Privacy &amp; Data</Link></li>
            <li><Link href="/cookies" className="inline-flex min-h-11 items-center hover:text-foreground">Cookies</Link></li>
            <li><Link href="/terms" className="inline-flex min-h-11 items-center hover:text-foreground">Terms</Link></li>
            <li><Link href="/contact" className="inline-flex min-h-11 items-center hover:text-foreground">Jobber request form</Link></li>
            <li><ContactEmail className="inline-flex min-h-11 items-center hover:text-foreground" /></li>
          </ul>
          <div className="mt-6 text-[10px] text-muted-foreground leading-snug">
            © {year} SleepBetterHub. Not medical advice.<br />Always consult a healthcare professional.
          </div>
        </div>
      </div>

      <div className="border-t py-4">
        <div className="container text-[10px] text-muted-foreground flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <div className="flex items-start gap-2 text-xs leading-relaxed">
            <Image src="/images/logo.jpg" alt="SleepBetterHub logo" width={16} height={16} className="mt-0.5 h-4 w-4 rounded-full object-cover opacity-60" />
            <span>
              Some product links are labelled as affiliate links. Amazon links go straight to Amazon UK with no affiliate tag; the account used before was closed on 30 November 2026, so those clicks do not earn a commission. You should not pay more because you clicked. See the <Link href="/about#affiliate-disclosure" className="underline hover:text-foreground">affiliate disclosure</Link> and <Link href="/how-we-research" className="underline hover:text-foreground">how we research</Link>.
            </span>
          </div>
          <div className="hidden md:block">Made for better sleepers, everywhere.</div>
        </div>
      </div>
    </footer>
  );
}
