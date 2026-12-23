'use strict';

const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 720px)');
const groups = [
  ['Графический дизайн', 'Graphic design', '♠'],
  ['Искусство и иллюстрация', 'Art and illustration', '♥'],
  ['Видео и 3D', 'Video and 3D', '♣'],
  ['Творческие проекты', 'Creative projects', '♦']
];

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function save(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Private browsing */ }
}
let language = read('language') === 'en' ? 'en' : 'ru';
let awake = read('awake') === 'true';
const tr = (ru, en) => language === 'ru' ? ru : en;

function decorate() {
  const line = 'WEB DESIGN  ✦  MOTION DESIGN  ✦  UX/UI  ✦  3D  ✦  ILLUSTRATION  ✦  DESIGN  ✦  '.repeat(4);
  $('.marquee').innerHTML = ('<div class="edge"><span>' + line + '</span><span>' + line +
    '</span></div>').repeat(4) + '<span class="corner">✦</span>'.repeat(4);
  document.querySelectorAll('.sky').forEach(sky => {
    for (let i = 0; i < 115; i++) {
      const dot = document.createElement('i');
      dot.classList.toggle('star', i % 6 === 0);
      const x = 7 + (i * 37.217) % 85;
      const y = 11 + (i * 21.783) % 76;
      if (i % 6 === 0 && ((x > 29 && x < 70) || sky.closest('.contact'))) continue;
      dot.style.left = x + '%';
      dot.style.top = y + '%';
      dot.style.setProperty('--size', (i % 6 ? 1.2 + i % 3 : 11 + i % 19) + 'px');
      dot.style.animationDelay = -i * .87 + 's';
      sky.append(dot);
    }
  });
}

function openFan() {
  if (!window.gsap || reduced.matches) return;
  gsap.killTweensOf('.back, h1');
  gsap.set('.back, h1', {clearProps: 'transform,opacity'});
  gsap.from('.back', {
    rotation: 0, x: 0, xPercent: 0, duration: 1.24,
    ease: 'power3.out', clearProps: 'transform'
  });
  gsap.from('h1', {
    opacity: 0, y: 16, stagger: .12, duration: .7, delay: .32,
    clearProps: 'transform,opacity'
  });
}

const portraitKey = 'wonderland.catsLeft';
let catsLeft = read(portraitKey);

function updatePortraitAlt() {
  $('.front img').alt = $('.front').classList.contains('cats')
    ? tr('Алиса с двумя котами', 'Alice with two cats')
    : tr('Алиса в костюме', 'Alice in costume');
}

function nextPortrait() {
  // При первом визите шансы 70/30. Между показами костюма ставим 2 или 3 фото с котами.
  if (catsLeft === null) catsLeft = Math.random() < 0.7 ? 1 : 0;
  const showCats = catsLeft > 0;
  catsLeft = showCats ? catsLeft - 1 : 2 + Math.floor(Math.random() * 2);
  save(portraitKey, String(catsLeft));
  $('.front').classList.toggle('cats', showCats);
  $('.front img').src = showCats ? 'assets/cats.webp' : 'assets/costume.webp';
  updatePortraitAlt();
}

function updateTheme() {
  document.documentElement.classList.toggle('awake', awake);
  $('#wake').setAttribute('aria-pressed', String(awake));
  $('#wake').textContent = awake ? tr('Вернуться в сон', 'Return to the dream') : tr('Проснуться', 'Wake up');
}

function setMenu(open) {
  $('#nav').hidden = small.matches && !open;
  $('#menu').setAttribute('aria-expanded', String(small.matches && open));
}

