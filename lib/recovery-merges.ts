import type { BlogPost } from './blog';
import { MERGED_REDIRECTS } from './consolidation';
import { AUTHOR_NAME } from './site';
import { rewriteAffiliateCopy, rewriteCheckedAmazonLinks } from './affiliate-copy';
import { applyWhiteNoiseRefresh } from './white-noise-refresh';

const RECOVERY_DATE = '2026-12-30';

/** Extra sections folded in from URLs that now 301 to the kept page. */
const MERGED_SECTIONS: Record<string, string> = {
  'best-sleep-mask-uk': `
## Fit, light leaks, and sleeping position

These notes used to sit on separate URLs. They are collected here so one chooser covers the usual fit problems. This site has not worn the masks.

- **Side sleepers.** One eye is on the pillow. A flat mask can press that eye; a deep cup can press the temple. The longer page is [best sleep mask for side sleepers](/blog/best-sleep-mask-for-side-sleepers).
- **Back sleepers.** There is no pillow on one eye, so eyelid pressure and light at the nose matter more than a side-sleeper cup. Lie on your back for a minute before you decide.
- **Stomach sleepers.** The mask sits into the pillow. Bulk and a strap that rides up are the usual complaints. If the mask is the thing keeping you awake, a darker room may be the better first step.
- **Light at the nose.** After the strap is comfortable, check the bridge. A gap beside the nose lets light in even when the cups look dark. This is a fit check, not a light-meter test.
- **Strap pressure.** A strap that leaves marks, or that you keep loosening, is too tight for sleep. Loosen it, then check the nose seal again.
- **A mask that slips.** Hair, a loose strap, or worn elastic can let the mask ride up. Replace it if the elastic has gone. Wash and replace notes are on [how to wash a sleep mask](/blog/how-to-wash-a-sleep-mask).
- **Glasses.** Take glasses off before a mask unless a clinician has told you otherwise, and keep them within reach.

## Silk, foam, and a skincare face mask

Silk is the fabric against the skin. Foam or a moulded cup is the shape. Choose the shape for the way you lie, then the fabric if skin or hair is the reason you are looking at silk. A sleeping face mask sold for skincare is a cream or sheet on the face. It is not an eye cover, and it does not block light.

## Buying checks

| Check | Why it matters |
| --- | --- |
| Room first | NHS Every Mind Matters lists a mask only after curtains, a silent phone, and clocks out of view |
| Shape for how you lie | Side, back, and front sleeping press the mask in different places |
| Strap you can loosen | Marks or a headache mean the strap is doing the wrong job |
| Nose seal | Light beside the nose is a fit problem, not a reason to buy silk |
| Care label | Wash as the pack says. See [how to wash a sleep mask](/blog/how-to-wash-a-sleep-mask) |
| Who should not use it | Do not put an adult mask on a baby. Ask a clinic before adding a mask to CPAP |

This site has not worn, washed, or light-tested the listings. Prices on this page are dated readings and will change.
`,
  'best-sleep-mask-for-side-sleepers': `
## Flat silk or a contoured cup

On your side, a flat silk mask can press the eye that is on the pillow. A contoured cup leaves space over the eye and can press the temple instead. Neither shape is a winner. Lie on your side for a minute, check light at the nose, and stop if the mask is what keeps you awake. This site has not worn either shape.
`,
  'how-to-wash-a-sleep-mask': `
## Silk, foam, and when to replace

Follow the pack for the mask you bought. Silk listings checked on 30 November 2026 did not all say the same thing: two said hand wash only, and one said machine wash. Foam or moulded cups are often wiped or hand washed. A gel or cooling insert may not go in water at all.

There is no NHS replace-by date for a sleep mask. Replace it when the strap no longer holds, the seal at the nose has gone, the foam has collapsed, or the fabric stays musty after a wash and a full dry. A stretched strap is also a comfort problem: see the fit notes on [how to choose a sleep mask in the UK](/blog/best-sleep-mask-uk).
`,
  'blackout-curtains-uk': `
## Curtains first, then a mask

Curtains and blinds darken the whole room. A sleep mask only covers the eyes. NHS Every Mind Matters and The Sleep Charity both start with a dark room. Add a mask if light is still a problem, for example on a summer morning, in a hotel, or for [shift workers sleeping in daylight](/blog/shift-worker-daytime-sleep). The choosing notes are on [how to choose a sleep mask in the UK](/blog/best-sleep-mask-uk).
`,
  'shift-worker-daytime-sleep': `
## Daylight, summer mornings, and a mask

The Sleep Charity names shift workers who are trying to sleep in daylight as a reason for an eye mask, after the curtains. Summer mornings are the same light problem on a different clock. Darken the window first. A mask is the extra step for light that is still getting in. This site has not tested a daytime-sleep setup.
`,
  'sunrise-alarm-clocks-uk': `
## A sleep mask blocks the wake-up light

A sunrise alarm brightens the room before the alarm time. A sleep mask covers the eyes, so the light cannot reach them while the mask is on. If you use both, the mask has to come off before the light can do the job the maker describes. This site has not tested that combination, and a wake-up light is not a treatment for seasonal affective disorder.
`,
  'sleeping-with-a-partner-who-snores': `
## A partner’s lamp, TV, or phone

Noise and light are different jobs. Earplugs are for noise. A mask is for leftover light after lamps and screens are dealt with. Darken the partner’s light first if you can. A mask does not treat snoring, and snoring with pauses, choking, or daytime sleepiness belongs with a GP.
`,
  'best-sleep-mask-for-travel': `
## Shared rooms, halls, and a hotel

A hotel, a hall of residence, or a shared house often has leftover light and noise you do not control. Darken what you can, keep your own mask, and treat noise as a separate job with [earplugs](/blog/best-earplugs-uk). Do not share a sleep mask. A mask does not soundproof a wall.
`,
  'sleep-headphones-uk': `
## Can you wear a sleep mask with earplugs or headphones?

A sleep mask blocks light. Earplugs or sleep headphones deal with sound. They can be worn together if the strap and the speakers do not fight each other, but this site has not worn that combination. If the strap presses a headphone into the ear, loosen the strap or use a room speaker instead. Cleaning notes for reusable plugs are on [how to choose earplugs](/blog/best-earplugs-uk).
`,
  'best-earplugs-uk': `
## Cleaning reusable plugs, and hearing aids

Follow the pack for the plugs you bought. Do not put cotton buds in the ear. Let reusable plugs dry fully before they go back in the case.

Hearing aids are a clinic device, not a sleep gadget. Take them out at night if your audiologist said to. A sleep-mask strap can sit where a behind-the-ear aid sat. This site has not tested a mask with hearing aids. If you need to hear an alarm, a plug or a mask is the wrong first tool.
`,
  'sleep-masks-and-dry-eyes': `
## Contact lenses

The NHS dry-eyes page says to take lenses out and wear glasses to rest your eyes. Follow your optician. Do not sleep in lenses under a mask unless that practitioner told you to.

## Red, sticky, or gritty eyes

[The NHS conjunctivitis page](https://www.nhs.uk/conditions/conjunctivitis/), last reviewed on 23 April 2024, describes red, sticky, or gritty eyes. It says not to rub the eyes, not to share pillows, and not to wear contact lenses until the eyes are better. A sleep mask is not on that treatment list. Do not share a mask. See a GP if symptoms last, and get urgent help for pain, light sensitivity, or vision changes, as that NHS page sets out.

## A stye

A painful lump on the eyelid is more likely a stye. The NHS stye page describes a warm compress and does not list a sleep mask as treatment. Leave the mask off if it presses the lump.

## After cataract surgery

A sleep mask is not the plastic eye shield used after cataract surgery. Follow the hospital’s instructions. Do not put a shop mask over an operated eye unless the clinic said you may.

This page is not medical advice.
`,
  'how-to-stop-mouth-breathing-at-night': `
## A sleep mask and a blocked nose

A sleep mask covers the eyes. It does not clear a blocked nose, hay fever, or a cold. If the nose is swollen, a mask that sits on the bridge can feel tighter. Loosen the strap. For a cold, rest comes first: [how to sleep with a cold](/blog/how-to-sleep-with-a-cold). Do not start mouth tape because a mask is on your face.
`,
  'hot-water-bottle-vs-electric-blanket': `
## January 2027 electricity rate

Ofgem’s price-cap page, as quoted on this guide, lists 32.69 pence per kWh from 1 January to 31 March 2027, with a 54.77 pence daily standing charge. The worked sums further down still use the 26.32 pence rate that was in force on 30 November 2026. At 32.69 pence, one hour of a 40W blanket is about 1.3p, eight hours is about 10.5p, one hour of a 60W blanket is about 2.0p, and eight hours is about 15.7p. Energy Saving Trust’s 0.2 kWh kettle figure is about 6.5p at the January rate. Your own tariff may differ. This site has not metered a blanket or a kettle.
`,
  'bedtime-routine-uk': `
## Getting back to a routine in January

After late nights over Christmas, the useful reset is the same NHS advice as the rest of this page: a steady get-up time, a darker cooler room, and a short wind-down. This site has not tested a January programme. A new product is not the reset. If you cannot sleep for weeks, speak to a GP.
`,
};

