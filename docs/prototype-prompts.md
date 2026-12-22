# Prompts to build the Yuna Nails prototype

Copy these into an AI coding tool (Claude, ChatGPT, Cursor, Lovable, Bolt or v0) to rebuild the clickable prototype of the redesigned yunanails.in store, with every screen, state, interaction and change made so far.

## How to use

1. Start a new chat or project in your tool.
2. Paste **Prompt 0** first. It gives the tool all the facts and rules. Wait for its reply.
3. Then paste **Prompts 1 to 7** one at a time. After each one, open the preview and check it before moving on.
4. If your tool prefers one big prompt (Lovable, v0, Bolt), paste Prompt 0 and Prompts 1 to 7 together in a single message.
5. The Journal story text and the quiz options are in the appendices at the end. Paste them when a prompt asks for them, or attach this whole file.

Photos: until the new shoot, use plain coloured placeholder boxes, each with a small "Placeholder photo" tag. If you have the current store photos, use those instead, still tagged. Never use AI-generated photos.

---

## Prompt 0: project context (paste first)

```text
You are a senior front-end developer and UX designer. Build a clickable, first-draft UI prototype of the redesigned yunanails.in store (Yuna Nails, hand-painted press-on nails, India). It is for the team to click through on phone and desktop sizes and plan the real Shopify site from.

TECH
- Static front end only: plain HTML, CSS and vanilla JavaScript. Vite is allowed for hot reload. No frameworks, no backend, no real checkout, no Shopify.
- Starts with one command (npm run dev) on http://localhost:5173.
- Reusable components as functions that return HTML: header, footer, product card, size sheet, cart drawer, bundle selector, kit block, story card. They will later be ported to Shopify sections.
- Use relative paths everywhere (Vite base './'), so the build also works when hosted in a sub-folder.

AUDIENCE AND VOICE
- Working women aged 25–35, including women who visit salons. Traffic comes from Instagram ads opening in the Instagram in-app browser on phones.
- Voice: minimal, elegant, caring. Short, calm sentences. Numbers in rupees and minutes. Sentence case for headings and buttons. No slang.

STANDING RULES (never break)
- No popups or splash screens on load. The 10% welcome offer is an inline sign-up in the footer.
- No stickers, rotated badges, stacked sale banners, wavy text, handwritten fonts, thick outlines or shadows on store elements.
- Do not show a camera size finder or any beta measurement tool.
- Real hands first: hand photo or video before plate shots, everywhere a product appears.
- No AI-generated images. Use placeholder boxes with a small "Placeholder photo" tag.
- Never invent facts. Anything still open shows as a visible yellow tag reading "TO CONFIRM: …".
- Mobile first at 375 px, then desktop at 1440 px. No sideways scrolling at any width.
- Tap targets at least 44 px, visible focus states, labelled inputs, alt text on images.

BRAND TOKENS (define once as CSS custom properties; every component reads only these)
- --color-burgundy #3D0B0E: text, primary buttons, logo
- --color-cream #F4EAE0: page background
- --color-olive-gold #52451B: small accents, prices, links
- --color-soft-blue #B8D4E3: info surfaces only, never text
- Derive surface, line, muted text and info tones by mixing these four (color-mix).
- Headings: "Darel Rolando" when the font files arrive; until then a calm fallback serif (Iowan Old Style, Palatino, Noto Serif, Georgia). Body: Urbanist (Google Fonts or self-hosted woff2), weights 400/500/600.
- 8 px radius, 8 px spacing scale (8, 16, 24, 32, 40, 48, 64, 80), 1 px lines, no shadows.
- Wireframe mode: the same tokens set to greys, system font, grey boxes with a cross instead of photos.

BUSINESS FACTS (put in ONE file, data/facts.js, and read everywhere)
- 10 nails per set, hand-painted by Yuna's nail artists, made to order.
- Sizes XS, S, M, L. All always available.
- Dispatch in 24–48 hours. COD and UPI. COD fee Rs 99.
- Free size exchange within 48 hours.
- "Size me later": after the order, Yuna messages on WhatsApp; she sends a photo of her hand next to a coin or card; size confirmed within 24 hours; the order waits until then.
- Nail glue is in every set. Nail glue remover is a future add-on (not a product yet).
- Price range Rs 999 to Rs 2,499 a set.
- Safety notes: Don't apply on broken or infected nails. Keep nail glue away from eyes and skin. Remove by soaking in warm soapy water; never pull them off.
- OPEN (show as TO CONFIRM): application time (5 or about 2 minutes), cost per wear, number of wears, what to do between two sizes (larger or smaller), whether adhesive tabs are in the box, the free-shipping rule, size chart mm values, WhatsApp number, support email, logo files (variant 1 or 3), Darel Rolando font files.

OFFERS (put in ONE file, data/offers.js; values marked as samples where not final)
- 1 set: normal price.
- 2 sets: "Free nail glue remover" (TO CONFIRM: 2-set offer).
- 3 sets: Rs 300 saving (sample value, TO CONFIRM: 3-set saving).
- Gift progress bar thresholds: Rs 2,500 "a free gift" and Rs 3,500 "a second free gift" (samples, TO CONFIRM).
- Savings shown in rupees (TO CONFIRM: rupees or percent).
- Cart nudges: with 1 set "Add one more set, get a free nail glue remover."; with 2 sets "Add a 3rd set and save Rs {saving}."
- The old "5 sets, 25% off" offer is removed. Never show it.

SETTINGS (data/settings.js)
- kitComingSoon: true. ONE switch that changes the nail care kit page, the homepage kit slot and the cart add-on together.
- Kit name "Nail care kit", promise "Everything for salon-neat nails at home.", expected price around Rs 3,299 (TO CONFIRM; used as a sample price only so the launched state can add to the bag).
- Announcement bar text: "Hand-painted and made to order. Dispatch in 24–48 hours."

PRODUCTS (data/products.js; real names and prices from the store)
- Rouge Noir, Rs 1,499 (placeholder tint #5A1A22)
- Peach Whisper, Rs 999 (placeholder tint #F0C7B4)
- Celestial Muse, Rs 2,499 (placeholder tint #C9C3D9)
- Plus one "More designs" placeholder card tagged TO CONFIRM: rest of the catalogue.
- Shape and length per design: TO CONFIRM.

Reply with a short plan and the folder structure. Do not build yet.
```

