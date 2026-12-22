// "Find your nails" quiz, redesigned (22 Dec): Back / Next at the top, a circular progress ring, each step fits on
// one screen (no scrolling), regular heading font, no olive, a check badge for the chosen option,
// three shapes (Squoval renamed Oval), three lengths, results as standard product cards in four columns.
import { layout } from '../components/layout.js';
import { confirmTag, photoTag } from '../components/annotate.js';
import { productCard, placeholderCard } from '../components/productCard.js';
import { icon } from '../components/icons.js';
import { rt, action } from '../lib/runtime.js';
import { steps, stepById, stepsConfirm, matchConfirm } from '../../data/quiz.js';
import { products, moreProductsConfirm } from '../../data/products.js';

const ORDER = steps.map((s) => s.id);
const SAMPLE = { aesthetic: 'bold', shape: 'almond', length: 'medium', size: 'M' };
let q = null; // { step: index, results: bool, answers: {}, nudge: bool }

const stateOf = () => (q.results ? 'results' : ORDER[q.step]);
const sync = () => { rt.setState(stateOf()); rt.rerender(); };

action('quiz-pick', (el) => { q.answers[ORDER[q.step]] = el.dataset.value; q.nudge = false; rt.rerender(); });
action('quiz-next', () => {
  if (!q.answers[ORDER[q.step]]) { q.nudge = true; rt.rerender(); return; }
  q.nudge = false;
  if (q.step === ORDER.length - 1) q.results = true; else q.step += 1;
  sync();
  window.scrollTo(0, 0);
});
action('quiz-back', () => {
  q.nudge = false;
  if (q.results) q.results = false;
  else if (q.step > 0) q.step -= 1;
  else { rt.go('home'); return; }
  sync();
});
action('quiz-restart', () => { q = { step: 0, results: false, answers: {}, nudge: false }; sync(); });

// Simple line drawing of a finger and nail, for shape and length options.
function nailArt(shape = 'almond', length = 'medium') {
  const T = { short: 42, medium: 30, long: 16 }[length] ?? 30;
  const nail = {
    square: `M19 62 V${T + 3} Q19 ${T} 22 ${T} H38 Q41 ${T} 41 ${T + 3} V62 Z`,
    oval: `M19 62 V${T + 11} C19 ${T - 1} 41 ${T - 1} 41 ${T + 11} V62 Z`,
    almond: `M19 62 V${T + 16} C19 ${T + 6} 27 ${T} 30 ${T} C33 ${T} 41 ${T + 6} 41 ${T + 16} V62 Z`,
  }[shape] || '';
  return `<svg class="qart" viewBox="8 10 44 66" aria-hidden="true" focusable="false">
    <path class="qart__finger" d="M13 92 V60 C13 46 47 46 47 60 V92"/>
    <path class="qart__nail" d="${nail}"/>
  </svg>`;
}

function optionMedia(step, o) {
  if (step.kind === 'photo') return `<span class="qopt__media"><img src="${o.image}" alt="" loading="lazy" decoding="async">${photoTag()}</span>`;
  if (step.kind === 'shape') return `<span class="qopt__media qopt__media--art">${nailArt(o.id, 'medium')}</span>`;
  if (step.kind === 'length') return `<span class="qopt__media qopt__media--art">${nailArt(q.answers.shape || 'almond', o.id)}</span>`;
  return `<span class="qopt__media qopt__media--size"><span>${o.id === 'later' ? '?' : o.id}</span></span>`;
}

function ring(done, total) {
  const C = 2 * Math.PI * 20;
  return `<span class="qring" role="img" aria-label="Step ${Math.min(done, total)} of ${total}">
    <svg viewBox="0 0 48 48" aria-hidden="true"><circle class="qring__track" cx="24" cy="24" r="20"/><circle class="qring__fill" cx="24" cy="24" r="20" style="stroke-dasharray:${C.toFixed(2)};stroke-dashoffset:${(C * (1 - done / total)).toFixed(2)}"/></svg>
    <span class="qring__num">${done > total ? icon('check') : `${done}/${total}`}</span>
  </span>`;
}

function bar() {
  const total = ORDER.length;
  const step = steps[q.step];
  const chosen = !!q.answers[step.id];
  const last = q.step === total - 1;
  return `<div class="qbar" id="qbar">
    <div class="qbar__progress">
      ${ring(q.results ? total + 1 : q.step + 1, total)}
      <span class="qbar__text"><span class="qbar__step">${q.results ? 'Done' : `Step ${q.step + 1} of ${total}`}</span><span class="qbar__label">${q.results ? 'Your matches' : step.label}</span></span>
    </div>
    <div class="qbar__nav" id="qnav">
      <button type="button" class="qbtn qbtn--back" data-action="quiz-back">${icon('back')}<span>Back</span></button>
      ${q.results
        ? `<button type="button" class="qbtn qbtn--next" data-action="quiz-restart"><span>Retake</span>${icon('arrow')}</button>`
        : `<button type="button" class="qbtn qbtn--next" data-action="quiz-next" aria-disabled="${!chosen}"><span>${last ? 'See matches' : 'Next'}</span>${icon('arrow')}</button>`}
    </div>
  </div>
  ${q.nudge ? '<p class="qnudge" role="alert">Choose one option to continue.</p>' : ''}`;
}