const INTRO_REWRITES: Record<string, string> = {
  'best-sleep-mask-uk':
    'If you want a sleep mask in the UK, darken the room first, then choose a shape for the way you lie. NHS Every Mind Matters lists an eye mask only after curtains are closed, the phone is silent, and clocks are out of view. There is not one best mask. This site has not worn the listings.',
  'best-earplugs-uk':
    'If noise is the problem, NHS Every Mind Matters lists earplugs first. Start with the kind of noise and the way you lie, not with a decibel number on a pack. This site has not worn the plugs, and they are not a treatment for insomnia or for a partner’s snoring.',
  'sunrise-alarm-clocks-uk':
    'A sunrise alarm clock, also sold as a wake-up light, brightens slowly before the alarm time. This UK guide compares what three Amazon listings actually said. It is not a ranking, this site has not tested the clocks, and a wake-up light is not a treatment for seasonal affective disorder.',
  'sleep-headphones-uk':
    'Sleep headphones in the UK are sold mainly as headbands, sleep masks with speakers, or in-ear sleep earbuds. Choose by whether you want to listen to audio, block light, or reduce noise, and by how you lie in bed. This is a research-based guide, not a wear test: this site has not worn the three Amazon UK listings on this page. Sleep headphones do not treat insomnia or tinnitus.',
  'white-noise-machines-uk':
    'If you are looking for the best white noise machine in the UK, start with the noise in the room, then choose power, a sound you can ignore, and a low volume. NHS Every Mind Matters mentions rainfall, gentle music, or white noise. This site has not tested the machines, and a machine is not a treatment for insomnia.',
  'best-sleep-mask-for-side-sleepers':
    'On your side, one eye is against the pillow. The mask has to block light at the nose without pressing that eye or the temple. Darken the room first. This site has not worn the listings, and there is not one best mask for every side sleeper.',
};

