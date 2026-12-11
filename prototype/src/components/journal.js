// Journal components: story card, featured story, end-of-story banner. Content from data/journal.js.
import { media } from './media.js';
import { photoTag } from './annotate.js';
import { icon } from './icons.js';
import { formatDate, readMinutes, categoryLabel, storyCta } from '../../data/journal.js';

export const storyHref = (p) => `#/article?handle=${p.handle}`;

// Real photo from the current site, tagged as a placeholder. Wireframe mode turns it into a grey box (CSS).
export function storyImage(p, { src = p.image, alt = p.imageAlt, ratio = '4 / 3', eager = false } = {}) {
  if (!src) return media({ label: 'Story photo', ratio: '4:3' });
  return `<div class="jimg" style="--ratio:${ratio}">
    <img src="${src}" alt="${alt || ''}" loading="${eager ? 'eager' : 'lazy'}"${eager ? ' fetchpriority="high"' : ''} decoding="async">
    ${photoTag()}
  </div>`;
}

export function storyMeta(p, { withCategory = true } = {}) {
  const mins = readMinutes(p);
  return `<p class="jmeta">${withCategory ? `<span class="jmeta__cat">${categoryLabel(p.category)}</span><span aria-hidden="true">·</span>` : ''}<time datetime="${p.date}">${formatDate(p.date)}</time>${mins ? `<span aria-hidden="true">·</span><span>${mins} min read</span>` : ''}</p>`;
}

export function storyCard(p) {
  return `<article class="jcard">
    <a class="jcard__media" href="${storyHref(p)}" tabindex="-1" aria-hidden="true">${storyImage(p)}</a>
    <div class="jcard__body">
      ${storyMeta(p)}
      <h3 class="jcard__title"><a href="${storyHref(p)}">${p.title}</a></h3>
      ${p.dek ? `<p class="jcard__dek">${p.dek}</p>` : ''}
      <a class="jlink" href="${storyHref(p)}">Read the story ${icon('arrow')}</a>
    </div>
  </article>`;
}

export function featuredStory(p) {
  return `<article class="jfeat" id="featured">
    <a class="jfeat__media" href="${storyHref(p)}" tabindex="-1" aria-hidden="true">${storyImage(p, { ratio: '3 / 2', eager: true })}</a>
    <div class="jfeat__body">
      <p class="eyebrow">Featured story</p>
      ${storyMeta(p)}
      <h2 class="h2 jfeat__title"><a href="${storyHref(p)}">${p.title}</a></h2>
      ${p.dek ? `<p class="lead muted">${p.dek}</p>` : ''}
      ${p.author ? `<p class="small">By ${p.author}</p>` : ''}
      <a class="btn btn--secondary" href="${storyHref(p)}">Read the story ${icon('arrow')}</a>
    </div>
  </article>`;
}

export function storyBanner() {
  return `<section class="jbanner" id="story-banner"><div class="jbanner__inner">
    <p class="jbanner__text">${storyCta.text}</p>
    <a class="btn" href="#/collection">${storyCta.button} ${icon('arrow')}</a>
  </div></section>`;
}
