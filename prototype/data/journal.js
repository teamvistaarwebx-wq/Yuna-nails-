// Yuna Journal content, copied from the live site (yunanails.in/blogs/journal), from a screen recording of
// 11 Dec 2026. Text is verbatim. Photos are the current site's photos, cropped from that recording; they are
// placeholders until the new shoot (brief 13) and carry a "Placeholder photo" tag.
//
// Only one full story was in the recording. The other three have their real titles, dates and photos, but no
// summary or body yet, so none is shown (nothing is invented).
//
// Categories are the prototype's own grouping for the filter tabs, to confirm with Vedant.

export const categoriesConfirm = 'Journal categories';
export const CATEGORIES = [
  { id: 'all', label: 'All stories' },
  { id: 'care', label: 'Nail care' },
  { id: 'shades', label: 'Shades and trends' },
  { id: 'value', label: 'Cost and value' },
  { id: 'sustainability', label: 'Sustainability' },
];

export const posts = [
  {
    handle: 'sustainable-luxury-are-press-on-nails-eco-friendly',
    title: 'Sustainable Luxury: Are Press-On Nails Eco-Friendly?',
    category: 'sustainability',
    date: '2026-10-02',
    author: 'Sanprita',
    image: '/journal/eco-hero.jpg',
    imageAlt: 'A hand with sage green press-on nails beside an open case of the same set, on linen',
    dek: 'Wondering if press-on nails are actually eco-friendly? Sanprita does the full breakdown, from chemicals to packaging to reusability, for Indian buyers.',
    intro: [
      'I get this question more and more lately, mostly from people who are already thinking harder about what they buy and what they put on their bodies. It deserves a real answer, not a marketing pitch.',
      'So here is my actual take on whether press-on nails are a genuinely sustainable beauty choice, or just another thing we are told is "better" without much to back it up. The honest answer is not black and white. But press-ons do come out ahead of salon habits in ways that genuinely matter.',
    ],
    sections: [
      {
        id: 'salon-visit',
        heading: 'What a Regular Salon Visit Actually Leaves Behind',
        paragraphs: [
          'Think about the last time you got a salon manicure. The technician used several cotton pads, aluminum foils for soak-off, a disposable nail file, and a small pile of acetone-soaked tissue. All of that, for a single session, goes straight into the bin. Multiply that by a fortnightly visit and you are looking at a lot of single-use waste over the course of a year. More than most of us picture when we are scrolling Instagram waiting for the top coat to cure.',
          'Then there are the chemicals. Gel and acrylic nails involve volatile organic compounds, or VOCs. These are the fumes that give nail salons that distinctive chemical smell. VOCs are not great for air quality, inside the salon or outside, and for the technicians who breathe them in all day, long-term exposure is a real concern. We rarely think about that when we are picking a colour.',
        ],
        image: { src: '/journal/eco-salon.jpg', alt: 'Cotton pads, foil wraps and a cuticle pusher on a salon counter' },
      },
      {
        id: 'press-ons-ahead',
        heading: 'Where Press-Ons Actually Come Out Ahead',
        paragraphs: [
          'The strongest environmental argument for press-ons is reusability. A quality set, removed carefully and stored well, can be worn multiple times. That is fundamentally different from gel or acrylic, which has to be soaked off or filed off after each session, leaving nothing reusable behind.',
          'There is also what you are skipping. No salon trip means no acetone soak, no foil waste, no pile of single-use cotton. The application at home involves a nail file and an adhesive tab, and that is about it. For someone who used to get monthly salon visits, that difference in waste over a year is not trivial.',
          'Press-ons also sidestep the harsher chemicals that go into gel and acrylic application. No UV curing, no acrylic powder, no liquid monomer. Press-ons are not chemical-free, but the footprint of a home application is genuinely smaller compared to a full salon service.',
        ],
        image: { src: '/journal/eco-tray.jpg', alt: 'Fingers lifting a pink press-on nail from its storage case' },
      },
      {
        id: 'not-skipping',
        heading: 'The Part I Am Not Going to Skip Over',
        paragraphs: [
          'Press-on nails are made from plastic. Most sets use ABS resin or something similar. They will not biodegrade, and once they truly wear out, they go to landfill. That is the honest truth of it, and any brand that pretends otherwise is overselling things.',
          'Which means the sustainability case for press-ons depends heavily on how many times you actually reuse them. Wear a set once and bin it, and you have not gained much over a quick salon visit. Wear the same set four or five times and the picture shifts considerably, compared to five sessions worth of foils, cotton pads, and soak-off chemicals.',
          'Packaging matters too. A brand shipping nails in layers of unnecessary single-use plastic is undermining the whole argument. It is worth actually looking at what arrives in the box, not just the nails themselves.',
        ],
      },
      {
        id: 'go-further',
        heading: 'How to Make Your Press-Ons Go Further',
        // Two phrases sit behind the site's chat button in the recording; they are marked, not guessed.
        paragraphs: [
          'The most sustainable approach is not complicated. Buy a quality set, remove the nails gently so they can be worn again, {{confirm:words hidden in the recording, copy from the live story}} box, and repeat. A well-made set that lasts six wears will always be a better {{confirm:words hidden in the recording}} sets that fall apart after one. This is one of those situations where spending a little more upfront is actually the greener call.',
        ],
      },
    ],
  },
  {
    handle: 'keeping-your-nails-healthy-after-long-wear-press-ons',
    title: 'Keeping Your Nails Healthy After Long-Wear Press-Ons',
    category: 'care',
    date: '2026-09-30',
    image: '/journal/nails-healthy.jpg',
    imageAlt: 'A hand with natural nails resting on a folded towel beside a small bottle of oil',
  },
  {
    handle: 'diwali-2026-press-on-nail-shades-beyond-red-gold',
    title: 'Diwali 2026: Press-On Nail Shades Beyond Red & Gold',
    category: 'shades',
    date: '2026-09-30',
    image: '/journal/diwali-shades.jpg',
    imageAlt: 'Hands with emerald and navy nails on cream silk with gold embroidery, diyas behind',
  },
  {
    handle: 'salon-nails-vs-press-ons-my-honest-cost-breakdown',
    title: 'Salon Nails vs Press-Ons: My Honest Cost Breakdown',
    category: 'value',
    date: '2026-09-29',
    image: '/journal/cost-breakdown.jpg',
    imageAlt: 'A hand with mauve press-ons beside an open case, a calculator and a notebook',
  },
];

export const postByHandle = (h) => posts.find((p) => p.handle === h);
export const categoryLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || '';

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });
}

// Reading time from the real word count (about 200 words a minute). Only for stories whose text we have.
export function readMinutes(p) {
  if (!p.sections) return null;
  const text = [...(p.intro || []), ...p.sections.flatMap((s) => [s.heading, ...s.paragraphs])].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

// The banner at the end of every story on the live site.
export const storyCta = { text: 'Find a design made for your fingertips.', button: 'Shop press-on nails' };
