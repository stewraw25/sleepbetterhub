'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import Link from 'next/link';

type Position = 'back' | 'side' | 'front' | 'varies';
type Problem = 'light' | 'pressure' | 'strap' | 'heat' | 'lashes' | 'shift' | 'travel' | 'slip' | 'wash' | 'curtains' | 'dry-eyes' | 'cpap' | 'child' | 'noise' | 'lenses' | 'glasses' | 'hearing' | 'sunrise' | 'replace' | 'blocked-nose' | 'partner-light' | 'conjunctivitis' | 'cataract' | 'stye' | 'migraine' | 'shared-room';

const POSITIONS: { id: Position; label: string }[] = [
  { id: 'back', label: 'On my back' },
  { id: 'side', label: 'On my side' },
  { id: 'front', label: 'On my front' },
  { id: 'varies', label: 'I change position in the night' },
];

const PROBLEMS: { id: Problem; label: string }[] = [
  { id: 'light', label: 'Light still gets in, including at the nose' },
  { id: 'pressure', label: 'The mask presses an eye or a temple' },
  { id: 'strap', label: 'The strap feels too tight or leaves marks' },
  { id: 'heat', label: 'The mask feels warm on my face' },
  { id: 'lashes', label: 'I wear lash extensions' },
  { id: 'shift', label: 'I sleep in daylight, or summer mornings are bright' },
  { id: 'travel', label: 'I need a mask for travel' },
  { id: 'slip', label: 'The mask slips off or rides up' },
  { id: 'wash', label: 'I need to wash the mask without spoiling it' },
  { id: 'curtains', label: 'I am deciding between a mask and blackout curtains' },
  { id: 'dry-eyes', label: 'I have dry eyes or sore eyelids' },
  { id: 'cpap', label: 'I use a CPAP mask' },
  { id: 'child', label: 'I am asking about a child or a baby' },
  { id: 'noise', label: 'I also wear earplugs or sleep headphones' },
  { id: 'lenses', label: 'I wear contact lenses' },
  { id: 'glasses', label: 'I wear glasses' },
  { id: 'hearing', label: 'I wear hearing aids' },
  { id: 'sunrise', label: 'I use a sunrise alarm or wake-up light' },
  { id: 'replace', label: 'The strap, seal or foam has worn out' },
  { id: 'blocked-nose', label: 'I have a blocked nose, hay fever or a cold' },
  { id: 'partner-light', label: 'A partner still has a lamp, TV or phone on' },
  { id: 'conjunctivitis', label: 'My eyes are red, sticky or gritty' },
  { id: 'cataract', label: 'I have had cataract surgery' },
  { id: 'stye', label: 'I have a stye or a painful eyelid lump' },
  { id: 'migraine', label: 'Light bothers me during a migraine or headache' },
  { id: 'shared-room', label: 'I sleep in halls, a dormitory or a shared house' },
];

const PROBLEM_GROUPS: { title: string; ids: Problem[] }[] = [
  { title: 'Light and the room', ids: ['light', 'curtains', 'shift', 'sunrise', 'partner-light', 'shared-room', 'travel'] },
  { title: 'Fit and comfort', ids: ['pressure', 'strap', 'slip', 'heat', 'lashes', 'glasses'] },
  { title: 'Care', ids: ['wash', 'replace'] },
  { title: 'Eyes, ears and health cautions', ids: ['dry-eyes', 'conjunctivitis', 'stye', 'cataract', 'lenses', 'hearing', 'blocked-nose', 'cpap', 'child', 'noise', 'migraine'] },
];

type GuideLink = { href: string; label: string; note: string };