---

## Prompt 1: setup, tokens, toolbar and screen map

```text
Build step 1.

1. Project: Vite, vanilla JS. Files: index.html (the shell and screen map), screen.html (screens render here), src/tokens.css, src/ui.css, src/site.css, src/shell.js, src/app.js, src/components/, src/screens/, data/facts.js, data/offers.js, data/settings.js, data/products.js.

2. Screens render inside a same-origin iframe (screen.html) so the Phone mode gives a true 375 px viewport. Route with the hash: #/<screen>?state=<state>. The shell and the iframe talk with postMessage; check the sender is the frame or parent window, and use '*' as the target origin when location.origin is "null" (sandboxed viewers).

3. Floating toolbar on every screen (neutral dark chrome, not brand-coloured):
   - Screen map (back to the index)
   - Current screen title and its brief section
   - Device: Phone 375 / Desktop 1440. Phone shows the screen inside a phone frame (375×812) that scales down to fit the window. Desktop uses the full width up to 1440 px.
   - Mode: Wireframe / Styled
   - Notes on/off: numbered blue pins on the screen; each opens a one-line reason for a design decision. Pins sit inside the corner of their target so they never cause sideways scrolling.
   - State: a dropdown of the current screen's states
   - When a journey is running: "Journey 2/6" with Back and Next
   - A button to collapse the toolbar
   Remember device, mode and notes in localStorage, wrapped in try/catch.

4. Screen map at "/": every screen as a card, grouped by priority (Journey start, Priority 1, Priority 2, Priority 3, Journal, System). Each card shows title, brief section, a one-line summary and the number of states. At the top, a large "Start the journey" button that walks: Instagram ad → landing page → product page → add to bag → cart drawer → GoKwik checkout placeholder. The journey counter moves to the furthest matching step when she clicks through inside the screens.

5. Every button and link must go somewhere. Dead ends show a toast: "Not in prototype yet".

6. A Design tokens screen: the four brand colours with live contrast ratios (WCAG grade), the type scale, spacing, buttons (primary, secondary, small, inactive, loading), the yellow TO CONFIRM tag, the "Placeholder photo" tag, an info note and media placeholders at 4:5, 1:1 and 9:16.

7. Helpers: confirmTag(text) renders a yellow "TO CONFIRM: …" tag; fact(key) returns a fact's value or its TO CONFIRM tag; media({label, ratio, tone, video}) renders a placeholder photo or video slot with its tag (grey box with a cross in wireframe mode).

8. Screens not built yet show a simple stub page with their title and list of states.

Check at 375 and 1440 px that nothing overflows sideways.
```

