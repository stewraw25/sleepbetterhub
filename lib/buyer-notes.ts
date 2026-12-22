/**
 * Wave 5 (22 Dec 2026): product-specific buying notes for review pages whose
 * 3-gram overlap with sibling listings was still above 28%.
 *
 * Every fact below is taken from the listing notes already on this site
 * (lib/products.ts, lib/review-notes.ts, lib/listing-tables.ts). Nothing here is
 * a wear test, a lab measurement, or a new price check. Text supports a small
 * markdown subset: [label](/path) links and **bold**.
 */

export type BuyerNotes = {
  heading: string;
  paragraphs: string[];
  checksHeading?: string;
  checks?: string[];
};

export const buyerNotes: Record<string, BuyerNotes> = {
  'alpine-sleepdeep': {
    heading: 'Alpine SleepDeep: fit, material and noise-rating notes for UK buyers',
    paragraphs: [
      'Alpine pitches SleepDeep at side sleepers, and the way it is sized follows from that. The pack we looked at on 30 November 2026 holds small, medium and large plugs rather than one size, and the listing tells you to start with that multi-size pack and watch Alpine’s how-to video so the plug stays in. If one size feels loose or presses when you lie on that ear, the other sizes in the same box are the next thing to try. That is a fitting point from the listing, not a comfort result we measured.',
      'The material wording is worth reading twice. The bullets call the plugs silicone-free and hypoallergenic, while the material field says thermoplastic polyurethane. Alpine also says the oval shape uses body heat to mould. None of those lines tells you how the plug will feel against your own ear, so if you react to a particular material, check the pack and ask a pharmacist rather than relying on the word hypoallergenic.',
      'On noise, the bullet says up to 27 dB (SNR) and says you can still hear an alarm or a baby monitor. The details table lists the single number rating and the noise reduction rating as 27, and a later paragraph says 27 dB NRR. SNR and NRR are different rating systems, so the page is using two labels for one number. Treat 27 as the figure Alpine prints, not as a promise about your bedroom. The same listing says the plugs are reusable for up to 6 months.',
      'At £12.99 on 30 November 2026, against a list price of £16.95, this sat between [Mack’s Pillow Soft](/reviews/macks-pillow-soft) at £7.95 for 6 pairs and [Loop Quiet 2](/reviews/loop-quiet-2) at £15.95. The line “While promotional stock lasts” sat under the rating, so the price may not hold. Alpine Hearing Protection sold it and Amazon dispatched it.',
    ],
    checksHeading: 'Before you order Alpine SleepDeep',
    checks: [
      'Confirm the pack is the multi-size version (model 111.21.168) if you want small, medium and large together.',
      'Read both the bullet and the material field if silicone or another material matters to you.',
      'Test that you can still hear a smoke alarm once the plugs are in. This site has not measured that.',
      'The bullets we read gave no age limit. Do not use an adult plug for a baby or young child.',
    ],
  },
  'loop-quiet-2': {
    heading: 'Loop Quiet 2: tip sizes, profile and what the listing actually promises',
    paragraphs: [
      'Loop Quiet 2 is sold as one pair with interchangeable tips, not as separate plug sizes. The bullets list four tip sizes from XS to L, which is how Loop expects you to find a fit, and a carry case comes with it. The listing we opened on 30 November 2026 was the white version (model en-qt-wht-03), so check the colour menu if you want another shade.',
      'The selling point Loop repeats is profile. One bullet says that, inserted correctly, the plugs should not stick out, and the bullets say they are comfortable day and night, even for side-sleepers. Those are Loop’s claims. For a side sleeper the practical question is whether anything stands proud of the ear for the pillow to press on, and only trying the plug on your side answers that.',
      'The noise figure is up to 24 dB (SNR), and the product information table lists the single number rating and the noise reduction rating as 24 as well. That is lower than the 27 printed on the Alpine SleepDeep listing and higher than the 22 on Mack’s Pillow Soft, but the three listings do not describe their ratings in the same way, so the numbers are not a clean ranking. The fitting steps are behind a QR code in the pack, and Loop says to twist the plug so it sits in.',
      'Price on 30 November 2026 was £15.95, against a list price of £19.95, sold by Loop Earplugs UK and dispatched by Amazon. Amazon showed 4.1 out of 5 from 35,393 ratings and said it was number 1 in Ear Plugs that day. Those are Amazon’s figures. The safety line warns that the product contains small parts and may be a choking hazard for children under 3.',
    ],
    checksHeading: 'Before you order Loop Quiet 2',
    checks: [
      'Keep all four tip sizes until you know which one seals, starting with the size Loop’s QR-code instructions suggest.',
      'Check the colour menu, because the button opened the white pair.',
      'Store the tips in the carry case so a spare is not lost in bedding.',
      'Keep the plugs and spare tips away from children under 3, as the choking warning says.',
    ],
  },
  'macks-pillow-soft': {
    heading: 'Mack’s Pillow Soft: how putty plugs differ, pack counts and the safety wording',
    paragraphs: [
      'Mack’s Pillow Soft is a different design from the moulded plugs on this site. It is a mouldable silicone putty that you soften and press over the ear opening. The safety text is unusually specific: use the whole earplug, cover only, do not force it into the ear canal, and do not cut or stretch it. That over-the-ear placement is why putty is often looked at by side sleepers, because there is no stem for the pillow to push in. That is how the product is described, not something we tested.',
      'The pack count is the detail to check before paying. The title says 6 pairs, 12 count, and the package size field says 6 pairs, but the net content field says 12 pair and the number-of-items field says 12. Those counts do not agree, so confirm what arrives against the size menu and the order page.',
      'The description says the putty reduces noise by 22 decibels, and the product information table lists the single number rating and the noise reduction rating as 22. One bullet is still in German: “Ungiftiger, hypoallergener Schutz.” Neither point changes how the plug is used, but both are worth knowing if you are comparing listings line by line.',
      'The warnings are stricter than on the other earplug notes here. Mack’s says a misused plug may lodge and should be removed by an ear, nose and throat doctor only; in the UK, start with NHS 111 or a GP. It also says adult supervision is required for children under 15, and to keep the plugs away from infants because a swallowed plug can block the airway. On 30 November 2026 the 6-pair pack was £7.95 and in stock, sold by Ana Wiz Ltd and dispatched by Amazon.',
    ],
    checksHeading: 'Before you order Mack’s Pillow Soft',
    checks: [
      'Read the title, package size and net content fields together, because they disagree on pairs.',
      'Plan to cover the ear opening rather than insert the putty, as the safety text says.',
      'If a plug does lodge, do not dig with a cotton bud; contact NHS 111 or a GP.',
      'Supervise use by children under 15, and keep the putty away from infants.',
    ],
  },
  'myhalos-3d-sleep-mask': {
    heading: 'MyHalos 3D mask: material wording, size and side-sleeping claims',
    paragraphs: [
      'The MyHalos listing describes itself in more than one way. The short title says “Cotton 3D Sleep Mask”, the longer title says soft cotton and side-sleeper friendly, and the material field says memory foam. The page does not settle which is right, so if fabric against your skin matters, check the label when it arrives.',
      'The bullets talk about blackout, a flexible nose piece, no pressure on the eyes, memory foam, a travel pouch, and a 1-year warranty. They do not describe cups that sit flat on a pillow, and “side sleeper” appears only in the longer title. If you sleep on your side, lie down with the mask on and notice whether the cup presses into the temple that is against the pillow.',
      'The listed dimensions are 27.38 × 13.16 × 1.88 cm and 60 g. Care is hand wash only. The safety line says hand wash only, keep it away from fire, and do not use it if you have difficulty breathing or removing the mask yourself. The age field says Adult.',
      'On 30 November 2026 the grey version (model HM-SL3P-MASK) was £9.99, in stock, against a list price of £13.99. The page said 200+ bought in the past month and showed number 1 in Sleep Masks, with 4.6 out of 5 from 27,193 ratings. Those are Amazon’s figures. First Option Products sold it and Amazon dispatched it. For comparison that day, [Umisleep](/reviews/umisleep-side-sleeper-mask) was £5.12 and [Manta Pro](/reviews/manta-pro-sleep-mask) was £55.20.',
    ],
    checksHeading: 'Before you order the MyHalos mask',
    checks: [
      'Check the colour menu, because this button opened the grey mask.',
      'If you react to certain fabrics, do not rely on the word cotton alone, since the material field says memory foam.',
      'Plan to hand wash it; the listing does not say machine wash.',
      'Keep the 1-year warranty line in mind and register or keep proof of purchase if you want to use it.',
    ],
  },
  'umisleep-side-sleeper-mask': {
    heading: 'Umisleep side sleeper mask: shape, strap and the materials line',
    paragraphs: [
      'Umisleep writes this listing for side sleepers from the title onwards: “Sleep Mask for Side Sleepers”. The first bullet describes a curved structure designed for side sleepers to avoid pressure on the face. Later bullets say it meets the bridge of the nose, the strap adjusts, and a 3D eye socket leaves room for eyelashes. Those are Umisleep’s claims, and the honest check is to lie on your side and see whether the curved edge digs in or light shows at the nose.',
      'The closure is hook and loop, and the dimensions are 22 × 1.2 × 10 cm, 38 g, which makes it smaller and lighter on paper than the MyHalos dimensions listed on this site. The material field reads “100% Memory Foam, 83% Nylon and 17% Spandex”, which is two compositions on one line. Care is hand wash only.',
      'The age field says Women, Men, and the only safety line says to check for material compatibility to avoid allergic reactions. One shopper review said it asks you to wash it before first use, so follow the label.',
      'On 30 November 2026 the black mask (model YZ01) was £5.12, in stock, against a list price of £7.99. It showed Amazon’s Choice and 100+ bought in the past week, and was number 16 in Sleep Masks with 4.5 out of 5 from 3,481 ratings. Those are Amazon’s figures. PRDE sold it and Amazon dispatched it. A mask will not fix a pillow that lets your head drop, which is covered in [best pillow for side sleepers](/blog/best-pillow-for-side-sleepers).',
    ],
    checksHeading: 'Before you order the Umisleep mask',
    checks: [
      'Check the strap adjustment and the hook-and-loop closure suit how tightly you like a mask.',
      'If you have fabric allergies, read the materials line, which lists both memory foam and a nylon-spandex blend.',
      'Hand wash only, and check whether your pack asks for a wash before first use.',
      'Look for light at the nose once you are lying on your side.',
    ],
  },
  'manta-pro-sleep-mask': {
    heading: 'Manta Pro: flat cups, washing and why it costs more than the other masks here',
    paragraphs: [
      'Manta Pro is built around side sleeping in a different way from a moulded 3D cup. The listing is titled as a light-blocking sleep mask for side sleepers, and the bullets say a slim angled strap and C-shaped eye cups are there so the mask is comfortable on your side. The product description says the cups sit flat against the temple so there is nothing between your head and the pillow. That is Manta’s claim.',
      'Care is one clear difference. The material field says polyester and the care field says machine wash, whereas the MyHalos and Umisleep listings both say hand wash only. Follow the label in the parcel.',
      'The price gap is large. On 30 November 2026 Manta Pro (model PRO) was £55.20 and in stock, sold by MantaSleep and dispatched by Amazon, compared with £9.99 for MyHalos and £5.12 for Umisleep that day. Amazon showed 4.1 out of 5 from 1,801 ratings and number 70 in Sleep Masks. The colour field says “Blackone”, which is Amazon’s label.',
      'The safety line says not to use it if the user has difficulty breathing or removing the mask themselves, and that it is not suitable for children without supervision. The age field says Adult. Manta’s directions say to adjust the eye cups and strap so the cups sit flat against the temples.',
    ],
    checksHeading: 'Before you order Manta Pro',
    checks: [
      'Decide whether the flat-cup design is worth roughly five to ten times the price of the other two masks listed here.',
      'Lie on your side with it on and check the cup does not dig into the temple against the pillow.',
      'Confirm the seller is still MantaSleep if you want to buy from the brand.',
      'Do not give it to a child without supervision, as the safety line says.',
    ],
  },
  'breathe-right-clear': {
    heading: 'Breathe Right Clear strips: size, adhesive and single-use cost',
    paragraphs: [
      'Breathe Right Clear is an external strip: a single-use adhesive spring band worn across the outside of the nose to gently lift the nasal wings. Nothing goes inside the nostril, which is the main practical difference from an internal dilator such as [Mute](/reviews/nasal-dilator-pro).',
      'Size matters with strips. The linked Amazon UK pack is Clear, small/medium, supplied as two packs of 10, so 20 strips. If small/medium does not span your nose comfortably, check the other sizes on the listing before ordering a larger quantity. Clear strips also use a different adhesive feel from the tan fabric versions, and skin type is worth considering if plasters tend to irritate you.',
      'Because each strip is single-use, the cost depends on how many nights you use one. At £8.98 for 20 strips on 30 November 2026, that works out at about 45p a strip if you use one a night. A strip can leave a slight mark on the nose if worn long, and you should stop if the bridge of the nose becomes red or sore.',
      'External strips are often considered by people who want drug-free mechanical nasal support for night-time congestion or snoring, or when mouth taping is not appropriate because the nose is blocked. Persistent congestion, or loud snoring with gasping, is a reason to speak to a GP rather than to keep buying strips.',
    ],
    checksHeading: 'Before you order Breathe Right Clear',
    checks: [
      'Confirm the pack is small/medium and two packs of 10 if that is the size you need.',
      'Apply to a clean, dry nose and press to activate the spring, as the directions say.',
      'Remove gently in the morning, and stop if the skin becomes red or sore.',
      'The price was £8.98 on both 7 November and 30 November 2026, but confirm the current buy box.',
    ],
  },
  'nasal-dilator-pro': {
    heading: 'Mute nasal dilator: internal fit, sizes, cleaning and reuse',
    paragraphs: [
      'Mute works from inside the nose. Soft stents sit inside the nostrils and hold the nasal valve slightly more open, which is the same job an external strip does, but without adhesive across the skin. That makes it a different choice for anyone whose skin reacts to adhesive strips, and a different feel for anyone who dislikes something inside the nostril. It can feel unusual inside the nose at first.',
      'Sizing is the main buying decision. The shop button opens the small 3-pack on Amazon UK, which was £19.99 and in stock on 30 November 2026. If small feels wrong, Rhinomed also sells a starter pack with more than one size, so check which pack the listing shows before you pay.',
      'Mute is reusable for months, according to the listing notes on this site, so it needs regular cleaning: rinse it after each use and do not share it. Rhinomed says its trials measured about 38% more nasal airflow. That figure is the manufacturer’s, not a measurement we made.',
      'Compared with [Breathe Right Clear](/reviews/breathe-right-clear) at £8.98 for 20 single-use strips, Mute costs more up front but is not thrown away each morning. Which is cheaper over time depends on how often you use either, and this site has not tested how long a Mute lasts in practice.',
      'Fit is worth thinking about before size. Because the stents sit inside the nostrils, anyone with a sore nose, recent nasal surgery, frequent nosebleeds or a known structural blockage should ask a GP or pharmacist first. If you find the feel of something inside the nose uncomfortable, an external strip such as Breathe Right Clear avoids that, although it puts adhesive on the skin instead.',
      'Cleaning is part of owning a reusable dilator. The care steps on this page say to rinse it after each use and not to share it, so plan to keep it somewhere clean and dry between nights rather than loose in a bag. If you travel, a small case keeps it separate from other toiletries. Check the listing or packaging for any stated replacement interval, because this site has not tested how long a Mute lasts in use.',
      'Mute is sometimes considered by people who snore because the nose feels narrow, and by people who want nasal support without a strip on the face. The NHS snoring page lists nasal strips or dilators among everyday options where the nose is the narrow point, and this site’s [comparison of mouth tape and nasal strips](/blog/mouth-tape-vs-nasal-strips-for-snoring) sets out the two as listings. A dilator does not diagnose or treat sleep apnoea: loud snoring with gasping, breathing pauses or daytime sleepiness needs a GP assessment.',
    ],
    checksHeading: 'Before you order Mute',
    checks: [
      'Check the size: the linked pack is the small 3-pack, and a multi-size starter pack exists.',
      'Insert gently into each nostril until secure but comfortable.',
      'Rinse after each use and keep it for one person only.',
      'If you have nasal pain, frequent nosebleeds, or a structural blockage, ask a GP or pharmacist before using an internal dilator.',
      'Confirm the current price and seller on the Amazon UK listing, and check the returns line before ordering.',
    ],
  },
  zzztape: {
    heading: 'ZzzTape: ordering a brand-direct strip from the UK',
    paragraphs: [
      'ZzzTape is the only mouth-tape listing on this site with no Amazon UK page found, so the buying checks are mostly about the order itself. The button goes to zzztape.com with no affiliate code, and this site has no dated checkout price in pounds on file. Before paying, note the price shown at checkout, the delivery charge to a UK address, any import charges the checkout adds, and the delivery estimate.',
      'The design is the second check. This page uses a shared placeholder photo that may show a different brand, so rely on the pictures and description on ZzzTape’s own site. Confirm the strip width, whether the strip is a solid seal or has a vent, how many strips are in a pack, and whether the adhesive is described as acrylic or silicone-based. Those details decide whether it suits you better than an open-centre frame such as [MyoTape](/reviews/mytape) or a vented strip.',
      'Returns are harder to judge for a brand-direct order than for an Amazon UK listing, because the returns address and who pays return postage may be outside the UK. Read the returns and refund terms on zzztape.com before ordering, and keep the order confirmation. If you would rather have UK-dispatched stock and Amazon UK returns, the [mouth tape hub](/mouth-tape) lists the strips sold on Amazon UK with dated prices.',
      'Also check whether the terms treat opened strips differently from unopened ones. None of this changes the safety basics: do not seal your lips if your nose is blocked, do not use tape if you cannot remove it yourself, and speak to a GP about heavy snoring, gasping or breathing pauses. The [mouth taping benefits and risks](/blog/mouth-taping-benefits-risks) guide explains how to weigh claims before buying any strip.',
    ],
    checksHeading: 'Before you order ZzzTape',
    checks: [
      'Note the checkout price, UK delivery charge, any import charges and the delivery estimate on zzztape.com.',
      'Confirm the strip width, cut (solid or vented), pack count and adhesive type from the brand’s own pictures and description.',
      'Read the returns terms, including where returns go and who pays return postage.',
      'Compare with UK-dispatched strips on the mouth tape hub if local returns matter to you.',
      'Patch-test the adhesive on daytime skin first, and do not use any strip if your nose is blocked.',
    ],
  },
  'silentnight-adjustable-pillow': {
    heading: 'Silentnight adjustable pillow: changing the loft, pack size and washing',
    paragraphs: [
      'This pillow is the one on this site whose height you can change. It uses shredded memory foam inside a zip, so you add or remove fill until the height suits you. Silentnight says a hollowfibre layer and mesh sides sit around that foam. The listing does not publish a loft in centimetres, so the zip is how you find a height rather than choosing one from a spec.',
      'Side sleepers mostly need a pillow that fills the gap between the shoulder and the head. A simple check from the listing notes: lie on your side and see that your nose is roughly level with the middle of your chest, not tipped up or down, then adjust the fill.',
      'Pack size changes the price. The button opens the 2-pack (ASIN B0DK78ZGZS, model 589963GE), which was £38.24 against a list price of £44.99 on 30 November 2026, sold by Branded_Bedding. The single-pillow listing (B0DJW5XZSR, same model) was £23.18 against £25.00 that day, sold by Amazon. If you only need one pillow, compare the single listing.',
      'The cover is removable and the listing says it can be machine washed, which is easier care than the wipe-clean Slumberdown pillow. Shopper comments on the listing disagree about whether it stays high enough, and we have not measured the loft or slept on it. If it goes flat, add fill back or replace it.',
    ],
    checksHeading: 'Before you order the adjustable Silentnight pillow',
    checks: [
      'Decide between the 2-pack and the single-pillow listing before paying.',
      'Check who sells and dispatches the pack you choose.',
      'Keep any removed shredded foam in a bag in case you want the pillow higher later.',
      'Wash the removable cover as the label says, and use a pillowcase.',
    ],
  },
  'silentnight-ultragel-pillow': {
    heading: 'Silentnight Ultragel Premier: fixed height, firmness wording and the guarantee',
    paragraphs: [
      'The Ultragel Premier (model 430388GE) has a gel-foam core surrounded by hollowfibre, in a knitted cover with mesh sides. Unlike the adjustable Silentnight pillow, the height is fixed, and the listing does not state a height in centimetres. If a pillow is too high or too low for you, you cannot change this one.',
      'Silentnight says the open-cell core is five times more breathable than standard memory foam and that it keeps its shape instead of going flat. That breathability figure is the manufacturer’s, not a test we ran. Shopper comments disagree on how cool and how hard it feels.',
      'Firmness is described two ways on the same page: the product title says firm support, while Amazon’s firmness field says Medium. The listing names side and back sleepers and a 2-year guarantee.',
      'On 30 November 2026 the single pillow was £25.41, against a list price of £28.98, in stock, sold by Branded_Bedding. The listing does not say the foam core is machine-washable, so use a pillowcase and follow the care label. If your neck bends upward on it, the notes on this site suggest trying the [adjustable Silentnight](/reviews/silentnight-adjustable-pillow) instead.',
    ],
    checksHeading: 'Before you order the Ultragel Premier',
    checks: [
      'Accept that the height is fixed, or choose an adjustable pillow if you are unsure of your loft.',
      'Read both the title and the firmness field, because they use different words.',
      'Check the 2-year guarantee terms with the seller.',
      'Replace it if the core collapses and your head starts to drop toward the mattress.',
    ],
  },
  'slumberdown-memory-foam-pillow': {
    heading: 'Slumberdown Memory Foam Plus 2-pack: size conflict, fill and care',
    paragraphs: [
      'Slumberdown’s Memory Foam Plus puts a memory-foam wrap around what the brand calls Cloud Cluster hollowfibre. The listing says the foam is there to mould around the neck while the fibre keeps the feel softer, which makes it firmer than fibre alone. It is marketed for back and side sleeping.',
      'The size is the thing to check. The title and the dimensions field say 38 × 64 cm, but the description on the same page says L74, W48 cm. Those are different pillows, so confirm the size in the menu before you order, especially if you use larger pillowcases.',
      'Care is wipe clean only, so a washable protector is the practical way to keep it clean. The title says the pillows are UK-made and non-allergenic, with a 2-year guarantee in the bullet points.',
      'It is sold as a pair. On 30 November 2026 the 2-pack was £27.11 and in stock; the page priced that at £13.56 a pillow and showed 15% savings. Amazon showed 4.1 out of 5 from 936 ratings. We have not measured how high it stays after a night. A cheaper pair is not a reason to keep a pillow that lets your head drop.',
    ],
    checksHeading: 'Before you order the Slumberdown 2-pack',
    checks: [
      'Match the size in the menu to your pillowcases, because the page gives two sizes.',
      'Buy or use a washable protector, since the pillow is wipe clean only.',
      'Check that you want two pillows; this listing is a pair.',
      'On your side, your head should stay level with your spine.',
    ],
  },
  'silentnight-45-tog-duvet': {
    heading: 'Silentnight Summer Breeze 4.5 tog: warm rooms, size and care',
    paragraphs: [
      'The Summer Breeze is the lightest of the three Silentnight double duvets on this site. Silentnight’s bullets call the filling lightweight and breathable, say the cover is moisture-wicking, and say 4.5 tog is for summer and for people who overheat. Those are Silentnight’s words. Which? puts summer duvets at 1 to 4 tog, so 4.5 is slightly warmer than that band.',
      'The title and the selected size are Double, and the measurements field says 2 × 2 metres. The listing is the duvet, not the cover, so put it in a duvet cover. The material fields say microfibre and hollowfibre.',
      'The bullets say it is hypoallergenic because it “does not include any contents likely to cause allergies.” That is not an Allergy UK mark. The care field says machine wash but does not give a temperature, and the listing does not state a guarantee.',
      'On 30 November 2026 the buy box was £20.99 and in stock, against a list price of £24.99. Amazon showed 4.6 out of 5 from 12,204 ratings. The age field says Adult, Youth, Kid, but baby sleep bags use a different tog scale, so see the Lullaby Trust and NHS Start for Life rather than this listing. If you wake cold under it, it is too light; see [what tog duvet do I need](/blog/what-tog-duvet).',
    ],
    checksHeading: 'Before you order the 4.5 tog duvet',
    checks: [
      'Confirm the size menu still says Double.',
      'Check the care label for the wash temperature, since the Amazon page does not give one.',
      'Use it when the room is warm or you already throw a heavier duvet off.',
      'Do not use an adult duvet tog chart for a baby.',
    ],
  },
  'silentnight-105-tog-duvet': {
    heading: 'Silentnight Deep Sleep 10.5 tog: guarantee wording, seller changes and warmth',
    paragraphs: [
      'The Deep Sleep 10.5 tog double (model 444736GE) is titled as 200 × 200 cm. Silentnight’s bullet says 10.5 tog is ideal all year, but Amazon’s seasons field says Spring and the warmth field says Heavyweight. Which? puts 10.5 at the cool end of a winter duvet, so a cold room can leave you chilly.',
      'The guarantee is written two ways. The bullets promise a 5-year manufacturer’s guarantee, while the details table says “Two-year warranty from the date of purchase against defects in materials and workmanship.” Read both before you rely on either. The product description says machine washable at 40°C.',
      'This listing changed seller and price more than once. On 30 November 2026 the buy box was £26.59, sold by Amazon. On 5 December 2026 there was no featured offer. On 12 December 2026 a buy box was back at £17.99, with only 8 left, sold by NEEHAM LTD. On 19 December 2026 the buy box was £23.99, in stock, sold by Branded_Bedding. Check the current seller and price rather than an older figure.',
      'The bullets also say the filling is generous, it is made in the UK, and it is hypoallergenic in the sense that it does not include known allergy-causing contents. The filling is hollowfibre in a microfibre cover. This is an adult duvet; baby sleep-bag togs are a different scale.',
    ],
    checksHeading: 'Before you order the 10.5 tog duvet',
    checks: [
      'Check the size menu still says Double, 200 × 200 cm.',
      'Note the seller on the day, because it changed between checks.',
      'Keep your proof of purchase in case you need the guarantee.',
      'If you wake hot, step down to the 4.5 tog; if you wake cold after the heating goes off, step up to 13.5.',
    ],
  },
  'silentnight-135-tog-duvet': {
    heading: 'Silentnight Deep Sleep 13.5 tog: winter warmth, washing and guarantee lines',
    paragraphs: [
      'The Deep Sleep 13.5 tog double (model 444767GE) is the warmest of the three Silentnight double duvets on this site. The bullets say 13.5 tog is ideal for winter, and the seasons field says Winter while the warmth field says Heavyweight, which matches the bullet better than the 10.5 tog page does.',
      'As on the 10.5 tog listing, the guarantee is written two ways: the bullets say there is a 5-year manufacturer’s guarantee, and the details table says a two-year warranty against defects in materials and workmanship. The product description says machine washable at 40°C, although the how-to notes on this site say to wash only as the label allows.',
      'The filling fields say hollowfibre and microfibre. The bullets say the duvet is made in the UK and machine washable. Hypoallergenic, on this listing, means Silentnight says it does not include contents likely to cause allergies.',
      'On 30 November 2026 it was in stock at £25.98 and the title still said Double. Amazon showed 4.7 out of 5 from 2,690 ratings. If you wake sweaty in a room that stays around 16 to 18°C, this is too much insulation and the 10.5 tog is the step down. Do not put this over a baby.',
    ],
    checksHeading: 'Before you order the 13.5 tog duvet',
    checks: [
      'Confirm Double is still the size in the menu, and use a cover.',
      'Think about your bedroom temperature in winter, not just the season.',
      'Read both guarantee lines on the listing.',
      'Feeling the cold every night with shivering, confusion or illness is a reason to talk to a clinician, not just to buy a higher tog.',
    ],
  },
  'apigenin-50mg': {
    heading: 'Time Health Apigenin 50mg: what the capsule is, cost and checks',
    paragraphs: [
      'Apigenin is a plant flavonoid naturally present in small amounts in chamomile, parsley and celery. A 50mg capsule is a concentrated, isolated compound rather than a mild evening herbal drink such as chamomile tea. Podcast interest has made 50mg apigenin capsules popular among UK supplement shoppers.',
      'The evidence is the weak point. Dedicated human sleep trials on isolated apigenin capsules are far sparser than for standard behavioural sleep fixes, and apigenin is sold as a UK food supplement, not a licensed sleep medicine. SleepBetterHub has not lab-tested Time Health’s capsules and does not treat apigenin as a proven sleep aid.',
      'It is also the priciest upfront bottle of the three supplement listings on this site. On 30 November 2026 the 120-capsule pot (ASIN B0C3J54NZJ) was £18.26, against a list price of £21.49, compared with EVO Magnesium Glycinate at £7.60 for 120 capsules and Nature’s Best L-Theanine at £11.00 for 60 capsules.',
      'Flavonoids can interact with how the body processes certain prescription drugs, so ask a GP or pharmacist first, especially if you take medicines, are pregnant, trying to conceive, or breastfeeding. On delivery, verify the 50mg per-capsule label and the full excipients list.',
    ],
    checksHeading: 'Before you buy apigenin',
    checks: [
      'Check the label says 50mg apigenin per capsule and read the other ingredients.',
      'Ask a pharmacist about interactions with any prescription medicine.',
      'Do not start several new supplements at the same time.',
      'If sleep trouble lasts for months, speak to your GP rather than adding supplements.',
    ],
  },
  'l-theanine-200mg': {
    heading: 'Nature’s Best L-Theanine 200mg: standalone amino acid, pot size and checks',
    paragraphs: [
      'L-theanine is an amino acid naturally found in green tea leaves. Nature’s Best sells it as a standalone 200mg capsule without bundled caffeine, melatonin or herbal extracts, so buyers can see the exact milligram amount rather than guessing inside a proprietary “sleep blend”. Unlike magnesium, which is an essential dietary mineral, L-theanine has no NHS daily requirement.',
      'Sleep Foundation’s review, checked on 30 November 2026, notes that human sleep research on L-theanine is still emerging and advises speaking to a healthcare professional before using it for sleep. It is not a treatment for insomnia; NHS guidance points to sleep habits and GP-referred CBT-I for persistent sleep problems.',
      'The pot is smaller than the other two supplement listings here. On 30 November 2026 the 60-capsule pot (ASIN B0FVGC5GX4) was £11.00, against a list price of £13.75, in stock. That is about 18p a capsule, compared with 120-capsule pots of Time Health Apigenin at £18.26 and EVO Magnesium Glycinate at £7.60.',
      'Speak to a pharmacist or GP before use if you take blood-pressure medication, sedatives or stimulants, or if you are pregnant or breastfeeding, and do not combine multiple calming supplements without professional review. Check the bottle label on arrival for 200mg L-theanine per capsule and any allergen notices, and follow only the manufacturer’s stated daily limit.',
    ],
    checksHeading: 'Before you buy L-theanine',
    checks: [
      'Confirm the label says 200mg L-theanine per capsule.',
      'Compare cost per capsule, because this pot holds 60 rather than 120.',
      'Ask a pharmacist if you take blood-pressure, anxiety or sleep medicines.',
      'The product photo on this page is shared with the magnesium page and is not a confirmed photo of this product; read the listing itself.',
    ],
  },

  // Wave 6 (22 Dec 2026): unindexed product notes with thin depth.
  'eight-sleep-blanket': {
    heading: 'Eight Sleep Blanket: what the passive top layer is, and what to check before ordering',
    paragraphs: [
      'Start with the word “passive”. On this site’s notes, the Blanket is a breathable textile that lies on top of the bed. The water circuit that heats and cools sits in the Pod Cover, with the Hub beside the bed. Buying the Blanket on its own therefore does not give you a temperature-controlled bed, and it does not turn an ordinary mattress into a Pod. If you do not own a Pod and the goal is simply a cooler bed in summer, the [hot sleepers guide](/blog/hot-sleepers-temperature-solutions) starts with the room and the duvet tog instead.',
      'The listed price is £799, and this site has no dated re-check of that figure on file. That is roughly the price of several years of ordinary UK duvets. For comparison, the Silentnight [4.5 tog Summer Breeze double](/reviews/silentnight-45-tog-duvet) was £20.99 on 30 November 2026, and its bullets call the filling lightweight and breathable for summer. A low-tog duvet is a passive layer too, so the Blanket has to justify its price on fit with the Pod setup, not on cooling it produces itself.',
      'Sizing is the practical check. The “How to Use” steps on this page say to compare UK Double, King and Super King dimensions with Eight Sleep’s size chart so the overhang suits your bed. UK and US bed names do not always describe the same width, so a US review of the Blanket is not a reliable guide to which UK size you need. Check the chart on Eight Sleep’s UK page for the size you select.',
      'Care and returns are also best confirmed at the source. The safety note on this page says to confirm the exact fabric composition and washing instructions on Eight Sleep’s UK page, and the cons list records that no hands-on wash test is on file here. Before paying, read the care label details, the returns window and the delivery terms shown at checkout on the brand’s UK store, and keep the order confirmation.',
      'If you are weighing up the other add-ons at the same time, the [Eight Sleep accessory guide](/guides/eight-sleep-f1) sets out the Cover, Base, Blanket and Pillow Cover side by side, and says which of them depend on the Pod. The [Eight Sleep Base notes](/reviews/eight-sleep-base) cover the bed base, and the [Pillow Cover notes](/reviews/eight-sleep-pillow-cover) cover the head-and-neck layer.',
    ],
    checksHeading: 'Before you order the Eight Sleep Blanket',
    checks: [
      'Confirm you already have, or are buying, the Pod Cover the Blanket is designed to pair with.',
      'Match the UK bed size you select to Eight Sleep’s UK size chart, not to a US review.',
      'Read the fabric composition, care label and returns terms on Eight Sleep’s UK page.',
      'Compare the £799 listed price with a low-tog breathable duvet if you do not own a Pod.',
      'Remember this is adult bedding. Do not use adult tog or bedding advice for a baby.',
    ],
  },
  'oura-ring-gen3': {
    heading: 'Oura Ring Gen3 sizing kit: what arrives, sizing, membership and tracker limits',
    paragraphs: [
      'The first thing to know is what the button sells. It opens the Gen3 sizing kit (ASIN B0CSRF8JG7), which was £4.23 and in stock on Amazon UK on 19 December 2026, against a £10.00 list price. The style name on that page said “Old kit”. The kit is a way to find a size before ordering a ring. It is not a ring, it does not track sleep, and the £4.23 figure is not a ring price.',
      'The older ring URL on this page (ASIN B0CSRFCBJH) opened Heritage silver size 6 on 30 November 2026, at a £191.74 total. By 12 December 2026 the same URL opened Heritage silver size 9, the page’s own ASIN was B0CSRLTZGL, and it said currently unavailable. That is why this page no longer quotes the size-6 total as a price you can pay. If you want a ring, check Oura’s own store or the live Amazon listing for the size and finish you want, rather than assuming an old link still works.',
      'Sizing is where people go wrong. The kit title says it measures sizes 6 to 13 for Heritage and Horizon rings, and that Oura sizes are unique to Oura. A high-street ring size, or a size from another brand’s smart ring, is therefore not a safe substitute. Oura’s ring page tells you to size first, and this page repeats that advice.',
      'Cost does not stop at the ring. This page records that membership on the ring listing is £5.99 a month after a free first month, so budget for that recurring cost when you compare trackers. Check on Oura’s current pages what the app shows without a membership before you commit, because terms can change.',
      'A ring is also a measurement tool, not a diagnosis. The [sleep trackers guide](/blog/sleep-trackers-what-they-mean) explains what consumer trackers estimate and what they cannot tell you. If checking a score each morning is making bedtime more stressful, the [sleep anxiety page](/blog/sleep-anxiety-remedies) covers that pattern, sometimes called orthosomnia. The safety notes on this page say it is not a medical device.',
    ],
    checksHeading: 'Before you order an Oura ring or sizing kit',
    checks: [
      'Check the listing title: the button on this page sells the sizing kit, not a ring.',
      'Size with the kit before choosing a ring size. Oura sizes are not high-street ring sizes.',
      'Add the £5.99 monthly membership after the free first month to the total cost.',
      'Do not rely on the old size-6 price. That URL later opened an unavailable size 9.',
      'Treat tracker readings as estimates, not as a medical result.',
    ],
  },
  'magnesium-glycinate-sleep': {
    heading: 'EVO Nutrition Magnesium Glycinate: reading the label, elemental amounts and UK pharmacy checks',
    paragraphs: [
      'The number in the product name is the one most likely to mislead. The listing is titled with 1875mg, but that is the weight of the magnesium glycinate compound. This page records 375mg as the stated amount per two-capsule serving, and that is the figure to compare with NHS guidance. If a different bottle headlines a large compound weight, turn it over and look for the elemental magnesium line in the nutrition table.',
      'Put 375mg next to the NHS figures. The NHS vitamins and minerals page says adults aged 19 to 64 need 300mg a day (men) or 270mg a day (women), and that you should be able to get all the magnesium you need from a varied diet. It also says taking more than 400mg for a short time can cause diarrhoea. A 375mg serving is close to that 400mg line, so a multivitamin, an electrolyte drink or a fortified food that also contains magnesium can push the daily total over it. Add them up before you start.',
      'Kidney health matters here. People whose kidneys do not work well may not clear extra magnesium normally, which is one reason the “who should skip it” notes on this page say to speak to a GP or pharmacist first if you have a kidney condition. The same applies if you take prescription medicines, because magnesium can affect how some medicines are absorbed. A pharmacist can check the timing for you.',
      'On price, the Amazon UK buy box was £7.60 for 120 capsules on 30 November 2026, against a list price of £8.95. At two capsules a day, 120 capsules is 60 days of the stated serving. That is a cost calculation only, not a suggested course. Check the capsule count and the serving on the pack you receive, because listings can change.',
      'Finally, keep the purpose clear. The [supplements overview](/blog/sleep-supplements-stack-2026) explains that this site does not treat magnesium, L-theanine or apigenin as a treatment for insomnia, and it does not recommend taking them together. The NHS points people with ongoing sleep problems towards sleep habits and, where needed, a GP. If you are in the United States, the label rules and daily reference amounts differ from the UK ones used here.',
    ],
    checksHeading: 'Before you buy magnesium glycinate',
    checks: [
      'Find the elemental magnesium per serving on the back label, not the compound weight in the title.',
      'Add up magnesium from any multivitamin or other supplement you already take.',
      'Ask a GP or pharmacist first if you have kidney problems or take prescription medicines.',
      'Stop and ask a pharmacist if loose stools or stomach upset occur.',
      'Do not use a supplement as a treatment for insomnia. Speak to a GP if sleep problems last.',
    ],
  },
  sayless: {
    heading: 'SayLess Night Lips: working out the UK landed cost and what the brand-site order involves',
    paragraphs: [
      'SayLess is the only listing on this site priced in US dollars, so the first UK question is what the order costs once it reaches a UK address, not the headline figure. The page shows “from $26.95 / 30”, and “from” means the checkout may offer more than one pack or option. Write down the pack you chose, the dollar total at checkout, the delivery charge to the UK, any import or customs charge shown, and the card’s exchange rate and foreign-transaction fee if your bank adds one. Divide that landed total by the number of strips to compare it fairly with a UK-stocked strip.',
      'For a rough comparison, the Amazon UK strips on this site had dated prices in pounds: [Hostage Tape](/reviews/hostage-tape) at £12.90 for 30 and [MyoTape](/reviews/mytape) at £14.99 for 30 nights, both checked earlier in December 2026 and both changeable. This site has no dated SayLess checkout total in pounds on file, so it does not say which is cheaper. The comparison only makes sense once you have the SayLess landed total in front of you.',
      'The second check is the order itself. The shop button goes to getsayless.com with no affiliate code, and there is no Amazon UK storefront, so Amazon’s UK returns process does not apply. Before paying, read the delivery estimate to the UK, the returns address, who pays return postage, and whether opened packs are treated differently from unopened ones. Keep the order confirmation and a screenshot of the checkout total.',
      'The third check is the strip. This page uses a shared photo that may not show SayLess, so rely on the pictures on the brand’s own site. Confirm the strip size, whether it is a solid strip or has a vent or opening, the adhesive description, and the pack count. The listing is aimed at clean-shaven or lightly stubbled sleepers, so anyone with a beard should read the dedicated options first, such as the [MyoTape Beard pack](/reviews/mytape) or the notes on [Hostage Tape](/reviews/hostage-tape).',
      'None of this changes the safety basics. Only consider any mouth strip if you can breathe comfortably through your nose while awake, do not use one if your nose is blocked, and speak to a GP about loud snoring with gasping, breathing pauses or daytime sleepiness. The [mouth tape hub](/mouth-tape) compares the strips sold on Amazon UK, and [mouth tape vs nasal strips](/blog/mouth-tape-vs-nasal-strips-for-snoring) covers the non-tape option if the nose is the narrow point.',
    ],
    checksHeading: 'Before you order SayLess from the UK',
    checks: [
      'Note which pack the “from $26.95” price refers to and the full dollar total at checkout.',
      'Add UK delivery, any import charges and any card foreign-exchange fee to get the landed cost in pounds.',
      'Read the delivery estimate, returns address and return-postage terms on getsayless.com.',
      'Confirm strip size, cut, adhesive and pack count from the brand’s own pictures.',
      'If you have a beard or heavy stubble, look at a strip pitched for facial hair instead.',
      'Patch-test the adhesive on daytime skin first, and skip any strip if your nose is blocked.',
    ],
  },
  mytape: {
    heading: 'MyoTape: choosing between the Medium sensitive-skin pack and the Beard pack on Amazon UK',
    paragraphs: [
      'MyoTape is sold as a frame that sits around the lips rather than a strip across them, so the buying decision is mostly about which pack and size the listing shows. The shop button on this page opens the Medium sensitive-skin pack (B0G54CZM1F). On 19 December 2026 that page showed £14.99 and said temporarily out of stock, as it had on 5 December. The separate Beard pack (B0G54DFVX7) was £14.99 and in stock on 19 December, and the button does not switch to it for you.',
      'If the Medium pack is still out of stock, you have three choices: wait for it to return, open the Beard pack listing yourself if you have facial hair, or compare another shape on the [mouth tape hub](/mouth-tape). Do not assume a different size or version is the same product; check the title, size and pack count on whichever page you open.',
      'Facial hair changes which pack fits the design. Shopper comments on the Medium sensitive-skin listing flag weak hold on stubble, and Oxygen Advantage sells the Beard pack as a separate product. That is listing and shopper information, not a hold test by this site. If you are clean-shaven but your skin reacts easily, the sensitive-skin version is the one the listing pitches for you, and a daytime patch test on the skin around the mouth is still sensible.',
      'Size matters because the frame uses light elastic tension around the mouth. The safety notes on this page say to choose the correct size so the elastic does not pull uncomfortably on facial skin. If you are between sizes, read Oxygen Advantage’s own size guidance on the listing before ordering, and check the returns line on Amazon UK.',
      'The open centre is sometimes described as reassuring because you can still open your mouth. It does not change who should avoid mouth-closure products: anyone who cannot breathe comfortably through their nose while awake, anyone with a blocked nose, and anyone using CPAP without advice from their clinic. If the nose is the narrow point, the [nasal strips and dilators category](/categories/nasal) and [mouth tape vs nasal strips](/blog/mouth-tape-vs-nasal-strips-for-snoring) set out the non-tape options. The side-sleeper notes on [mouth tape for side sleepers](/blog/mouth-tape-side-sleepers) explain why a listing might mention sleep position.',
    ],
    checksHeading: 'Before you order MyoTape',
    checks: [
      'Check whether the Medium sensitive-skin pack (B0G54CZM1F) is in stock, because the button opens that pack.',
      'If you have a beard or stubble, open the Beard pack (B0G54DFVX7) yourself and confirm its price and stock.',
      'Confirm the size, pack count and seller on the Amazon UK page you are buying from.',
      'Read the returns line in case the size or feel is wrong.',
      'Patch-test on daytime skin, and do not use any mouth-closure product if your nose is blocked.',
    ],
  },
  'silentnight-waterproof-protector': {
    heading: 'Silentnight Waterproof protector: skirt depth, membrane care and what “Waterproof” covers',
    paragraphs: [
      'This is the only one of the three Silentnight double protectors on this site whose water-resistance field says “Waterproof”, which is why it is the one to compare when spills, leaks or night sweats reaching the mattress are the main worry. A protector sits under the fitted sheet and does not change how firm the mattress is. If comfort is the problem, a [mattress topper](/blog/best-mattress-topper-uk) is a different product.',
      'Fit is the next check. The listing describes a 30cm fitted skirt, and the safety notes on this page say to check the skirt against deep pillow-top mattresses over 30cm so the corners do not ping off. Measure the depth of your mattress, including any topper already on it, because a topper adds to the depth the skirt has to cover. Confirm the title still says UK Double (135 × 190cm) and 1 Pack.',
      'Care decides how long a waterproof backing lasts. The notes on this page say to wash cool to warm as the care tag shows, avoid fabric conditioner, bleach and high-heat tumble drying, and line-dry away from direct radiator heat. Read the sewn-in label when it arrives, because care instructions can differ between versions of a listing.',
      'Waterproof backings can feel warmer and can rustle more than an unbacked cotton protector, as the cons on this page note. This site has not measured either. A breathable cotton fitted sheet on top and a bedroom kept around the 16–18°C that The Sleep Charity suggests are the usual comfort steps if you sleep warm. If warmth matters more to you than spill protection, compare the quilted [Supersoft protector](/reviews/silentnight-supersoft-protector), remembering that its specification field says Water-Resistant.',
      'On price, the Amazon UK buy box was £16.99 on 12 December 2026, against a list price of £26.99, and the page said in stock. That is a dated reading, not a current price. The wider comparison of protector types, sizes and care is in [best mattress protector UK](/blog/best-mattress-protector-uk), and the category page for [mattresses and bedding](/categories/mattresses) lists the other bedding notes.',
    ],
    checksHeading: 'Before you order the Silentnight Waterproof protector',
    checks: [
      'Confirm the water-resistance field still says Waterproof on the live listing.',
      'Measure mattress depth, including any topper, against the 30cm fitted skirt.',
      'Confirm UK Double 135 × 190cm and 1 Pack in the title.',
      'Read the care label: avoid fabric conditioner, bleach, high heat and radiator drying.',
      'Check the current price, seller and returns line on Amazon UK.',
    ],
  },
  'silentnight-supersoft-protector': {
    heading: 'Silentnight Supersoft protector: the waterproof title, the water-resistant field and the quilted surface',
    paragraphs: [
      'The main thing to settle before buying this protector is what it actually protects against. On the 12 December 2026 check, the Amazon title called it waterproof, while the Special Feature field said Water-Resistant. Those words are not the same, and the listing does not explain the difference. If you need reliable protection from full liquid spills, check the backing description and Q&A on the live listing, or compare the [Silentnight Waterproof protector](/reviews/silentnight-waterproof-protector), whose field says Waterproof.',
      'What this listing does pitch clearly is feel. It is described as a luxury quilted double with an extra-deep fitted skirt, aimed at a softer, cushioned microfibre surface under the sheet. That makes it a comfort-led protector rather than a barrier-led one. It is still a thin protective layer, not a topper: if you want the bed to feel noticeably softer or deeper, read [best mattress topper UK](/blog/best-mattress-topper-uk) instead.',
      'The extra-deep skirt is useful for thicker mattresses or a mattress with a topper, but check the skirt depth stated on the live listing against your own mattress depth. A skirt that is too shallow can pull off the corners; one that is much deeper than needed can bunch under the fitted sheet.',
      'Warmth is worth a thought for hot sleepers. A quilted synthetic layer plus any moisture-resistant backing can hold more warmth than a thin cotton protector, which is why the notes on this page suggest a breathable cotton fitted sheet or a lower-tog duvet if you sleep warm. See [what tog duvet do I need](/blog/what-tog-duvet) for the tog choice. This site has not measured the temperature of any protector.',
      'On price, the Amazon UK buy box was £18.99 on 12 December 2026 and the page said in stock, sold by Branded_Bedding, with no separate list price shown. That made it the most expensive of the three Silentnight double protectors on this site on that date. The title also says packing may vary. Compare all three in [best mattress protector UK](/blog/best-mattress-protector-uk).',
    ],
    checksHeading: 'Before you order the Silentnight Supersoft protector',
    checks: [
      'Read both the title and the Special Feature field, and check the backing if spill protection matters.',
      'Check the extra-deep skirt depth on the live listing against your mattress, including any topper.',
      'Confirm the seller and that the title still says Double.',
      'If you sleep warm, plan for a breathable sheet and check your duvet tog.',
      'Check the current price and returns line on Amazon UK.',
    ],
  },
  'silentnight-anti-allergy-protector': {
    heading: 'Silentnight Anti-Allergy protector: straps, the 40°C wash and what it does not replace',
    paragraphs: [
      'The word “anti-allergy” in a protector title is easy to over-read. This listing highlights anti-allergy fibres and mentions the British Allergy Foundation in the brand’s copy, but it is a hollowfibre pad held on with straps, not a sealed cover. For someone with a diagnosed dust-mite allergy, the comparison that matters is with a fully zipped, breathable mattress encasement, and that is a question to raise with a GP, pharmacist or allergy clinic rather than settle from a product title.',
      'Two listing details explain why. The care line says to wash at 40°C, which is below the 60°C wash usually cited for killing house dust mites. And the corner straps cover the top sleeping surface only, leaving the sides of the mattress open, unlike a zipped encasement. Follow the 40°C line on the pack rather than washing hotter than the label allows.',
      'The straps are also the fitting difference. Four elastic corner straps hook under the mattress corners, so you do not have to lift the whole mattress to fit a deep skirt, which can help on a heavy bed. Make sure all four are secure so the pad stays flat. The title says straps, but the notes on this page mention a fitted-skirt variant in the bullets, so confirm which version the listing you are buying actually is.',
      'On water, Amazon’s field says Water Repellent. That means light splashes may bead, not that it stops a soaked-through spill. If protecting the mattress from liquid is the priority, the [Silentnight Waterproof protector](/reviews/silentnight-waterproof-protector) is the one whose field says Waterproof.',
      'On price, the Amazon UK buy box was £14.99 on 12 December 2026 and the page said in stock, sold by Amazon. That was the lowest of the three Silentnight double protectors on this site on that date. Prices change. The comparison of protector types and allergy claims is in [best mattress protector UK](/blog/best-mattress-protector-uk), and the other bedding notes are on [mattresses and bedding](/categories/mattresses).',
    ],
    checksHeading: 'Before you order the Silentnight Anti-Allergy protector',
    checks: [
      'Decide whether you need an everyday protector or a zipped allergy encasement; ask a clinician if allergy is diagnosed.',
      'Confirm the listing is the straps version and UK Double 135 × 190cm.',
      'Follow the 40°C wash line on the care label.',
      'Remember the field says Water Repellent, not Waterproof.',
      'Check the current price, seller and returns line on Amazon UK.',
    ],
  },
};