function guidesFor(position: Position | null, problem: Problem | null): { intro: string; caution?: string; links: GuideLink[] } | null {
  if (!position || !problem) return null;

  const links: GuideLink[] = [
    { href: '/blog/best-sleep-mask-uk', label: 'How to choose a sleep mask in the UK', note: 'Room first, then the shape. Not a wear test.' },
  ];

  if (position === 'side' || position === 'varies') {
    links.push({
      href: '/blog/best-sleep-mask-for-side-sleepers',
      label: 'Best sleep mask for side sleepers',
      note: 'The eye that is on the pillow, the temple, and the nose seal.',
    });
    links.push({
      href: '/blog/side-sleeper-sleep-masks-flat-vs-contoured',
      label: 'Flat silk vs contoured 3D foam for side sleepers',
      note: 'A shape comparison, not a ranking.',
    });
  }

  if (position === 'back' || position === 'varies') {
    links.push({
      href: '/blog/sleep-masks-for-back-sleepers',
      label: 'Sleep masks for back sleepers',
      note: 'Eyelid pressure and light, without a pillow on one eye.',
    });
  }

  if (position === 'front' || position === 'varies') {
    links.push({
      href: '/blog/sleep-masks-for-stomach-sleepers',
      label: 'Sleep masks for stomach sleepers',
      note: 'Bulk against the pillow when you lie face down.',
    });
  }

  const afterPosition = links.length;

  if (problem === 'light') {
    links.push({
      href: '/blog/sleep-mask-light-leaks-nose-bridge',
      label: 'Light leaks at the nose bridge',
      note: 'A one-minute seal check. Not a light-meter test.',
    });
    links.push({
      href: '/blog/blackout-curtains-uk',
      label: 'Blackout curtains and blinds',
      note: 'The room comes before a mask.',
    });
    links.push({
      href: '/blog/sleep-mask-vs-blackout-curtains',
      label: 'Sleep mask vs blackout curtains',
      note: 'Which job each one does.',
    });
  }

  if (problem === 'pressure') {
    links.push({
      href: '/blog/best-sleep-mask-for-side-sleepers',
      label: 'Side-sleeper mask checks',
      note: 'If a cup or a flat panel is what hurts.',
    });
    links.push({
      href: '/blog/sleep-masks-and-glasses',
      label: 'Sleep masks if you wear glasses',
      note: 'Nose and temple pressure after the glasses come off.',
    });
    links.push({
      href: '/blog/sleep-mask-strap-pressure',
      label: 'Sleep mask strap pressure',
      note: 'Tightness, marks and comfort. Not a wear test.',
    });
  }

  if (problem === 'strap') {
    links.push({
      href: '/blog/sleep-mask-strap-pressure',
      label: 'Sleep mask strap pressure',
      note: 'How tight is too tight, and what listings say about straps.',
    });
    links.push({
      href: '/blog/sleep-mask-keeps-slipping-off',
      label: 'Sleep mask keeps slipping off',
      note: 'If the strap is too loose rather than too tight.',
    });
  }

  if (problem === 'heat') {
    links.push({
      href: '/blog/silk-vs-contoured-foam-sleep-masks',
      label: 'Silk vs contoured foam: breathability',
      note: 'Fabric and cup depth, not a cooling treatment.',
    });
    links.push({
      href: '/blog/hot-sleepers-temperature-solutions',
      label: 'Hot sleepers',
      note: 'The room and the duvet come first.',
    });
  }

  if (problem === 'lashes') {
    links.push({
      href: '/blog/sleep-masks-for-lash-extensions',
      label: 'Sleep masks and lash extensions',
      note: 'Cup depth, not a lash test.',
    });
  }

  if (problem === 'shift') {
    links.push({
      href: '/blog/blackout-sleep-masks-shift-workers-summer',
      label: 'Blackout masks for shift workers and summer mornings',
      note: 'Blackout checks after the curtains.',
    });
    links.push({
      href: '/blog/shift-worker-daytime-sleep',
      label: 'Daytime sleep for shift workers',
      note: 'Room, noise and temperature as well as a mask.',
    });
  }

  if (problem === 'travel') {
    links.push({
      href: '/blog/best-sleep-mask-for-travel',
      label: 'Sleep masks for travel',
      note: 'Packing and a seat that is not your bed.',
    });
  }

  if (problem === 'slip') {
    links.push({
      href: '/blog/sleep-mask-keeps-slipping-off',
      label: 'Sleep mask keeps slipping off',
      note: 'Strap, hair, pillow and worn elastic.',
    });
  }

  if (problem === 'curtains') {
    links.push({
      href: '/blog/sleep-mask-vs-blackout-curtains',
      label: 'Sleep mask vs blackout curtains',
      note: 'Room first, then a mask if light is still a problem.',
    });
    links.push({
      href: '/blog/blackout-curtains-uk',
      label: 'Blackout curtains and blinds',
      note: 'How to darken a UK bedroom.',
    });
  }

  if (problem === 'dry-eyes') {
    links.push({
      href: '/blog/sleep-masks-and-dry-eyes',
      label: 'Sleep masks and dry eyes',
      note: 'A mask is not a treatment for dry eyes or blepharitis.',
    });
    links.push({
      href: '/blog/how-to-wash-a-sleep-mask',
      label: 'How to wash a sleep mask',
      note: 'A clean mask is not a substitute for eyelid care.',
    });
  }

  if (problem === 'child') {
    links.push({
      href: '/blog/sleep-masks-and-children',
      label: 'Sleep masks and children',
      note: 'Do not put a sleep mask on a baby. Darken the room first.',
    });
    links.push({
      href: '/blog/kids-blackout-and-night-lights',
      label: 'Kids’ bedrooms: blackout and night lights',
      note: 'Curtains, cords and a low night light.',
    });
  }

  if (problem === 'noise') {
    links.push({
      href: '/blog/sleep-mask-with-earplugs-or-headphones',
      label: 'Sleep mask with earplugs or headphones',
      note: 'A mask blocks light. Plugs reduce noise. Not a wear test.',
    });
    links.push({
      href: '/blog/best-earplugs-uk',
      label: 'How to choose earplugs',
      note: 'Noise is a separate job from a mask.',
    });
  }

  if (problem === 'lenses') {
    links.push({
      href: '/blog/sleep-masks-and-contact-lenses',
      label: 'Sleep masks and contact lenses',
      note: 'Take lenses out first, unless your practitioner said otherwise.',
    });
    links.push({
      href: '/blog/sleep-masks-and-glasses',
      label: 'Sleep masks if you wear glasses',
      note: 'Keep glasses within reach if you need them at night.',
    });
  }

  if (problem === 'hearing') {
    links.push({
      href: '/blog/sleep-masks-and-hearing-aids',
      label: 'Sleep masks and hearing aids',
      note: 'Take aids out if your audiologist says so. Check the strap.',
    });
    links.push({
      href: '/blog/sleep-mask-strap-pressure',
      label: 'Sleep mask strap pressure',
      note: 'A strap can sit where a behind-the-ear aid sat.',
    });
  }

  if (problem === 'sunrise') {
    links.push({
      href: '/blog/sleep-mask-and-sunrise-alarm',
      label: 'Sleep mask and sunrise alarm',
      note: 'A mask blocks the wake-up light. Not a wear test.',
    });
    links.push({
      href: '/blog/sunrise-alarm-clocks-uk',
      label: 'Sunrise alarm clocks in the UK',
      note: 'A wake-up light, not a SAD treatment.',
    });
  }

  if (problem === 'cpap') {
    links.push({
      href: '/blog/sleep-masks-with-cpap',
      label: 'Sleep masks with CPAP',
      note: 'Ask the clinic before you add an eye mask to a prescribed mask.',
    });
    links.push({
      href: '/blog/mouth-tape-with-cpap',
      label: 'Mouth tape with CPAP',
      note: 'A separate caution: ask the clinic first.',
    });
  }

  if (problem === 'replace') {
    links.push({
      href: '/blog/when-to-replace-a-sleep-mask',
      label: 'When to replace a sleep mask',
      note: 'No NHS replace-by date. Check strap, seal and foam.',
    });
    links.push({
      href: '/blog/how-to-wash-a-sleep-mask',
      label: 'How to wash a sleep mask',
      note: 'Wash and dry first, then decide.',
    });
  }

  if (problem === 'blocked-nose') {
    links.push({
      href: '/blog/sleep-masks-and-a-blocked-nose',
      label: 'Sleep masks and a blocked nose',
      note: 'A mask is not a hay-fever or cold treatment.',
    });
    links.push({
      href: '/blog/sleep-mask-light-leaks-nose-bridge',
      label: 'Light leaks at the nose bridge',
      note: 'A sore or swollen nose can change the seal.',
    });
  }

  if (problem === 'partner-light') {
    links.push({
      href: '/blog/sleep-mask-and-a-partners-light',
      label: 'Sleep mask and a partner’s light',
      note: 'Darken lamps and screens first. Not a wear test.',
    });
    links.push({
      href: '/blog/sleep-mask-vs-blackout-curtains',
      label: 'Sleep mask vs blackout curtains',
      note: 'Room first, then a mask.',
    });
  }

  if (problem === 'conjunctivitis') {
    links.push({
      href: '/blog/sleep-masks-and-conjunctivitis',
      label: 'Sleep masks and conjunctivitis',
      note: 'A mask is not a conjunctivitis treatment.',
    });
    links.push({
      href: '/blog/sleep-masks-and-dry-eyes',
      label: 'Sleep masks and dry eyes',
      note: 'A mask is not a treatment for dry eyes or blepharitis.',
    });
    links.push({
      href: '/blog/how-to-wash-a-sleep-mask',
      label: 'How to wash a sleep mask',
      note: 'Wash the mask if it has been against sticky eyes.',
    });
  }

  if (problem === 'cataract') {
    links.push({
      href: '/blog/sleep-masks-after-cataract-surgery',
      label: 'Sleep masks after cataract surgery',
      note: 'A sleep mask is not the plastic eye shield.',
    });
    links.push({
      href: '/blog/sleep-mask-vs-blackout-curtains',
      label: 'Sleep mask vs blackout curtains',
      note: 'Darken the room first. Ask the surgical team before adding a mask.',
    });
  }

  if (problem === 'stye') {
    links.push({
      href: '/blog/sleep-masks-and-a-stye',
      label: 'Sleep masks and a stye',
      note: 'A mask is not a stye treatment or a warm compress.',
    });
    links.push({
      href: '/blog/how-to-wash-a-sleep-mask',
      label: 'How to wash a sleep mask',
      note: 'Wash the mask if it has been against the eyelid.',
    });
  }

  if (problem === 'glasses') {
    links.push({
      href: '/blog/sleep-masks-and-glasses',
      label: 'Sleep masks if you wear glasses',
      note: 'Nose and temple pressure after the glasses come off.',
    });
    links.push({
      href: '/blog/sleep-mask-strap-pressure',
      label: 'Sleep mask strap pressure',
      note: 'A strap can sit where glasses arms sat.',
    });
  }

  if (problem === 'migraine') {
    links.push({
      href: '/blog/sleep-masks-and-migraines',
      label: 'Sleep masks and migraines',
      note: 'A darker room first. A mask is not a migraine treatment.',
    });
    links.push({
      href: '/blog/blackout-curtains-uk',
      label: 'Blackout curtains and blinds',
      note: 'Darken the room before adding a mask.',
    });
  }

  if (problem === 'shared-room') {
    links.push({
      href: '/blog/sleep-masks-for-shared-rooms-and-halls',
      label: 'Sleep masks for shared rooms and halls',
      note: 'Leftover light in halls or a shared house. Not a wear test.',
    });
    links.push({
      href: '/blog/sleep-mask-with-earplugs-or-headphones',
      label: 'Sleep mask with earplugs or headphones',
      note: 'Noise is a separate job from leftover light.',
    });
    links.push({
      href: '/blog/sleep-mask-vs-blackout-curtains',
      label: 'Sleep mask vs blackout curtains',
      note: 'Use the covering the room already has first.',
    });
  }

  if (problem === 'wash') {
    links.push({
      href: '/blog/how-to-wash-a-sleep-mask',
      label: 'How to wash a sleep mask',
      note: 'Follow the care label. Not a laundry test.',
    });
    links.push({
      href: '/blog/how-to-wash-silk-foam-sleep-masks',
      label: 'Washing silk and foam masks without ruining the seal',
      note: 'Hand wash, drying, and the nose piece.',
    });
  }

  const problemLinks = links.splice(afterPosition);
  links.unshift(...problemLinks);

  const seen = new Set<string>();
  const unique = links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });

  const caution =
    problem === 'cpap'
      ? 'A sleep mask is not a CPAP mask and is not a treatment for sleep apnoea. Ask the sleep clinic or CPAP provider before you add an eye mask to a prescribed setup.'
      : problem === 'dry-eyes'
        ? 'A sleep mask is not a treatment for dry eyes or blepharitis. Follow the NHS pages and ask a pharmacist, optician or GP if symptoms last.'
        : problem === 'child'
          ? 'Do not put a sleep mask on a baby. NHS and Lullaby Trust safer-sleep advice is to keep a baby’s face clear. Darken the window first. Do not buy an adult mask for a child unless the listing says it is suitable.'
          : problem === 'lenses'
            ? 'Take contact lenses out before sleep unless your practitioner has said you may sleep in them. A sleep mask does not make overnight lens wear safe.'
            : problem === 'hearing'
              ? 'Follow the advice that came with your hearing aids. NHS trust pages say to take aids out before bed. A mask strap can sit where a behind-the-ear aid sat.'
              : problem === 'sunrise'
                ? 'A sleep mask blocks light. If the mask is still on, a sunrise alarm cannot reach your eyes. Use a sound alarm, or take the mask off. A sunrise alarm is not a SAD treatment.'
                : problem === 'replace'
                  ? 'There is no NHS replace-by date. Replace the mask when the strap, nose seal or foam no longer does the job, or when washing no longer leaves it clean.'
                  : problem === 'blocked-nose'
                    ? 'A sleep mask is not a hay-fever or cold treatment. If the nose is sore, loosen the strap. Follow the NHS pages and a pharmacist for the illness itself.'
                      : problem === 'partner-light'
                      ? 'Darken lamps, screens and standby lights first. A sleep mask is the extra step for leftover light. It does not switch a partner’s lamp off.'
                      : problem === 'conjunctivitis'
                        ? 'A sleep mask is not a conjunctivitis treatment. Follow the NHS page: do not rub the eyes, do not share pillows, and do not wear contact lenses until the eyes are better.'
                        : problem === 'cataract'
                          ? 'A sleep mask is not the plastic eye shield used after cataract surgery. Follow the hospital that treated you, and do not rub the eye.'
                          : problem === 'stye'
                            ? 'A sleep mask is not a stye treatment and is not the warm flannel compress on the NHS page. Do not burst the stye, and do not share towels or flannels.'
                            : problem === 'shared-room'
                              ? 'Darken the covering the room already has, cover screens, and keep your own mask. A mask does not soundproof a wall. Noise is a separate job.'
                            : undefined;

  return {
    intro:
      'These links are guides already on this site. The selector does not name a winning mask, does not rank a product, and is not a wear test. Darken the room first.',
    caution,
    links: unique,
  };
}

