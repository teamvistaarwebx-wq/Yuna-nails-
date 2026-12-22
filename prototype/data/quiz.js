// "Find your nails" quiz. The aesthetic step's wording and photos are from the current quiz (screenshot, 22 Dec);
// photos are placeholders until the shoot. Changes asked for on 22 Dec: only short, medium and long lengths;
// only three shapes; "Squoval" is called "Oval" everywhere.

export const stepsConfirm = 'the live quiz has 6 questions; which others to keep';
export const shapesConfirm = 'which three shapes';
export const matchConfirm = 'how answers match products (needs shape and length on each product)';

export const steps = [
  {
    id: 'aesthetic',
    label: 'Nail aesthetic',
    question: "What's your nail aesthetic?",
    hint: 'Choose the style that feels most like you.',
    kind: 'photo',
    options: [
      { id: 'minimal', title: 'Minimal', text: 'Clean and effortless', image: 'quiz/aesthetic-minimal.jpg' },
      { id: 'elegant', title: 'Elegant', text: 'Timeless and refined', image: 'quiz/aesthetic-elegant.jpg' },
      { id: 'bold', title: 'Bold', text: 'Statement-making', image: 'quiz/aesthetic-bold.jpg' },
      { id: 'playful', title: 'Playful', text: 'Fun and expressive', image: 'quiz/aesthetic-playful.jpg' },
      { id: 'trendy', title: 'Trendy', text: 'Modern and experimental', image: 'quiz/aesthetic-trendy.jpg' },
    ],
  },
  {
    id: 'shape',
    label: 'Nail shape',
    question: 'Which shape do you like?',
    hint: 'Pick the shape you would wear every day.',
    kind: 'shape',
    confirm: shapesConfirm,
    options: [
      { id: 'almond', title: 'Almond', text: 'Slim, with a soft point' },
      { id: 'oval', title: 'Oval', text: 'Rounded and easy to wear' }, // was "Squoval"
      { id: 'square', title: 'Square', text: 'Straight tip, clean edges' },
    ],
  },
  {
    id: 'length',
    label: 'Nail length',
    question: 'How long do you like them?',
    hint: 'Short, medium or long.',
    kind: 'length',
    options: [
      { id: 'short', title: 'Short', text: 'Close to the fingertip' },
      { id: 'medium', title: 'Medium', text: 'Just past the fingertip' },
      { id: 'long', title: 'Long', text: 'A longer, statement length' },
    ],
  },
  {
    id: 'size',
    label: 'Your size',
    question: 'What size are your nails?',
    hint: 'Not sure? We can confirm it on WhatsApp after you order.',
    kind: 'size',
    options: [
      { id: 'XS', title: 'Extra small', text: '' },
      { id: 'S', title: 'Small', text: '' },
      { id: 'M', title: 'Medium', text: '' },
      { id: 'L', title: 'Large', text: '' },
      { id: 'later', title: 'Not sure?', text: 'Size me later on WhatsApp' },
    ],
  },
];

export const stepById = (id) => steps.find((s) => s.id === id);