---

## Prompt 2: shared store parts (header, footer, cart, size sheet)

```text
Build the shared store components used by every page.

- Announcement bar: one quiet line from settings.
- Header: menu button (phones), "YN" monogram plus "YUNA" wordmark (TO CONFIRM logo files on the header screen), desktop nav (Shop all, Collections, Nail care kit, Custom orders, Size guide, Our story, Help), search button, bag button with an item count.
- Menu drawer (left): the same links, "Help on WhatsApp" button, Track order link.
- Search panel: opens from the top; predictive results as you type, product first, with hand thumbnails and prices; "No designs found" message.
- Footer (burgundy): "Join the Yuna list" with "New designs first, and 10% off your first order" and an inline email form (confirms inline; nothing is sent). Instagram, YouTube and WhatsApp icons. Columns: Shop (Shop all, Bestsellers, Nail care kit, Custom orders, Find your nails quiz, Journal), Help (Size guide, FAQ, Track order, Contact), Policies (Shipping, Exchanges, Privacy, Terms). Payment chips: UPI, COD, plus TO CONFIRM other payment icons.
- Optional floating WhatsApp button that always sits above the phone sticky bar and never covers it.

- Product card: hand photo first (4:5), name, shape and length (TO CONFIRM), price, at most one quiet offer line, a "Quick add" button. No "Choose options" button, no stacked badges.

- Size sheet: a bottom sheet on phones, a centred panel on desktop. Size chips XS, S, M, L with none pre-selected, a wide "Not sure? Size me later" option (shows the WhatsApp note when picked), a polite error "Please choose your size, or pick Size me later.", a collapsible size chart in mm (values TO CONFIRM) with the between-sizes line (TO CONFIRM), a "How to measure" link, and "Add to bag" (looks inactive until a size or Size me later is picked, but stays tappable and shows the error). After adding: show "Added to your bag" for about a second, then close the sheet and open the cart drawer.

- Cart drawer (right side, slides in):
  1. Gift progress bar at the top with step markers: "Rs X away from a free gift", "Gift unlocked. Rs X away from a second free gift", "All gifts unlocked". TO CONFIRM tag for thresholds.
  2. Lines: hand thumbnail, name, "Size: M" or a soft-blue flag "Size to confirm on WhatsApp", quantity − and +, price, Remove.
  3. With 2 or more sets: a free line "Nail glue remover · Free with 2 sets" (TO CONFIRM).
  4. Nudge (soft-blue note) that changes with the number of sets (1 set and 2 sets texts from offers.js).
  5. "Add to your order": nail care kit card ("Coming soon" + Notify me link, or price + Add when launched), and the glue remover once it exists.
  6. Footer: "You save Rs X" (with 3 sets), Delivery (TO CONFIRM free-shipping rule), "Cash on delivery: Rs 99 fee", and ONE checkout button "Checkout · Rs total" that opens the GoKwik placeholder. Nothing may cover the checkout button.
  Empty bag: "Your bag is empty", "Shop bestsellers" button, and the kit card.
  Quantities, savings, gift bar and nudge update live. All values come from offers.js.

- Escape closes any open drawer or sheet; tapping the dark backdrop closes it too.
```

---

## Prompt 3: Priority 1 screens (the buying path)