export function SleepMaskSelector() {
  const positionName = useId();
  const problemName = useId();
  const [position, setPosition] = useState<Position | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const result = useMemo(() => guidesFor(position, problem), [position, problem]);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!result || !resultRef.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resultRef.current.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
  }, [result]);

  return (
    <div className="mt-8 space-y-10">
      <fieldset>
        <legend className="text-xl font-semibold tracking-tight">How do you usually sleep?</legend>
        <p className="mt-2 text-sm text-muted-foreground" id={`${positionName}-hint`}>
          Pick the position you use most. If you change sides, choose the last option.
        </p>
        <div className="mt-4 grid gap-2" role="radiogroup" aria-describedby={`${positionName}-hint`}>
          {POSITIONS.map((item) => {
            const inputId = `${positionName}-${item.id}`;
            const isOn = position === item.id;
            return (
              <div key={item.id}>
                <input
                  type="radio"
                  id={inputId}
                  name={positionName}
                  value={item.id}
                  checked={isOn}
                  onChange={() => setPosition(item.id)}
                  className="peer sr-only"
                />
                <label
                  htmlFor={inputId}
                  className="flex min-h-11 cursor-pointer items-center break-words rounded-xl border bg-card px-4 py-3 text-sm leading-snug peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-primary peer-checked:bg-primary/5"
                >
                  {item.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-xl font-semibold tracking-tight">What is the main problem with the mask, or with light?</legend>
        <p className="mt-2 text-sm text-muted-foreground" id={`${problemName}-hint`}>
          Pick one. You can open more than one guide afterwards.
        </p>
        <div className="mt-4 space-y-6" role="radiogroup" aria-describedby={`${problemName}-hint`}>
          {PROBLEM_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="text-sm font-semibold tracking-tight">{group.title}</p>
              <div className="mt-2 grid gap-2">
                {group.ids.map((id) => {
                  const item = PROBLEMS.find((problemItem) => problemItem.id === id);
                  if (!item) return null;
                  const inputId = `${problemName}-${item.id}`;
                  const isOn = problem === item.id;
                  return (
                    <div key={item.id}>
                      <input
                        type="radio"
                        id={inputId}
                        name={problemName}
                        value={item.id}
                        checked={isOn}
                        onChange={() => setProblem(item.id)}
                        className="peer sr-only"
                      />
                      <label
                        htmlFor={inputId}
                        className="flex min-h-11 cursor-pointer items-center break-words rounded-xl border bg-card px-4 py-3 text-sm leading-snug peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-checked:border-primary peer-checked:bg-primary/5"
                      >
                        {item.label}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" ref={resultRef} className="scroll-mt-24">
        {result ? (
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">Guides that match those answers</h2>
            <p className="mt-3 text-muted-foreground">{result.intro}</p>
            {result.caution ? (
              <p className="mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-100">
                {result.caution}
              </p>
            ) : null}
            <ul className="mt-5 space-y-3">
              {result.links.map((link) => (
                <li key={link.href} className="rounded-xl border p-4">
                  <Link href={link.href} className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-2">
                    {link.label}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{link.note}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <p className="text-sm text-muted-foreground">Choose a sleeping position and a problem to see the matching guides.</p>
        )}
      </div>
    </div>
  );
}
