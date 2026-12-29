'use client';

import { useId, useState } from 'react';
import Link from 'next/link';

type Choice = {
  id: string;
  label: string;
  intro: string;
  links: { href: string; label: string; note: string }[];
  caution?: string;
};

const CHOICES: Choice[] = [
  {
    id: 'light',
    label: 'Light in the room',
    intro: 'Published UK advice is to darken the room first, then add a mask if light still gets in. These guides stay on that order and do not name a winning mask.',
    links: [
      { href: '/sleep-mask-selector', label: 'Sleep mask selector', note: 'Two questions, then the matching guides.' },
      { href: '/blog/best-sleep-mask-uk', label: 'How to choose a sleep mask in the UK', note: 'Room first, then shape.' },
      { href: '/blog/best-sleep-mask-for-side-sleepers', label: 'Sleep masks for side sleepers', note: 'If one eye is on the pillow.' },
      { href: '/blog/sleep-masks-for-back-sleepers', label: 'Sleep masks for back sleepers', note: 'Eyelid pressure and light on your back.' },
      { href: '/blog/sleep-mask-light-leaks-nose-bridge', label: 'Light leaks at the nose', note: 'A one-minute seal check.' },
      { href: '/blog/sleep-mask-vs-blackout-curtains', label: 'Sleep mask vs blackout curtains', note: 'Room first, then a mask.' },
      { href: '/blog/sleep-mask-strap-pressure', label: 'Sleep mask strap pressure', note: 'If the strap feels too tight.' },
      { href: '/blog/sleep-masks-and-dry-eyes', label: 'Sleep masks and dry eyes', note: 'A mask is not an eye treatment.' },
      { href: '/blog/sleep-masks-with-cpap', label: 'Sleep masks with CPAP', note: 'Ask the clinic first.' },
      { href: '/blog/sleep-masks-and-children', label: 'Sleep masks and children', note: 'Do not put a mask on a baby.' },
      { href: '/blog/sleep-mask-with-earplugs-or-headphones', label: 'Sleep mask with earplugs or headphones', note: 'Light and noise are different jobs.' },
      { href: '/blog/blackout-curtains-uk', label: 'Blackout curtains and blinds', note: 'The room comes before a mask.' },
      { href: '/blog/shift-worker-daytime-sleep', label: 'Daytime sleep for shift workers', note: 'When you need the room dark in daylight.' },
      { href: '/blog/sunrise-alarm-clocks-uk', label: 'Sunrise alarm clocks', note: 'A wake-up light, not a SAD treatment.' },
      { href: '/blog/sleep-mask-and-sunrise-alarm', label: 'Sleep mask and sunrise alarm', note: 'A mask blocks the wake-up light.' },
      { href: '/blog/sleep-masks-and-contact-lenses', label: 'Sleep masks and contact lenses', note: 'Take lenses out first, unless told otherwise.' },
      { href: '/blog/sleep-masks-and-hearing-aids', label: 'Sleep masks and hearing aids', note: 'Take aids out if your audiologist says so.' },
      { href: '/blog/when-to-replace-a-sleep-mask', label: 'When to replace a sleep mask', note: 'Replace it when the strap or seal has gone.' },
      { href: '/blog/sleep-masks-and-a-blocked-nose', label: 'Sleep masks and a blocked nose', note: 'A mask is not a hay-fever or cold treatment.' },
      { href: '/blog/sleep-mask-and-a-partners-light', label: 'Sleep mask and a partner’s light', note: 'Darken lamps and screens first.' },
      { href: '/blog/sleep-masks-and-conjunctivitis', label: 'Sleep masks and conjunctivitis', note: 'A mask is not a conjunctivitis treatment.' },
      { href: '/blog/sleep-masks-after-cataract-surgery', label: 'Sleep masks after cataract surgery', note: 'A sleep mask is not the plastic eye shield.' },
      { href: '/blog/sleep-masks-and-a-stye', label: 'Sleep masks and a stye', note: 'A mask is not a stye treatment or a warm compress.' },
      { href: '/blog/sleep-masks-for-shared-rooms-and-halls', label: 'Sleep masks for shared rooms and halls', note: 'Leftover light in halls or a shared house.' },
    ],
  },
  {
    id: 'noise',
    label: 'Noise',
    intro: 'NHS Every Mind Matters lists earplugs when noise is the problem. Steady sound is another option some people use. These pages are guides, not a hearing test.',
    links: [
      { href: '/blog/best-earplugs-for-side-sleepers', label: 'Earplugs for side sleepers', note: 'Including how a plug feels on your side.' },
      { href: '/blog/best-earplugs-uk', label: 'Earplugs in the UK', note: 'A wider chooser.' },
      { href: '/blog/white-noise-machines-uk', label: 'White noise machines', note: 'Steady sound, not a medical device claim.' },
      { href: '/blog/sleep-headphones-uk', label: 'Sleep headphones and sleep buds', note: 'Another way to play a sound, not a treatment.' },
      { href: '/blog/sleeping-with-a-partner-who-snores', label: 'Sleeping next to someone who snores', note: 'For the person listening, not a snoring cure.' },
      { href: '/blog/sleep-mask-with-earplugs-or-headphones', label: 'Sleep mask with earplugs or headphones', note: 'Light and noise are different jobs.' },
      { href: '/blog/how-to-clean-sleep-earplugs', label: 'How to clean sleep earplugs', note: 'Follow the pack. Not a lab test.' },
    ],
  },
  {
    id: 'mouth',
    label: 'Mouth open, mouth breathing, or your own snoring',
    intro: 'A strip is only worth considering if you can already breathe through your nose while you are awake. This is not a treatment for sleep apnoea, insomnia, or a blocked nose.',
    caution: 'Snoring with pauses in breathing, choking, or daytime sleepiness belongs with a GP, not a shop button. The NHS has advice on snoring and sleep apnoea.',
    links: [
      { href: '/mouth-tape', label: 'Mouth tape hub', note: 'Types, safety notes, and listings.' },
      { href: '/blog/is-mouth-tape-safe', label: 'Is mouth tape safe?', note: 'Who should not use it.' },
      { href: '/blog/mouth-tape-vs-nasal-strips-for-snoring', label: 'Mouth tape vs nasal strips', note: 'Start with the nose if it is blocked.' },
      { href: '/quiz', label: 'Mouth-tape quiz', note: 'A short path through those same cautions.' },
      { href: '/blog/mouth-tape-with-cpap', label: 'Mouth tape with CPAP', note: 'A caution note: ask your clinic first.' },
    ],
  },
  {
    id: 'room',
    label: 'The bedroom is too warm, cold, or hard to darken',
    intro: 'Temperature, light, and bedding sit together in the published UK bedroom advice. These guides cite those sources and dated shop listings. They are not a climate test.',
    links: [
      { href: '/categories', label: 'Bedroom environment', note: 'Darker, quieter, cooler, in one place.' },
      { href: '/blog/best-bedroom-temperature-uk', label: 'Bedroom temperature in the UK', note: 'The Sleep Charity’s 16–18°C guide.' },
      { href: '/blog/what-tog-duvet', label: 'What tog duvet do I need?', note: 'Match the tog to the room.' },
      { href: '/blog/weighted-blankets-uk', label: 'Weighted blankets', note: 'Safety notes first; not a treatment.' },
      { href: '/blog/hot-water-bottle-vs-electric-blanket', label: 'Hot water bottle vs electric blanket', note: 'Running costs from Ofgem and Energy Saving Trust figures.' },
      { href: '/blog/how-much-sleep-do-i-need', label: 'How much sleep do I need?', note: 'The NHS 7 to 9 hours figure, not a target this site sets.' },
      { href: '/blog/caffeine-and-sleep', label: 'Caffeine and sleep', note: 'What NHS pages actually say about cut-offs.' },
      { href: '/blog/blackout-curtains-uk', label: 'Blackout curtains and blinds', note: 'When the window is the light source.' },
    ],
  },
  {
    id: 'pillow',
    label: 'Pillow height or a stiff neck',
    intro: 'A pillow should keep your head level with your spine in the position you actually sleep in. The guide explains a simple photo check. This site has not slept on the listings.',
    links: [
      { href: '/blog/best-pillow-for-side-sleepers', label: 'Pillows for side sleepers', note: 'Height first, then the listing notes.' },
      { href: '/blog/best-mattress-topper-uk', label: 'Mattress toppers (UK)', note: 'A layer on the mattress. Not a treatment for a stiff neck.' },
      { href: '/blog/best-mattress-protector-uk', label: 'Mattress protectors (UK)', note: 'A washable cover under the sheet. Not a topper.' },
    ],
  },
  {
    id: 'habits',
    label: 'Caffeine, alcohol, screens, napping or exercise',
    intro: 'These guides attribute what NHS and Sleep Foundation pages say. They do not invent a rule when those pages disagree, and they are not a treatment.',
    links: [
      { href: '/blog/caffeine-and-sleep', label: 'Caffeine and sleep', note: 'What NHS pages actually say about cut-offs.' },
      { href: '/blog/alcohol-and-sleep', label: 'Alcohol and sleep', note: 'Not recommended as a sleep aid.' },
      { href: '/blog/sleep-and-screens', label: 'Sleep and screens', note: 'The NHS one-hour point, not a filter test.' },
      { href: '/blog/napping-and-sleep', label: 'Napping and sleep', note: 'Pages disagree on length; this site does not invent a third rule.' },
      { href: '/blog/exercise-and-sleep', label: 'Exercise and sleep', note: 'National NHS pages use a 4-hour gap before bed.' },
      { href: '/blog/teen-sleep', label: 'Sleep for teenagers', note: 'An overview, not a younger child’s bedroom guide.' },
    ],
  },
  {
    id: 'unsure',
    label: 'I am not sure — show me the main guides',
    intro: 'Start with the room and the published advice, then pick a product type. Search if you already have a name in mind. Nothing here is medical advice.',
    links: [
      { href: '/categories', label: 'Bedroom environment', note: 'Light, sound, and temperature.' },
      { href: '/blog', label: 'All guides', note: 'The full list.' },
      { href: '/search', label: 'Search the site', note: 'Type a product, brand, or topic.' },
      { href: '/how-we-research', label: 'How we research', note: 'Products are not tested here.' },
    ],
  },
];

