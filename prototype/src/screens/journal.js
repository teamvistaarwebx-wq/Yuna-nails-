// Journal (blog) index. States: all stories / one category / subscribed. Content from data/journal.js.
import { layout } from '../components/layout.js';
import { confirmTag } from '../components/annotate.js';
import { featuredStory, storyCard, storyBanner } from '../components/journal.js';
import { rt, action } from '../lib/runtime.js';
import { posts, CATEGORIES, categoriesConfirm } from '../../data/journal.js';

let category = 'all';
let subscribed = false;

action('journal-filter', (el) => { category = el.dataset.cat; rt.setState(category === 'all' ? 'all' : 'category'); rt.rerender(); });
action('journal-subscribe', () => { subscribed = true; rt.setState('subscribed'); rt.rerender(); });

export function render({ state, fresh }) {
  if (fresh) {
    subscribed = state === 'subscribed';
    if (state === 'category' && category === 'all') category = 'shades';
    if (state === 'all') category = 'all';
  }
  const featured = posts.find((p) => p.sections) || posts[0];
  const list = posts.filter((p) => p !== featured || category !== 'all').filter((p) => category === 'all' || p.category === category);

  const form = subscribed
    ? '<p class="form-ok jsub__ok" role="status">You\'re on the list. New stories will reach your inbox. (Prototype: nothing is sent.)</p>'
    : `<form class="jsub" data-submit="journal-subscribe" novalidate>
        <label class="visually-hidden" for="jsub-email">Email address</label>
        <input class="jsub__input" id="jsub-email" type="email" placeholder="Your email address" autocomplete="email" required>
        <button class="btn" type="submit">Subscribe</button>
      </form>
      <p class="tiny muted">One email when a new story is out. No popups, no spam.</p>`;

  return {
    html: layout(`
      <section class="jhero" id="jhero"><div class="page jhero__inner">
        <p class="jbadge">Yuna Journal</p>
        <h1 class="h1">Notes from the <em>studio</em></h1>
        <p class="lead muted jhero__lead">Honest notes on press-ons, nail care and shades, from Sanprita and the Yuna studio.</p>
        <div class="jhero__form" id="jsub">${form}</div>
      </div></section>

      ${category === 'all' ? `<section class="sec jsec"><div class="page">${featuredStory(featured)}</div></section>` : ''}

      <section class="sec jsec" id="stories"><div class="page">
        <div class="jlist__head">
          <h2 class="h2">${category === 'all' ? 'Latest <em>stories</em>' : CATEGORIES.find((c) => c.id === category).label}</h2>
          <p class="tiny">${confirmTag(categoriesConfirm)}</p>
        </div>
        <div class="jtabs" role="tablist" aria-label="Story categories" id="jtabs">
          ${CATEGORIES.map((c) => `<button type="button" class="jtab${c.id === category ? ' is-active' : ''}" role="tab" aria-selected="${c.id === category}" data-action="journal-filter" data-cat="${c.id}">${c.label}</button>`).join('')}
        </div>
        ${list.length ? `<div class="jgrid" id="jgrid">${list.map(storyCard).join('')}</div>`
          : `<div class="jempty"><p class="h3">No stories here yet</p><p class="muted">New stories in this category are on the way.</p><button type="button" class="btn btn--secondary" data-action="journal-filter" data-cat="all">See all stories</button></div>`}
      </div></section>

      ${storyBanner()}`),
    notes: [
      { target: '#jhero h1', text: 'Journal sits under Shop in the footer, as on the live site. Calm hero, one inline sign-up, never a popup (brief 2).' },
      { target: '#featured', text: 'Featured story: real photo first, then category, date, read time and Sanprita\'s byline. Content copied from the live Journal.' },
      { target: '#jtabs', text: 'Category tabs filter without reloading. The categories are our own grouping, to confirm with Vedant.' },
      { target: '#story-banner .jbanner__inner', text: 'Every story ends in a route back to the shop, as on the live site.' },
    ],
  };
}