function rewriteMergedLinks(text: string): string {
  let next = text;
  const entries = Object.entries(MERGED_REDIRECTS).sort((a, b) => b[0].length - a[0].length);
  for (const [from, to] of entries) {
    next = next.split(from).join(to);
  }
  return next;
}

function tidyPublishedCopy(text: string): string {
  return rewriteAffiliateCopy(rewriteCheckedAmazonLinks(rewriteMergedLinks(text)));
}

export function applyRecoveryPass(posts: BlogPost[]): BlogPost[] {
  return posts.map((post) => {
    const refreshed = applyWhiteNoiseRefresh(post);
    const extra = MERGED_SECTIONS[refreshed.slug];
    const intro = refreshed.slug === 'white-noise-machines-uk' ? undefined : INTRO_REWRITES[refreshed.slug];
    let content = tidyPublishedCopy(refreshed.content);
    if (intro && !content.startsWith(intro)) {
      content = `${intro}\n\n${content}`;
    }
    if (extra && !content.includes(extra.trim().slice(0, 40))) {
      content = `${content.trim()}\n${extra}`;
    }
    const changed = Boolean(extra || intro) || content !== post.content || refreshed !== post;
    return {
      ...refreshed,
      author: AUTHOR_NAME,
      content,
      excerpt: tidyPublishedCopy(refreshed.excerpt),
      seoDescription: refreshed.seoDescription ? tidyPublishedCopy(refreshed.seoDescription) : refreshed.seoDescription,
      faqs: refreshed.faqs?.map((faq) => ({
        q: tidyPublishedCopy(faq.q),
        a: tidyPublishedCopy(faq.a),
      })),
      updated: refreshed.slug === 'white-noise-machines-uk' || refreshed.slug === 'hot-water-bottle-vs-electric-blanket'
        ? '2027-01-02'
        : changed
          ? (refreshed.updated && refreshed.updated > RECOVERY_DATE ? refreshed.updated : RECOVERY_DATE)
          : refreshed.updated,
    };
  });
}