```text
Build these screens, phone first then desktop, each in Wireframe and Styled mode, with note pins explaining each decision. Each state is selectable from the toolbar AND reachable by clicking.

1. Instagram ad (fictional): a generic dark reel-style card, not a copy of Instagram's interface: small "YN · Yuna Nails · Sponsored" header, a 9:16 video placeholder, "Hand-painted press-ons, made to order." and a white "Shop now" button that opens the landing page.

2. Ad landing page (one scroll, three screens). States: video poster / video playing (tap the video to toggle; playing shows "Muted" and a moving progress line).
   - Hook: 4:5 hand video poster, heading "Salon nails in minutes", "Hand-painted press-ons, made to order for your size.", "From Rs 999" (read from the cheapest product, never typed), one "Shop the sets" button, trust line "Hand-painted · Made to order · Dispatch in 24–48 hours · COD available".
   - Choose: two mood tiles (moods TO CONFIRM), the 1/2/3 set offer cards, the nail care kit card.
   - Proof: three customer reel placeholders (9:16), "How to apply" in 3 steps (Prep, Glue, Press), a review slot ("A real customer review goes here" with TO CONFIRM: paste one real Judge.me review; never write a fake review), a "Safety notes" link and one "Shop the sets" button.

3. Product page. States: no size chosen (buttons inactive), tapped add without a size (polite error), size chosen, Size me later (WhatsApp note shown), 2 sets (Buy now hidden), 3 sets, glue remover add-on on.
   - Gallery opens on a hand video, then hand photo, one set on three skin tones (1:1), plate shot, unboxing. Swipe on phones with "1 / 5"; on desktop a grid with the first item full width, gallery left and buy box right (sticky).
   - Title, price, "10 hand-painted nails", shape · length TO CONFIRM, Reviews link.
   - Size chips, none pre-selected, plus "Not sure? Size me later"; a "Size chart" link opens the size sheet.
   - Bundle selector ABOVE Add to bag: 1 set / 2 sets "Free nail glue remover" / 3 sets "Save Rs 300" with the struck-through full price; small line "Savings shown in rupees" with TO CONFIRM.
   - Glue remover add-on with an on/off switch ("Hidden on the live site until the product exists", TO CONFIRM).
   - "Add to bag" (opens the cart drawer) and "Buy now" (one set only, goes to the GoKwik placeholder; hidden for 2 or 3 sets with the note "2 sets go through the bag, so the offer applies").
   - Trust line. A dashed box "Virtual try-on (the current AR app stays here)" with TO CONFIRM placement and a "Try on" button (toast).
   - Accordions: What's in the box (10 nails, nail glue, adhesive tabs TO CONFIRM), How to apply (9:16 video + steps + apply time TO CONFIRM), Removal, Safety notes, Size and fit (chart + free exchange within 48 hours), How long do they last (wears and cost per wear TO CONFIRM), When will it ship.
   - Reviews section (Judge.me slot), "Pair it with a second set" product rail.
   - Phone sticky bar at the bottom: name, price and a button that reads "Choose your size" until a size is picked, then "Add to bag". It shows whenever the main buttons are off screen.

4. Nail care kit page. States: coming soon / launched. Coming soon: kit hero, "Coming soon", promise, price hint TO CONFIRM, inline "Notify me" email form (no popup; confirms inline), "What's inside" TO CONFIRM, safety notes. Launched: price (sample, TO CONFIRM), "Add to bag", "Kit + a press-on set" bundle line TO CONFIRM. Switching the state also changes the homepage kit slot and the cart add-on.

5. Collection with quick add. States: grid / quick-add sheet open / item added. Heading "All sets", light filter chips (Colour, Shape, Sort: toast), 2-column grid on phones, 4 on desktop, standard product cards with Quick add.

6. Cart drawer screen (the drawer open over the collection). States: empty, 1 set, 2 sets, 3 sets, gift threshold reached, kit add-on coming soon, kit add-on available, a line with "Size to confirm on WhatsApp". Changing quantities updates the state in the toolbar.

7. Checkout placeholder: a plain page "GoKwik checkout opens here" with "Outside our scope. A single set from Buy now comes straight here; bundles and add-ons come through the bag.", the bag total, a "Back to the store" link, and TO CONFIRM GoKwik go-live and the Size me later flag reaching the order.

Then make the journey work end to end: ad → Shop now → landing → Shop the sets → product → pick a size → Add to bag → drawer → Checkout → placeholder.
```

---

## Prompt 4: Priority 2 and 3 screens

