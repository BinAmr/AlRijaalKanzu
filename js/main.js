// Al Rijaal Kanzu · shared behaviour
const WA_NUMBER = '255672358890';
const TIKTOK = 'https://www.tiktok.com/@al_rijaal_kanzu';
const INSTAGRAM = 'https://www.instagram.com/al_rijaal_kanzu/';

const ICONS = {
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4C2.7 15.6 2.2 13.8 2.2 12 2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9 1.8 1.8 2.9 4.3 2.9 6.9 0 5.4-4.4 9.8-9.8 9.8zm8.4-18.2C18.1 1.3 15.2.1 12 .1 5.5.1.2 5.4.2 11.9c0 2.1.5 4.1 1.6 5.9L.1 24l6.3-1.7c1.7.9 3.7 1.4 5.6 1.4 6.5 0 11.8-5.3 11.8-11.8 0-3.2-1.2-6.1-3.4-8.3z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.8 5.8 0 1 0 5 5.8V9.1a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>'
};

const LOGO = `<a href="index.html" class="logo" aria-label="Al Rijaal Kanzu">
  <svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M28.6 7.4c0-2.4 1.6-4.2 3.6-4.2s3.6 1.6 3.6 3.6c0 2.6-3.8 3.4-3.8 6.6"/><path d="M32 13.4 4.6 32.2c-1.3.9-.7 2.8.9 2.8h53c1.6 0 2.2-1.9.9-2.8L32 13.4z"/></svg>
  <span class="wm"><b>Al Rijaal</b><small>KANZU</small></span></a>`;

function waLink(msg) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
}