function setLanguage(value) {
  language = value;
  document.documentElement.lang = language;
  document.title = tr('Алиса Закирова — портфолио дизайнера', 'Alice Zakirova — design portfolio');
  document.querySelectorAll('[data-en]').forEach(el => {
    el.dataset.ru ??= el.textContent;
    el.textContent = el.dataset[language];
  });
  $('#title img').src = 'assets/alice-' + language + '.webp';
  $('#title img').alt = tr('Алиса', 'Alice');
  $('.cat').alt = tr('Улыбающийся Чеширский кот на ветке с розами', 'A grinning Cheshire Cat among roses');
  updatePortraitAlt();
  $('#language').textContent = tr('EN', 'RU');
  $('#replay').title = tr('Повторить вступление', 'Replay intro');
  const labels = {
    '#language': tr('EN — English', 'RU — Русский'), '#nav': tr('Разделы сайта', 'Navigation'),
    '#replay': $('#replay').title, '#menu': tr('Меню', 'Menu'),
    '.close': tr('Закрыть', 'Close'), '.prev': tr('Предыдущая работа', 'Previous work'),
    '.next': tr('Следующая работа', 'Next work'), '.ending a': tr('Наверх', 'Back to top'),
    '.brand': tr('A♥ — Алиса Закирова', 'A♥ — Alice Zakirova'),
    'canvas': tr('Белый кролик сверяется с часами и прыгает в нору', 'A white rabbit checks his watch and jumps into a burrow')
  };
  for (const [selector, label] of Object.entries(labels)) $(selector).setAttribute('aria-label', label);
  renderGalleries();
  updateTheme();
  save('language', value);
}

const gallery = $('#galleries');
const viewer = $('#viewer');
const media = $('.media');
let activeGroup = 0;
let activeIndex = 0;
let opener;

const languageLabel = labels => tr(...labels);
function art(p, preview = false) {
  if (p.type === 'video' && !preview) {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = p.poster;
    video.src = p.src;
    video.setAttribute('aria-label', p[language]);
    return video;
  }
  const frame = document.createElement('span');
  frame.className = 'art' + (p.frame ? ' ' + p.frame : '') + (p.small ? ' small' : '');
  frame.style.setProperty('--ratio', p.width / p.height);
  const img = new Image();
  img.alt = preview ? '' : p[language];
  img.loading = preview ? 'lazy' : 'eager';
  img.src = p.poster || p.src;
  frame.append(img);
  return frame;
}

function rank(g, index) {
  const marker = document.createElement('span');
  marker.className = 'rank' + (g % 2 ? ' red' : '');
  marker.setAttribute('aria-hidden', 'true');
  marker.dataset.number = index + 1;
  marker.dataset.suit = groups[g][2];
  return marker;
}

function preview(p, g, index) {
  const article = document.createElement('article');
  article.className = 'work';
  const button = document.createElement('button');
  button.dataset.group = g;
  button.dataset.index = index;
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', (index + 1) + ' · ' + p[language]);
  button.style.setProperty('--ratio', p.width / p.height);
  if (p.small) button.className = 'panorama';
  button.append(rank(g, index), art(p, true));
  if (p.type === 'video') {
    const play = document.createElement('span');
    play.className = 'play';
    play.setAttribute('aria-hidden', 'true');
    play.textContent = '▶';
    button.append(play);
  }
  button.append(rank(g, index));
  article.append(button);
  return article;
}

function updateTracks() {
  document.querySelectorAll('.track').forEach(track => {
    const arrows = track.previousElementSibling.querySelector('.controls');
    const end = track.scrollWidth - track.clientWidth;
    arrows.hidden = end < 2;
    arrows.firstElementChild.disabled = track.scrollLeft < 2;
    arrows.lastElementChild.disabled = track.scrollLeft > end - 2;
  });
}

function renderGalleries() {
  const positions = [...gallery.querySelectorAll('.track')].map(track => track.scrollLeft);
  gallery.replaceChildren();
  groups.forEach(([ru, en, suit], g) => {
    const section = document.createElement('section');
    section.className = 'chapter paper';
    section.setAttribute('aria-labelledby', 'group-' + g);
    section.innerHTML = `
      <div class="chapter-head">
        <h3 id="group-${g}"><span aria-hidden="true" class="suit${g % 2 ? ' red' : ''}">${suit}</span>${tr(ru, en)}</h3>
        <div class="controls">
          <button data-dir="-1" aria-label="${tr('Листать влево', 'Scroll left')}">←</button>
          <button data-dir="1" aria-label="${tr('Листать вправо', 'Scroll right')}">→</button>
        </div>
      </div>
      <div class="track"></div>`;
    const track = section.querySelector('.track');
    projects[g].forEach((p, i) => track.append(preview(p, g, i)));
    track.addEventListener('scroll', updateTracks, {passive: true});
    gallery.append(section);
    track.scrollLeft = positions[g] || 0;
  });
  requestAnimationFrame(updateTracks);
}

function showAsset(p, position) {
  media.replaceChildren(art(p));
  document.querySelectorAll('.angles button').forEach((b, i) => {
    b.setAttribute('aria-pressed', String(i === position));
  });
}

