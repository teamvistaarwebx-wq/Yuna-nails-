# Screen list

Every screen and state in the prototype, with its brief section. Open any of them directly with `/#/<screen>?state=<state>`.

| # | Screen | URL | Brief | States |
| --- | --- | --- | --- | --- |
| 0 | Instagram ad (fictional) | `#/ad` | 4 | Ad |
| 1 | Ad landing page | `#/landing` | 9.1 | `poster` video poster · `playing` video playing |
| 2 | Product page | `#/product` | 9.2 | `no-size` no size chosen (buttons inactive) · `error` tapped add without a size · `size` size chosen · `size-later` Size me later (WhatsApp note) · `two-sets` 2 sets (Buy now hidden) · `three-sets` 3 sets · `addon` glue remover add-on on |
| 3 | Nail care kit page | `#/kit` | 9.3 | `coming-soon` inline notify-me form · `launched` |
| 4 | Collection with quick add | `#/collection` | 9.4 | `grid` · `sheet` quick-add size sheet open · `added` item added (confirmation, then the bag opens) |
| 5 | Cart drawer | `#/cart` | 9.5 | `empty` · `one` 1 set (nudge: free remover with 2) · `two` 2 sets (nudge: save on 3rd) · `three` 3 sets · `gift` gift threshold reached · `kit-soon` kit add-on coming soon · `kit-live` kit add-on available · `size-later` a line with "Size to confirm on WhatsApp" |
| 6 | Checkout placeholder | `#/checkout` | 11 | "GoKwik checkout opens here (outside our scope)" |
| 7 | Homepage | `#/home` | 9.7 | Eight sections: hero, bestsellers, kit coming soon, shop by mood, build your set, how to apply, real hands (UGC) next to reviews, Instagram |
| 8 | Header and menu | `#/header` | 9.8 | `default` · `menu` menu open · `search` search open with predictive results |
| 9 | Footer | `#/footer` | 9.8, 9.7 | With the inline 10% sign-up |
| 10 | Size sheet | `#/size-sheet` | 9.6 | Bottom sheet over the product page: sizes, Size me later, chart, between sizes |
| 11 | Size guide | `#/size-guide` | 9.6 | How to measure, chart, WhatsApp custom sizing steps, free exchange |
| 12 | About | `#/about` | 9.9 | Founder note, hand-painted, made to order |
| 13 | FAQ | `#/faq` | 9.9 | Every answer reads `data/facts.js` |
| 14 | Contact | `#/contact` | 9.9 | WhatsApp first, then email, then a form |
| 15 | Track order | `#/track` | 9.9 | Order number and phone or email |
| 16 | 404 | `#/404` | 9.9 | A way back to the bestsellers |
| 17 | Empty cart page | `#/empty-cart` | 9.9 | Bestsellers and the kit teaser |
| 17b | Find your nails quiz | `#/quiz` | 9.4, quiz | `aesthetic` · `shape` · `length` · `size` · `results` |
| 18 | Journal (blog) | `#/journal` | 9.9, content | `all` all stories · `category` one category tab · `subscribed` inline sign-up confirmed |
| 19 | Journal story | `#/article` | 9.9, content | `default` full story · `toc-open` contents open on phones · `placeholder` a story whose text is not in yet |
| — | Design tokens | `#/tokens` | 3, 12 | Colours with live contrast, type, spacing, buttons, annotations |

## Interactions that work

- **Product page:**
  - Size chips, Size me later and the polite error.
  - The 1/2/3 set selector: Buy now hides for 2 or 3 sets.
  - The glue remover toggle and the "Size chart" sheet.
  - Add to bag opens the bag; Buy now goes to the checkout placeholder.
  - The sticky bar on phones reads "Choose your size" until a size is picked.
- **Collection:** Quick add opens the size sheet. Pick a size or Size me later, then Add to bag: an "Added" confirmation shows, then the bag slides in.
- **Bag:**
  - Quantity changes and remove update the totals.
  - The gift bar, "You save" line and the free remover line update with the number of sets.
  - The nudge copy changes with the number of sets.
  - The kit add-on follows the kit switch.
  - The checkout button opens the GoKwik placeholder.
- **Header:** the menu drawer, and predictive search with hand thumbnails (try "Rou").
- **Forms:** the kit notify-me, footer sign-up and contact forms confirm inline. Nothing is sent.
- **Video:** the landing and home heroes switch between poster and playing.

## Quiz (redesigned 22 Dec)

Changes from the review notes:

- **Top bar:** Back and Next sit at the top beside a circular progress ring, so each step fits on one screen with no scrolling. This holds at 375 × 812, at a short 390 × 664 phone and at 1440 × 900.
- **Look:** a regular heading in one colour, and no olive anywhere: burgundy and soft blue only. A check badge replaces the radio dot.
- **Phones:** compact rows, with arrows beside the words; on phones Back is an arrow only, so the bar never wraps.
- **Options:** three shapes (Almond, Oval, Square), with "Squoval" renamed Oval, and three lengths (short, medium, long).
- **Results:** the standard product card, 4 columns on desktop and 2 on phones.

The aesthetic step's wording and photos come from the current quiz; the photos are placeholders. `scripts/quiz-test.mjs`: 63 checks, all passing on 22 Dec 2026.

## Journal

The Journal content is copied from the live site (yunanails.in/blogs/journal), from a screen recording dated 11 Dec 2026: one full story ("Sustainable Luxury: Are Press-On Nails Eco-Friendly?", word for word) and three more with their real titles, dates and photos. Photos are the current site's photos, tagged "Placeholder photo".

- **Index:** a hero with the inline subscribe form, a featured story, category tabs that filter, a story grid, and the "Find a design made for your fingertips" banner to the shop.
- **Story:**
  - A reading-progress bar and an "In this story" contents list that stays beside the text on desktop and highlights the section in view; on phones it folds into one tap.
  - Share by email or copy link, the banner to the shop, and "More from the Journal".
- **Linking:** the footer's Shop column links to the Journal, as on the live site.

`scripts/journal-test.mjs` clicks through it at desktop and phone widths: 26 checks, all passing on 11 Dec 2026.

## Main journey

Start from "Start the journey" on the screen map:

1. Instagram ad: tap **Shop now**.
2. Landing page: tap **Shop the sets**.
3. Product page: pick a size.
4. Tap **Add to bag**.
5. The cart drawer opens: tap **Checkout**.
6. The GoKwik placeholder opens.

`scripts/journey-test.mjs` clicks through this, plus quick add and the kit switch: 24 checks, all passing on 31 Oct 2026.