function stepView() {
  const step = steps[q.step];
  const value = q.answers[step.id];
  return `<div class="qstep">
    <div class="qhead">
      <h1 class="qhead__q">${step.question}</h1>
      <p class="qhead__hint">${step.hint}</p>
      ${step.confirm ? `<p class="tiny">${confirmTag(step.confirm)}</p>` : ''}
    </div>
    <div class="qopts qopts--${step.kind}" role="radiogroup" aria-label="${step.label}" id="qopts">
      ${step.options.map((o) => {
        const on = value === o.id;
        return `<button type="button" class="qopt${on ? ' is-selected' : ''}" role="radio" aria-checked="${on}" data-action="quiz-pick" data-value="${o.id}">
          ${optionMedia(step, o)}
          <span class="qopt__body"><span class="qopt__title">${o.title}</span>${o.text ? `<span class="qopt__text">${o.text}</span>` : ''}</span>
          <span class="qopt__check" aria-hidden="true">${icon('check')}</span>
        </button>`;
      }).join('')}
    </div>
    ${step.kind === 'size' ? `<p class="qfoot">${value === 'later' ? 'After your order we message you on WhatsApp to confirm your size.' : ''} <button type="button" class="link small" data-action="open-size-chart">Size chart</button></p>` : ''}
  </div>`;
}

function resultsView() {
  const a = q.answers;
  const chips = ORDER.map((id) => {
    const o = stepById(id).options.find((x) => x.id === a[id]);
    return o ? `<li>${id === 'size' ? (a.size === 'later' ? 'Size: to confirm' : `Size ${a.size}`) : o.title}</li>` : '';
  }).join('');
  return `<div class="qresults" id="qresults">
    <div class="qresults__head">
      <div><h1 class="qhead__q">Your matches</h1><ul class="qchips" aria-label="Your answers">${chips}</ul></div>
      <p class="tiny">${confirmTag(matchConfirm)}</p>
    </div>
    <div class="qgrid" id="qgrid">${products.map((p) => productCard(p)).join('')}${placeholderCard(moreProductsConfirm)}</div>
    <p class="qresults__foot"><a class="btn btn--secondary" href="#/collection">Shop all sets</a></p>
  </div>`;
}

export function render({ state, fresh }) {
  if (!q || fresh) {
    const target = state === 'results' ? ORDER.length : Math.max(0, ORDER.indexOf(state));
    const answers = {};
    ORDER.forEach((id, i) => { if (i < target) answers[id] = SAMPLE[id]; });
    q = { step: Math.min(target, ORDER.length - 1), results: state === 'results', answers, nudge: false };
  }
  return {
    html: layout(`<section class="quiz${q.results ? ' quiz--results' : ''}" id="quiz" aria-label="Find your nails quiz">
      <div class="page quiz__inner">
        ${bar()}
        ${q.results ? resultsView() : stepView()}
        <p class="tiny quiz__confirm">${confirmTag(stepsConfirm)}</p>
      </div>
    </section>`),
    notes: q.results ? [
      { target: '#qgrid', text: 'Results use the standard product card (Quick add included) in a 4-column grid; 2 columns on phones.' },
      { target: '#qresults .qchips', text: 'Her answers stay visible, with Retake in the top bar.' },
    ] : [
      { target: '#qbar .qbar__text', pos: 'top:-6px;right:-30px', text: 'Back and Next sit at the top with the progress, so she never scrolls to move on. Arrows sit beside the words and never wrap.' },
      { target: '.qhead__q', pos: 'top:-12px;right:-30px', text: 'Circular progress ring with the step count replaces the long line; the heading uses the regular font in one colour.' },
      { target: '#qopts', text: q.step === 0 ? 'Every step fits on one screen: cards in a row on desktop, compact rows on phones. A check badge marks the choice; no olive.' : 'Only three options here (three shapes, Squoval renamed Oval; or short, medium and long).' },
    ],
    after: () => {
      const a = document.getElementById('announce');
      const h = document.getElementById('site-header');
      document.documentElement.style.setProperty('--quiz-chrome', `${(a ? a.offsetHeight : 0) + (h ? h.offsetHeight : 0)}px`);
    },
  };
}