function showWork() {
  const group = projects[activeGroup];
  const p = group[activeIndex];
  const options = $('.angles');
  const comment = $('.comment');
  const [ru, en, suit] = groups[activeGroup];
  $('.folio').textContent = suit + ' ' + tr(ru, en);
  $('#viewer-title').textContent = p[language];
  comment.replaceChildren();
  options.replaceChildren();
  options.hidden = !p.more;
  if (p.more) {
    [p, ...p.more].forEach((item, i) => {
      const button = document.createElement('button');
      const label = languageLabel(item.label);
      button.append(art(item, true), (item.type === 'video' ? '▶ ' : '') + label);
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-pressed') === 'true') return;
        showAsset(item, i);
      });
      options.append(button);
    });
  }
  showAsset(p, 0);
  const description = tr(p.description, p.descriptionEn);
  if (description) {
    const text = document.createElement('p');
    text.textContent = description;
    comment.append(text);
  }
  if (p.credits) {
    const list = document.createElement('dl');
    p.credits.forEach(([name, nameEn, role, roleEn]) => {
      const person = document.createElement('dt');
      const job = document.createElement('dd');
      person.textContent = tr(name, nameEn);
      job.textContent = tr(role, roleEn);
      list.append(person, job);
    });
    comment.append(list);
  }
  if (p.url) {
    const link = document.createElement('a');
    link.href = p.url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.textContent = tr('Смотреть в VK ↗', 'View on VK ↗');
    comment.prepend(link);
  }
  $('.details').scrollTop = 0;
  $('output').textContent = (activeIndex + 1) + ' / ' + group.length;
}

function step(delta) {
  const focusWillMove = document.activeElement.closest('.details, .media');
  const length = projects[activeGroup].length;
  activeIndex = (activeIndex + delta + length) % length;
  showWork();
  if (focusWillMove) $('.close').focus({preventScroll: true});
}

gallery.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.dir) {
    const track = button.closest('section').querySelector('.track');
    const left = track.scrollLeft + Number(button.dataset.dir) * track.clientWidth * .85;
    track.scrollTo({left, behavior: reduced.matches ? 'instant' : 'smooth'});
    return;
  }
  opener = button;
  activeGroup = Number(button.dataset.group);
  activeIndex = Number(button.dataset.index);
  showWork();
  viewer.showModal();
  $('.details').scrollTop = 0;
  $('.close').focus();
});
$('.close').addEventListener('click', () => viewer.close());
$('.prev').addEventListener('click', () => step(-1));
$('.next').addEventListener('click', () => step(1));
viewer.addEventListener('close', () => {
  media.replaceChildren();
  opener?.focus({preventScroll: true});
});
viewer.addEventListener('keydown', event => {
  if (event.target.tagName === 'VIDEO') return;
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
});
let start;
media.addEventListener('touchstart', event => {
  start = event.touches.length === 1 && event.target.tagName !== 'VIDEO' ? event.touches[0] : null;
}, {passive: true});
media.addEventListener('touchend', event => {
  if (!start) return;
  const dx = event.changedTouches[0].clientX - start.clientX;
  const dy = event.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > 60 && Math.abs(dx) > 1.5 * Math.abs(dy)) step(dx < 0 ? 1 : -1);
  start = null;
});

window.addEventListener('resize', updateTracks);
window.addEventListener('load', updateTracks);
small.addEventListener('change', () => setMenu(false));
$('#menu').addEventListener('click', () => setMenu($('#nav').hidden));
document.addEventListener('click', e => {
  if (!e.target.closest('#menu')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && small.matches && !$('#nav').hidden) {
    setMenu(false);
    $('#menu').focus();
  }
});
$('#language').addEventListener('click', () => setLanguage(tr('en', 'ru')));
$('#wake').addEventListener('click', () => {
  awake = !awake;
  save('awake', String(awake));
  updateTheme();
});

document.body.classList.add('enhanced');
for (const id of ['#replay', '#language', '#menu', '#wake']) $(id).hidden = false;
decorate();
setMenu(false);
nextPortrait();
setLanguage(language);
let first = true;
const play = createPrologue(() => {
  openFan();
  if (!first) $('#replay').focus({preventScroll: true});
  first = false;
});
$('#replay').addEventListener('click', () => {
  play(true);
  nextPortrait();
});
if (reduced.matches || location.hash) {
  first = false;
} else {
  play();
}