```text
Build these screens with notes and both modes.

Priority 2
1. Homepage, eight sections in this order: hero (hand video poster, "Salon nails, at home", From price, Shop the sets, trust line; tap to play), bestsellers (3 products + More designs card; TO CONFIRM bestseller list), nail care kit slot (follows the one switch; inline notify form while coming soon), shop by mood (4 tiles, TO CONFIRM mood categories), build your set (the 1/2/3 offer cards + "Choose your sets"), how to apply (9:16 video, 3 steps, safety notes accordion), real hands (customer reels next to a review slot), Instagram (6 square tiles, handle TO CONFIRM). Much shorter than the old 18-screen page.
2. Header and menu. States: default / menu open / search open with predictive results (pre-filled "Rou").
3. Footer page (scrolls to the footer).
4. Size sheet over the product page, chart open.
5. Size guide page: how to measure (3 steps), the chart, "Not sure? We'll size you" note with the 4 WhatsApp steps and a hand-next-to-a-coin placeholder photo and a WhatsApp button, free size exchange.

Priority 3
6. About: founder portrait placeholder, "A note from Sanprita" with TO CONFIRM founder note, "Painted by our nail artists", "Made for you" (made to order, dispatch 24–48 hours).
7. FAQ: grouped accordions (Orders and delivery, Size and fit, Wearing them). Every number comes from data/facts.js, so it can never disagree with the product page.
8. Contact: WhatsApp first (number TO CONFIRM), then email (TO CONFIRM), then a short form that confirms inline.
9. Track order: order number and phone or email, a button (toast: opens the existing tracking app), WhatsApp help.
10. 404: "This page has moved", product cards, "Back to the store".
11. Empty cart page: "Your bag is empty", bestsellers, kit teaser.
```

---

## Prompt 5: the Journal (blog)

```text
Build a modern blog called "Journal", as on the live site. Content is in Appendix A (copy it exactly; do not rewrite or invent text). Photos are placeholders tagged "Placeholder photo".

Journal page. States: all stories / one category / subscribed.
- Hero: a small soft-blue pill "Yuna Journal", heading "Notes from the studio", line "Honest notes on press-ons, nail care and shades, from Sanprita and the Yuna studio.", an inline subscribe box with the button inside the field ("Your email address" + "Subscribe"), small text "One email when a new story is out. No popups, no spam." Subscribing confirms inline.
- Featured story: large photo left, text right on desktop (stacked on phones): "Featured story", category · date · read time, title, summary, "By Sanprita", "Read the story".
- "Latest stories" with category tabs that filter without reloading: All stories, Nail care, Shades and trends, Cost and value, Sustainability (TO CONFIRM: Journal categories). Underline on the active tab; tabs scroll sideways on phones.
- Story grid: 1 column phones, 2 tablet, 3 desktop. Card: photo (4:3), category · date, title (serif), summary if known, "Read the story →".
- Banner (soft blue, as on the live site): "Find a design made for your fingertips." + "Shop press-on nails →" to the collection.

Story page. States: full story / contents open on phones / a story whose text is not in yet.
- Thin reading-progress bar fixed at the very top.
- Header: "← Journal", "Yuna Journal · Sustainability", title, summary, "By Sanprita · 02 October 2026 · 3 min read" (read time worked out from the real word count), large photo.
- Body: max 68 characters wide, larger first paragraph, section headings, photos inside sections.
- "In this story" contents: on desktop it sits beside the text, sticky, numbered 01–04, and highlights the section you are reading; on phones it folds into one "In this story +" button. Clicking an item scrolls to that section.
- Share: email and copy-link buttons (toast).
- Banner to the shop, then "More from the Journal" (3 cards) with "View all stories →".
- Stories without text yet show their real title, date and photo with a note "The full story isn't in the prototype yet" and TO CONFIRM.
- Two phrases in the last paragraph are hidden in the source recording: show them as TO CONFIRM tags, not guesses.
- Add "Journal" to the footer's Shop column.
```

---

## Prompt 6: the Find your nails quiz (redesigned)

