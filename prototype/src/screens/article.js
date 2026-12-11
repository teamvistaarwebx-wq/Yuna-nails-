// Journal story. States: default / contents open (phones) / a story whose text is not in the prototype yet.
import { layout } from '../components/layout.js';
import { confirmTag } from '../components/annotate.js';
import { icon } from '../components/icons.js';
import { storyImage, storyMeta, storyCard, storyBanner } from '../components/journal.js';
import { rt, action } from '../lib/runtime.js';
import { posts, postByHandle, categoryLabel } from '../../data/journal.js';

let tocOpen = false;
let io = null;
let progressBound = false;

const withTags = (t) => t.replace(/\{\{confirm:([^}]+)\}\}/g, (_m, txt) => confirmTag(txt));

action('toc-jump', (el) => {
  const target = document.getElementById(el.dataset.id);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
action('toc-toggle', () => { tocOpen = !tocOpen; rt.setState(tocOpen ? 'toc-open' : 'default'); rt.rerender(); });
action('share-copy', () => rt.toast('Link copied (prototype)'));
action('share-email', () => rt.toast('Opens an email with the story link (not in prototype)'));

function bindProgress() {
  if (progressBound) return;
  progressBound = true;
  const update = () => {
    const bar = document.getElementById('read-progress');
    const body = document.getElementById('story-body');
    if (!bar || !body) return;
    const r = body.getBoundingClientRect();
    const total = r.height - window.innerHeight * 0.6;
    const done = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
    bar.style.transform = `scaleX(${done})`;
  };
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
}

function watchSections() {
  if (io) io.disconnect();
  if (!('IntersectionObserver' in window)) return;
  const links = [...document.querySelectorAll('[data-toc-for]')];
  io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle('is-current', l.dataset.tocFor === e.target.id));
    });
  }, { rootMargin: '-30% 0px -60% 0px' });
  document.querySelectorAll('.story__section').forEach((s) => io.observe(s));
}

export function render({ state, params, fresh }) {
  const full = posts.find((p) => p.sections);
  let p = postByHandle(params.get('handle')) || full;
  if (fresh && state === 'placeholder') p = posts.find((x) => !x.sections);
  if (fresh) tocOpen = state === 'toc-open';
  if (!p.sections && state !== 'placeholder') rt.setState('placeholder');
  if (p.sections && state === 'placeholder') rt.setState('default');
  const more = posts.filter((x) => x !== p).slice(0, 3);

  const toc = p.sections ? `<nav class="toc${tocOpen ? ' is-open' : ''}" id="toc" aria-label="In this story">
      <button type="button" class="toc__toggle" data-action="toc-toggle" aria-expanded="${tocOpen}">In this story <span aria-hidden="true">${tocOpen ? '−' : '+'}</span></button>
      <p class="toc__title">In this story</p>
      <ol class="toc__list">${p.sections.map((s) => `<li><button type="button" class="toc__link" data-action="toc-jump" data-id="${s.id}" data-toc-for="${s.id}">${s.heading}</button></li>`).join('')}</ol>
      <div class="share"><span class="small">Share</span>
        <button type="button" class="share__btn" data-action="share-email" aria-label="Share by email">${icon('mail')}</button>
        <button type="button" class="share__btn" data-action="share-copy" aria-label="Copy link"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg></button>
      </div>
    </nav>` : '';

  const body = p.sections
    ? `<div class="story__body" id="story-body">
        ${p.intro.map((t, i) => `<p class="${i === 0 ? 'story__lede' : ''}">${withTags(t)}</p>`).join('')}
        ${p.sections.map((s) => `<section class="story__section" id="${s.id}" aria-labelledby="${s.id}-h">
          <h2 class="story__h2" id="${s.id}-h">${s.heading}</h2>
          ${s.paragraphs.map((t) => `<p>${withTags(t)}</p>`).join('')}
          ${s.image ? `<figure class="story__fig">${storyImage(p, { src: s.image.src, alt: s.image.alt, ratio: '3 / 2' })}</figure>` : ''}
        </section>`).join('')}
      </div>`
    : `<div class="story__body" id="story-body"><div class="note stack">
        <p><b>The full story isn't in the prototype yet.</b> Its title, date and photo are from the live Journal; the text needs copying across.</p>
        <p class="small">${confirmTag('copy this story\'s text from the live Journal')}</p>
        <a class="btn btn--secondary" href="#/article?handle=${full.handle}" style="justify-self:start">Read a full story</a>
      </div></div>`;

  return {
    html: layout(`
      <div class="read-progress" aria-hidden="true"><span id="read-progress"></span></div>
      <header class="story__head" id="story-head"><div class="page story__head-inner">
        <div class="story__intro">
          <a class="jback" href="#/journal">${icon('back')} Journal</a>
          <p class="eyebrow">Yuna Journal · ${categoryLabel(p.category)}</p>
          <h1 class="h1 story__title">${p.title}</h1>
          ${p.dek ? `<p class="lead muted">${p.dek}</p>` : ''}
          <div class="story__meta">${p.author ? `<span>By ${p.author}</span><span aria-hidden="true">·</span>` : ''}${storyMeta(p, { withCategory: false })}</div>
        </div>
        <div class="story__hero">${storyImage(p, { ratio: '3 / 2', eager: true })}</div>
      </div></header>

      <div class="page story__grid${p.sections ? '' : ' story__grid--single'}">
        ${toc}
        ${body}
      </div>

      ${storyBanner()}

      <section class="sec" id="more"><div class="page">
        <div class="jlist__head"><div><p class="eyebrow">Continue reading</p><h2 class="h2">More from the <em>Journal</em></h2></div>
          <a class="jlink" href="#/journal">View all stories ${icon('arrow')}</a></div>
        <div class="jgrid">${more.map(storyCard).join('')}</div>
      </div></section>`),
    notes: p.sections ? [
      { target: '#story-head .story__intro', text: 'Story copied word for word from the live Journal (recording, 11 Dec). Read time is worked out from the real word count.' },
      { target: '#toc', text: '"In this story" stays beside the text on desktop and highlights the section you are reading; on phones it folds into one tap.' },
      { target: '#go-further', text: 'Two phrases were hidden behind the site\'s chat button in the recording, so they are marked, not guessed.' },
      { target: '#more .jlist__head', text: 'Three more stories with their real titles, dates and photos; the reading path ends back in the shop.' },
    ] : [
      { target: '#story-body', text: 'Only one full story was in the recording; this one shows its real title, date and photo and waits for its text.' },
    ],
    after: () => { bindProgress(); watchSections(); window.dispatchEvent(new Event('scroll')); },
  };
}