function buildChrome() {
  const page = document.body.dataset.page;
  const links = [
    ['index.html', 'home', 'Nyumbani', 'Home'],
    ['mkusanyiko.html', 'shop', 'Mkusanyiko', 'Collection'],
    ['index.html#hadithi', 'story', 'Hadithi Yetu', 'Our Story'],
    ['mawasiliano.html', 'contact', 'Mawasiliano', 'Contact']
  ];
  const li = links.map(([h, k, sw, en]) => `<li><a href="${h}" class="${k === page ? 'active' : ''}" data-en="${en}">${sw}</a></li>`).join('');
  const hello = waLink('Assalamu alaykum Al Rijaal Kanzu, naomba maelezo zaidi kuhusu kanzu zenu.');

  const header = document.createElement('header');
  header.innerHTML = `
  <nav class="nav" id="nav"><div class="container">
    ${LOGO}
    <ul class="nav-links">${li}</ul>
    <div class="nav-right">
      <div class="lang" role="group" aria-label="Language"><button data-lang="sw" class="on">SW</button><button data-lang="en">EN</button></div>
      <a href="${hello}" target="_blank" rel="noopener" class="btn btn-wa">${ICONS.wa}<span data-en="Order">Agiza</span></a>
      <button class="burger" aria-label="Menu"><span></span></button>
    </div>
  </div></nav>
  <div class="menu-overlay"></div>
  <aside class="mobile-menu" aria-label="Menu">
    <ul class="mm-links">${links.map(([h, k, sw, en], i) => `<li><a href="${h}" class="${k === page ? 'active' : ''}"><span class="mm-num">0${i + 1}</span><span class="mm-label" data-en="${en}">${sw}</span><svg class="mm-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg></a></li>`).join('')}</ul>
    <a href="${hello}" target="_blank" rel="noopener" class="btn mm-cta">${ICONS.wa}<span data-en="Order on WhatsApp">Agiza WhatsApp</span></a>
    <ul class="mm-info">
      <li><a href="tel:+255672358890">${ICONS.phone}<span>+255 672 358 890</span></a></li>
      <li>${ICONS.pin}<span>Dar es Salaam, Tanzania</span></li>
      <li>${ICONS.truck}<span data-en="Delivery across Tanzania and Kenya">Tunatuma Tanzania nzima na Kenya</span></li>
    </ul>
    <p class="mm-tag" data-en="We dress men and women for success">Tunawavalisha wanaume na wanawake kwa mafanikio</p>
  </aside>`;
  document.body.prepend(header);

  const footer = document.createElement('footer');
  footer.innerHTML = `<div class="container">
    <div class="foot">
      <div>${LOGO}<p data-en="Quality kanzu sellers in Tanzania. Imported from Dubai, chosen with care, delivered across Tanzania and Kenya.">Wauzaji wa kanzu quality Tanzania. Zinatoka Dubai, zinachaguliwa kwa umakini, zinafika Tanzania nzima na Kenya.</p></div>
      <div><h4 data-en="Shop">Duka</h4><ul>
        <li><a href="mkusanyiko.html?cat=wanaume" data-en="Men">Wanaume</a></li>
        <li><a href="mkusanyiko.html?cat=wanawake" data-en="Women">Wanawake</a></li>
        <li><a href="mkusanyiko.html?cat=couple">Couple Sets</a></li>
        <li><a href="mkusanyiko.html?cat=watoto" data-en="Kids">Watoto</a></li></ul></div>
      <div><h4 data-en="Explore">Gundua</h4><ul>
        <li><a href="index.html#hadithi" data-en="Our Story">Hadithi Yetu</a></li>
        <li><a href="mawasiliano.html#delivery" data-en="Delivery">Usafirishaji</a></li>
        <li><a href="mawasiliano.html#faq" data-en="Questions">Maswali</a></li></ul></div>
      <div><h4 data-en="Reach us">Tufikie</h4><ul>
        <li><a href="${hello}" target="_blank" rel="noopener">+255 672 358 890</a></li>
        <li><a href="${TIKTOK}" target="_blank" rel="noopener">TikTok @al_rijaal_kanzu</a></li>
        <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram @al_rijaal_kanzu</a></li>
        <li>Dar es Salaam, Tanzania</li></ul></div>
    </div>
    <div class="copy"><span>© ${new Date().getFullYear()} Al Rijaal Kanzu</span><span class="copy-right"><span data-en="We dress men and women for success.">Tunawavalisha wanaume na wanawake kwa mafanikio.</span>
      <a class="credit" href="https://wa.me/254791709959?text=${encodeURIComponent('Hi Suheil, nimeona website ya Al Rijaal Kanzu. Nataka website pia.')}" target="_blank" rel="noopener" data-en="Website made by <b>Suheil</b>">Website imetengenezwa na <b>Suheil</b></a></span></div>
  </div>`;
  document.body.append(footer);

  const fab = document.createElement('a');
  fab.className = 'wa-float'; fab.href = hello; fab.target = '_blank'; fab.rel = 'noopener';
  fab.setAttribute('aria-label', 'WhatsApp'); fab.innerHTML = ICONS.wa;
  document.body.append(fab);
}

/* ---------- Language ---------- */
let LANG = 'sw';
try { LANG = localStorage.getItem('ar-lang') || 'sw'; } catch (e) {}

function applyLang(lang) {
  LANG = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-en]').forEach(el => {
    if (el.dataset.sw === undefined) el.dataset.sw = el.innerHTML;
    el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.sw;
  });
  document.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  try { localStorage.setItem('ar-lang', lang); } catch (e) {}
  document.dispatchEvent(new CustomEvent('langchange'));
}

/* ---------- Product cards + modal ---------- */
const t = o => o[LANG] || o.sw;

function cardHTML(p) {
  return `<button class="card reveal" data-id="${p.id}">
    <div class="pic"><img src="img/${p.img}.jpg" alt="${t(p.name)}" loading="lazy"><span class="tag">${t(p.tag)}</span>
    <span class="quick">${LANG === 'en' ? 'View and order' : 'Tazama na agiza'}</span></div>
    <h3>${t(p.name)}</h3><p>${LANG === 'en' ? 'Order on WhatsApp' : 'Agiza kupitia WhatsApp'}</p></button>`;
}

function buildModal() {
  const m = document.createElement('div');
  m.className = 'modal'; m.id = 'modal';
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">
    <div class="pic"><img alt=""></div>
    <div class="info"><button class="x" aria-label="Close">×</button>
      <span class="eyebrow m-tag"></span><h3 class="m-name"></h3><p class="desc m-desc"></p>
      <label class="m-size-lbl"></label><div class="sizes"></div>
      <label class="m-note-lbl"></label><textarea class="m-note"></textarea>
      <a class="btn btn-wa m-go" target="_blank" rel="noopener"></a>
      <p class="note m-hint"></p></div></div>`;
  document.body.append(m);
  m.addEventListener('click', e => { if (e.target === m || e.target.closest('.x')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  return m;
}

let current = null, size = null;
function openModal(id) {
  const p = PRODUCTS.find(x => x.id === id); if (!p) return;
  current = p; size = null;
  const m = document.getElementById('modal') || buildModal();
  const en = LANG === 'en';
  m.querySelector('.pic img').src = `img/${p.img}.jpg`;
  m.querySelector('.pic img').alt = t(p.name);
  m.querySelector('.m-tag').textContent = t(p.tag);
  m.querySelector('.m-name').textContent = t(p.name);
  m.querySelector('.m-desc').textContent = t(p.desc);
  const couple = p.cats.includes('couple');
  m.querySelector('.m-size-lbl').textContent = couple ? (en ? 'Kanzu size' : 'Size ya kanzu') : (en ? 'Choose size' : 'Chagua size');
  m.querySelector('.m-note-lbl').textContent = en ? 'Note (colour, height, delivery town)' : 'Maelezo (rangi, urefu, mji wa kufikishiwa)';
  m.querySelector('.m-note').value = '';
  m.querySelector('.m-note').placeholder = couple
    ? (en ? 'e.g. Abaya size 54, delivery to Mombasa' : 'mf. Size ya abaya 54, nifikishiwe Mombasa')
    : (en ? 'e.g. Cream colour, delivery to Arusha' : 'mf. Rangi cream, nifikishiwe Arusha');
  m.querySelector('.m-hint').textContent = en ? 'Opens WhatsApp with your order ready to send.' : 'Inafungua WhatsApp na oda yako ikiwa tayari kutumwa.';
  const sizes = p.kids ? KID_SIZES : MEN_SIZES;
  const box = m.querySelector('.sizes');
  box.innerHTML = sizes.map(s => `<button type="button">${s}</button>`).join('') + `<button type="button" data-help>${en ? 'Not sure' : 'Sijui size'}</button>`;
  box.querySelectorAll('button').forEach(b => b.onclick = () => {
    box.querySelectorAll('button').forEach(x => x.classList.remove('on'));
    b.classList.add('on'); size = b.hasAttribute('data-help') ? null : b.textContent; updateLink();
  });
  m.querySelector('.m-note').oninput = updateLink;
  updateLink();
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function updateLink() {
  const m = document.getElementById('modal'); if (!m || !current) return;
  const note = m.querySelector('.m-note').value.trim();
  let msg = `Assalamu alaykum Al Rijaal Kanzu 👋\nNimeona hii kwenye website yenu:\n\n*${current.name.sw}*\nSize: ${size || 'Naomba ushauri wa size'}`;
  if (note) msg += `\nMaelezo: ${note}`;
  msg += `\n\nBado ipo? Naomba maelezo ya bei na usafirishaji.`;
  const go = m.querySelector('.m-go');
  go.href = waLink(msg);
  go.innerHTML = `${ICONS.wa}<span>${LANG === 'en' ? 'Order on WhatsApp' : 'Agiza kupitia WhatsApp'}</span>`;
}
function closeModal() {
  const m = document.getElementById('modal'); if (!m) return;
  m.classList.remove('open'); document.body.style.overflow = '';
}

function bindCards(root) {
  root.querySelectorAll('.card').forEach(c => c.addEventListener('click', () => openModal(c.dataset.id)));
  observe(root);
}

/* Home: featured */
function renderFeatured() {
  const el = document.getElementById('featured'); if (!el) return;
  el.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 8).map(cardHTML).join('');
  bindCards(el);
}

/* Collection page */
const CATS = [
  ['all', 'Zote', 'All'], ['wanaume', 'Wanaume', 'Men'], ['wanawake', 'Wanawake', 'Women'],
  ['couple', 'Couple Sets', 'Couple Sets'], ['fullset', 'Joho na Full Sets', 'Joho and Full Sets'], ['watoto', 'Watoto', 'Kids']
];
let activeCat = 'all';
function renderCatalogue() {
  const grid = document.getElementById('catalogue'); if (!grid) return;
  const f = document.getElementById('filters');
  f.innerHTML = CATS.map(([k, sw, en]) => `<button class="chip ${k === activeCat ? 'on' : ''}" data-k="${k}">${LANG === 'en' ? en : sw}</button>`).join('');
  f.querySelectorAll('.chip').forEach(c => c.onclick = () => {
    activeCat = c.dataset.k;
    history.replaceState(null, '', activeCat === 'all' ? 'mkusanyiko.html' : `mkusanyiko.html?cat=${activeCat}`);
    renderCatalogue();
  });
  const list = PRODUCTS.filter(p => activeCat === 'all' || p.cats.includes(activeCat));
  grid.innerHTML = list.length ? list.map(cardHTML).join('') : `<p class="empty">${LANG === 'en' ? 'New pieces coming soon.' : 'Mzigo mpya unakuja hivi karibuni.'}</p>`;
  bindCards(grid);
}

/* ---------- Reveal ---------- */
let io;
function observe(root = document) {
  if (!('IntersectionObserver' in window)) { root.querySelectorAll('.reveal').forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  root.querySelectorAll('.reveal:not(.in)').forEach(e => io.observe(e));
}

/* ---------- Init ---------- */
document.addEventListener('DOMContentLoaded', () => {
  buildChrome();
  const q = new URLSearchParams(location.search).get('cat');
  if (q && CATS.some(c => c[0] === q)) activeCat = q;

  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waLink(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
  document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', ICONS[el.dataset.icon] || ''));

  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
  onScroll(); addEventListener('scroll', onScroll, { passive: true });

  const menu = document.querySelector('.mobile-menu');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    menu.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  document.querySelector('.burger').onclick = () => setMenu(!menu.classList.contains('open'));
  document.querySelector('.menu-overlay').onclick = () => setMenu(false);
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  document.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => applyLang(b.dataset.lang));
  document.addEventListener('langchange', () => { renderFeatured(); renderCatalogue(); if (current && document.getElementById('modal')?.classList.contains('open')) openModal(current.id); });

  applyLang(LANG);
  observe();
});