```text
Build the "Find your nails" quiz, redesigned with these changes from the review:
- Fix mobile wrapping and arrow placement: arrows sit beside the words and never drop to a new line; on phones Back becomes an arrow-only button so the top bar never wraps.
- Use the regular heading font in ONE colour (no condensed style, no two-tone heading). Do not use the olive colour anywhere in the quiz: selected state is a burgundy border, soft-blue fill and a burgundy check badge, which replaces the old radio dot.
- Move Back and Next to the TOP, beside a CIRCULAR progress ring (shows "1/4"; a check when done) with "Step 1 of 4" and the step name. Remove the need to scroll: every step must fit on one screen at 375×812, a short 390×664 phone and 1440×900.
- Keep only short, medium and long lengths.
- Keep only three shapes, and rename "Squoval" to "Oval" everywhere.
- Results: use the standard product card in a 4-column layout (2 on phones).

Steps and options are in Appendix B. States: step 1 aesthetic / step 2 shape / step 3 length / step 4 size / results.

Layout
- Phones: compact rows (56 px thumbnail, title, short text, check badge on the right); tighter rows on short screens so five options still fit.
- Desktop: the five aesthetic photo cards sit in a row and shrink to fill the space left under the top bar (max 560 px tall); shape, length and size cards are smaller and centred.
- Shape and length options use a simple line drawing of a finger and nail (SVG), the nail filled burgundy when selected; the length drawings use the shape she picked.
- Size step: XS, S, M, L ("Extra small" etc. with the letter in the thumbnail) and "Not sure? Size me later on WhatsApp", plus a "Size chart" link that opens the size sheet.
- Next looks inactive until she picks; tapping it anyway shows "Choose one option to continue." On the last step Next reads "See matches".
- Results: "Your matches", her answers as small soft-blue chips (e.g. Bold · Oval · Long · Size: to confirm), the product cards with Quick add plus the More designs card, "Shop all sets", and in the top bar Back (returns to the last step) and "Retake".
- TO CONFIRM tags: "the live quiz has 6 questions; which others to keep", "which three shapes", "how answers match products".
- Add "Find your nails quiz" to the footer's Shop column.
```

---

## Prompt 7: wrap-up and checks

```text
Finish the project:
1. README.md: how to run (npm install, npm run dev), how to use the toolbar, where each data file lives, and that changing one data file updates every screen (set kitComingSoon to false to see the kit launched everywhere).
2. docs/screen-list.md: every screen and state with its brief section and URL (#/screen?state=…).
3. docs/open-items.md: every TO CONFIRM tag, what it is waiting on, the file it is set in, and where it appears.
4. Check every screen and every state at 375 px and 1440 px, in Styled and Wireframe mode: no sideways scrolling, no console errors, every button goes somewhere.
5. Click through and confirm:
   - the journey from ad to checkout placeholder
   - add without a size shows the error, and Size me later shows the WhatsApp note
   - 2 sets hides Buy now
   - the cart nudge, the free remover line, the "You save" line and the gift bar change with quantities
   - quick add shows "Added", then the bag opens with "Size to confirm on WhatsApp"
   - the kit switch changes the kit page, the homepage slot and the bag add-on together
   - the Journal tabs filter, the contents list scrolls and highlights, and the reading bar moves
   - every quiz step fits on one screen, there are three shapes (Oval, no "Squoval") and three lengths, and the results show 4 columns on desktop
6. Fix anything that fails, then give me the localhost link and screenshots of the main screens on phone and desktop.
```

---

## Appendix A: Journal content (copy exactly)

**Featured story**

- Title: Sustainable Luxury: Are Press-On Nails Eco-Friendly?
- Category: Sustainability · Date: 02 October 2026 · Author: Sanprita
- Summary: Wondering if press-on nails are actually eco-friendly? Sanprita does the full breakdown, from chemicals to packaging to reusability, for Indian buyers.
- Photo: a hand with sage green press-ons beside an open case of the same set, on linen.

Intro:

> I get this question more and more lately, mostly from people who are already thinking harder about what they buy and what they put on their bodies. It deserves a real answer, not a marketing pitch.
>
> So here is my actual take on whether press-on nails are a genuinely sustainable beauty choice, or just another thing we are told is "better" without much to back it up. The honest answer is not black and white. But press-ons do come out ahead of salon habits in ways that genuinely matter.

**1. What a Regular Salon Visit Actually Leaves Behind**