export function SleepFixChooser() {
  const name = useId();
  const [selected, setSelected] = useState<string | null>(null);
  const choice = CHOICES.find((item) => item.id === selected) ?? null;

  return (
    <div className="mt-8">
      <fieldset>
        <legend className="text-xl font-semibold tracking-tight">What is getting in the way tonight?</legend>
        <p className="mt-2 text-sm text-muted-foreground" id={`${name}-hint`}>
          Pick one topic. The links that appear are guides already on this site. The chooser does not diagnose a problem, rank a product, or promise better sleep.
        </p>
        <div className="mt-4 grid gap-2" aria-describedby={`${name}-hint`}>
          {CHOICES.map((item) => {
            const inputId = `${name}-${item.id}`;
            const isOn = selected === item.id;
            return (
              <div key={item.id}>
                <input
                  type="radio"
                  id={inputId}
                  name={name}
                  value={item.id}
                  checked={isOn}
                  onChange={() => setSelected(item.id)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={inputId}
                  className="flex cursor-pointer rounded-xl border bg-card px-4 py-3 text-sm leading-snug peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-primary peer-checked:bg-primary/5"
                >
                  {item.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-8" aria-live="polite">
        {choice ? (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">{choice.label}</h2>
            <p className="mt-3 text-muted-foreground">{choice.intro}</p>
            {choice.caution ? (
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                {choice.caution}
              </p>
            ) : null}
            <ul className="mt-5 space-y-3">
              {choice.links.map((link) => (
                <li key={link.href} className="rounded-xl border p-4">
                  <Link href={link.href} className="font-medium text-primary underline underline-offset-2">
                    {link.label}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{link.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="text-sm text-muted-foreground">Choose a topic above to see the matching guides.</p>
        )}
      </div>
    </div>
  );
}