> Think about the last time you got a salon manicure. The technician used several cotton pads, aluminum foils for soak-off, a disposable nail file, and a small pile of acetone-soaked tissue. All of that, for a single session, goes straight into the bin. Multiply that by a fortnightly visit and you are looking at a lot of single-use waste over the course of a year. More than most of us picture when we are scrolling Instagram waiting for the top coat to cure.
>
> Then there are the chemicals. Gel and acrylic nails involve volatile organic compounds, or VOCs. These are the fumes that give nail salons that distinctive chemical smell. VOCs are not great for air quality, inside the salon or outside, and for the technicians who breathe them in all day, long-term exposure is a real concern. We rarely think about that when we are picking a colour.

Photo: cotton pads, foil wraps and a cuticle pusher on a salon counter.

**2. Where Press-Ons Actually Come Out Ahead**

> The strongest environmental argument for press-ons is reusability. A quality set, removed carefully and stored well, can be worn multiple times. That is fundamentally different from gel or acrylic, which has to be soaked off or filed off after each session, leaving nothing reusable behind.
>
> There is also what you are skipping. No salon trip means no acetone soak, no foil waste, no pile of single-use cotton. The application at home involves a nail file and an adhesive tab, and that is about it. For someone who used to get monthly salon visits, that difference in waste over a year is not trivial.
>
> Press-ons also sidestep the harsher chemicals that go into gel and acrylic application. No UV curing, no acrylic powder, no liquid monomer. Press-ons are not chemical-free, but the footprint of a home application is genuinely smaller compared to a full salon service.

Photo: fingers lifting a pink press-on nail from its storage case.

**3. The Part I Am Not Going to Skip Over**

> Press-on nails are made from plastic. Most sets use ABS resin or something similar. They will not biodegrade, and once they truly wear out, they go to landfill. That is the honest truth of it, and any brand that pretends otherwise is overselling things.
>
> Which means the sustainability case for press-ons depends heavily on how many times you actually reuse them. Wear a set once and bin it, and you have not gained much over a quick salon visit. Wear the same set four or five times and the picture shifts considerably, compared to five sessions worth of foils, cotton pads, and soak-off chemicals.
>
> Packaging matters too. A brand shipping nails in layers of unnecessary single-use plastic is undermining the whole argument. It is worth actually looking at what arrives in the box, not just the nails themselves.

**4. How to Make Your Press-Ons Go Further**

> The most sustainable approach is not complicated. Buy a quality set, remove the nails gently so they can be worn again, [TO CONFIRM: words hidden in the recording] box, and repeat. A well-made set that lasts six wears will always be a better [TO CONFIRM: words hidden in the recording] sets that fall apart after one. This is one of those situations where spending a little more upfront is actually the greener call.

**More stories (title, date and photo only; text to copy from the live Journal)**

| Title | Category | Date | Photo |
| --- | --- | --- | --- |
| Keeping Your Nails Healthy After Long-Wear Press-Ons | Nail care | 30 September 2026 | A hand with natural nails on a folded towel beside a small bottle of oil |
| Diwali 2026: Press-On Nail Shades Beyond Red & Gold | Shades and trends | 30 September 2026 | Hands with emerald and navy nails on cream silk, diyas behind |
| Salon Nails vs Press-Ons: My Honest Cost Breakdown | Cost and value | 29 September 2026 | A hand with mauve press-ons beside an open case, a calculator and a notebook |

---

## Appendix B: quiz steps and options

| Step | Question | Hint | Options (title: short text) |
| --- | --- | --- | --- |
| 1. Nail aesthetic | What's your nail aesthetic? | Choose the style that feels most like you. | Minimal: Clean and effortless · Elegant: Timeless and refined · Bold: Statement-making · Playful: Fun and expressive · Trendy: Modern and experimental (each with a hand photo) |
| 2. Nail shape | Which shape do you like? | Pick the shape you would wear every day. | Almond: Slim, with a soft point · Oval: Rounded and easy to wear (was "Squoval") · Square: Straight tip, clean edges |
| 3. Nail length | How long do you like them? | Short, medium or long. | Short: Close to the fingertip · Medium: Just past the fingertip · Long: A longer, statement length |
| 4. Your size | What size are your nails? | Not sure? We can confirm it on WhatsApp after you order. | XS: Extra small · S: Small · M: Medium · L: Large · Not sure?: Size me later on WhatsApp |

Results: the three products (Rouge Noir Rs 1,499, Peach Whisper Rs 999, Celestial Muse Rs 2,499) as standard product cards, plus the More designs card.
