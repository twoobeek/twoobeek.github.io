// ─────────────────────────────────────────────────────────────────────────────
// IMAGE DATA
// Each entry needs:
//   src        – path to the full-size image, used in the lightbox (relative to index.html, or a full URL)
//   thumb      – optional smaller/compressed image used in the grid (falls back to src)
//   width      – actual pixel width  of the image  (used for aspect ratio only)
//   height     – actual pixel height of the image  (used for aspect ratio only)
//   alt        – short description (good for accessibility / SEO)
//   title      – long title shown in the lightbox
//   shortTitle – short title shown on the unfocused thumbnail (falls back to title)
//                if title is missing, shortTitle is used in both places
//   rotateWords – optional, e.g. { Wolf: -90 } rotates the word "Wolf" by
//                 -90deg (counterclockwise) when shown in the lightbox title
//   description – optional, small text shown below the title in the lightbox
//                 can also be a list of variants, one picked at random each
//                 time the picture is opened, e.g.
//                   ["Text A", "Text B"]                          – 50% / 50%
//                   [{ text: "Common", weight: 9 }, "Rare"]       – 90% / 10%
//                 plain strings have weight 1
// ─────────────────────────────────────────────────────────────────────────────
const IMAGES = [
  { src: "images/bad_dream.png", thumb: "images/thumbs/bad_dream.webp", width: 1391, height: 1833, title: "Bad Dream", alt: "Bad Dream" },
  { src: "images/i_m_cooked.png", thumb: "images/thumbs/i_m_cooked.webp", width: 1379, height: 2273, title: "Man, I'm Cooked", shortTitle: "I'm Cooked", alt: "I'm Cooked" },
  { src: "images/mindreader.png", thumb: "images/thumbs/mindreader.webp", width: 2561, height: 1941, title: "Mindreader", alt: "Mindreader" },
  { src: "images/watermelon_hat.png", thumb: "images/thumbs/watermelon_hat.webp", width: 1162, height: 1492, title: "A Watermelon Hat", shortTitle: "Watermelon Hat", alt: "Watermelon Hat" },
  { src: "images/toa_tahu_mata_sam.png", thumb: "images/thumbs/toa_tahu_mata_sam.webp", width: 1667, height: 2120, title: "Toa Tahu Mata Sam", alt: "Toa Tahu Mata Sam" },
  { src: "images/milky_way.png", thumb: "images/thumbs/milky_way.webp", width: 1457, height: 610, title: "Milky Way", alt: "Milky Way", description: "The global (international) version." },
  { src: "images/inoperable_brainfrog.png", thumb: "images/thumbs/inoperable_brainfrog.webp", width: 1197, height: 1545, title: "Inoperable Brainfrog", alt: "Inoperable Brainfrog" },
  { src: "images/wolfman.png", thumb: "images/thumbs/wolfman.webp", width: 945, height: 414, title: "Wolf Man", alt: "Wolf Man", rotateWords: { Man: -90 } },
  { src: "images/earth_angel.png", thumb: "images/thumbs/earth_angel.webp", width: 1728, height: 1647, title: "Earth Angel Defeating Duck O'Devil", shortTitle: "Earth Angel", alt: "Earth Angel", description: "You may not be able to hear it, but Halo the Living Nimbus exclaims: \"Yeah, dude! Get that fucking bastard! Gut the fucker! Cut its throat! Spill its blood!\"" },
  { src: "images/leonardo.png", thumb: "images/thumbs/leonardo.webp", width: 641, height: 581, title: "Leonardo da Vinci", shortTitle: "Leonardo", alt: "Leonardo", description: "Self-portrait, 1998, Oil on oak panel, Seattle Art Museum." },
  { src: "images/caught_your_eye.png", thumb: "images/thumbs/caught_your_eye.webp", width: 1589, height: 957, title: "caught your eye", alt: "caught your eye" },
  { src: "images/phoenix.png", thumb: "images/thumbs/phoenix.webp", width: 420, height: 662, title: "\u706b\u306e\u9ce5", alt: "\u706b\u306e\u9ce5" },
  { src: "images/okko.png", thumb: "images/thumbs/okko.webp", width: 1155, height: 1510, title: "OKKO Hotels", shortTitle: "OKKO", alt: "OKKO", description: [{ text: "Les hôtels des voyageurs casaniers.", weight: 99 }, { text: "Я хочу разложиться на двое,\nСам с собой говорить обо всём,\nИ кружиться черной вороной,\nНад могилой где я погребён.", weight: 1 }] },
];

// ─────────────────────────────────────────────────────────────────────────────
// RENDER GALLERY  (masonry via CSS columns)
// ─────────────────────────────────────────────────────────────────────────────
// ── Text our fonts can't draw (e.g. Japanese) falls back to the system font,
// which is much thinner than Fraunces/Caveat. Such runs get the "fb" class,
// which thickens them (see style.css). Latin, Greek and Cyrillic are left out:
// our fonts or the serif fallbacks before the system font draw them bold.
const FALLBACK_RUN = /((?:[^\p{sc=Latin}\p{sc=Greek}\p{sc=Cyrillic}\p{sc=Common}\p{sc=Inherited}]|[\u3000-\u303F\u30FC\uFF00-\uFFEF])+)/u;

function appendText(parent, text) {
  text.split(FALLBACK_RUN).forEach((part, i) => {
    if (!part) return;
    if (i % 2) {
      const span = document.createElement('span');
      span.className = 'fb';
      span.textContent = part;
      parent.appendChild(span);
    } else {
      parent.appendChild(document.createTextNode(part));
    }
  });
}

function setText(el, text) {
  el.textContent = '';
  appendText(el, text);
}

function renderGallery() {
  const container = document.getElementById('gallery');
  container.innerHTML = '';

  let bgTitle = document.getElementById('bg-title');
  if (!bgTitle) {
    bgTitle = document.createElement('div');
    bgTitle.id = 'bg-title';
    document.body.appendChild(bgTitle);
  }


  IMAGES.forEach((item, idx) => {
    const fig = document.createElement('figure');
    fig.className = 'g-item';
    const rx = 2 + Math.random() * 3;
    const ry = 2 + Math.random() * 3;
    const startAngle = Math.random() * Math.PI * 2;
    const dir = Math.random() < 0.5 ? 1 : -1;
    for (let i = 0; i < 8; i++) {
      const a = startAngle + dir * (i / 8) * Math.PI * 2;
      fig.style.setProperty(`--cx${i}`, `${(rx * Math.cos(a)).toFixed(2)}px`);
      fig.style.setProperty(`--cy${i}`, `${(ry * Math.sin(a)).toFixed(2)}px`);
    }
    fig.style.setProperty('--float-dur', `${(4 + Math.random() * 3).toFixed(1)}s`);
    fig.style.setProperty('--float-delay', `-${(Math.random() * 7).toFixed(1)}s`);

    const randomAngle = () => (Math.random() * 1.8 + 0.7) * (Math.random() < 0.5 ? 1 : -1);
    fig.addEventListener('mouseenter', () => {
      fig.style.setProperty('--hover-rotate', `${randomAngle().toFixed(1)}deg`);
      setText(bgTitle, item.title || item.shortTitle);
      bgTitle.classList.add('visible');
    });
    fig.addEventListener('mouseleave', () => bgTitle.classList.remove('visible'));
    fig.addEventListener('focus', () => {
      fig.style.setProperty('--hover-rotate', `${randomAngle().toFixed(1)}deg`);
      setText(bgTitle, item.title || item.shortTitle);
      bgTitle.classList.add('visible');
    });
    fig.addEventListener('blur', () => bgTitle.classList.remove('visible'));
    fig.setAttribute('role', 'button');
    fig.setAttribute('tabindex', '0');
    fig.setAttribute('aria-label', item.alt || `Photo ${idx + 1}`);

    const img = document.createElement('img');
    img.alt = item.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('load', () => img.classList.add('visible'));
    img.width  = item.width;
    img.height = item.height;
    img.style.maxWidth = `${Math.max(item.width, 2000)}px`;
    img.draggable = false;
    img.src = item.thumb || item.src;

    const caption = document.createElement('span');
    caption.className = 'g-caption';
    const inner = document.createElement('span');
    inner.className = 'g-caption-inner';
    const captionText = item.shortTitle || item.title;
    for (const char of captionText) {
      const s = document.createElement('span');
      s.textContent = char;
      if (FALLBACK_RUN.test(char)) s.classList.add('fb');
      if (char.trim()) s.style.color = randomColor();
      inner.appendChild(s);
    }
    caption.appendChild(inner);

    fig.appendChild(img);
    fig.appendChild(caption);

    fig.addEventListener('click', () => { openedViaKeyboard = false; openLightbox(idx); });
    fig.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault(); // otherwise this same keypress also activates the close button, which gets focus on open
      openedViaKeyboard = true;
      openLightbox(idx);
    });

    container.appendChild(fig);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// LIGHTBOX
// ─────────────────────────────────────────────────────────────────────────────
let currentIdx = 0;
let prevFocus = null;
let openedViaKeyboard = false;

const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lb-img');
const lbCounter = lightbox.querySelector('.lb-counter');
const lbTitle   = document.getElementById('lb-title');
const lbDescription = document.getElementById('lb-description');
const lbBg      = document.getElementById('lb-bg');
const lbSpinner = lightbox.querySelector('.lb-spinner');
const lbClose   = lightbox.querySelector('.lb-close');

function slugFor(item) {
  return item.src.split('/').pop().replace(/\.[^.]+$/, '');
}

function indexForSlug(slug) {
  return IMAGES.findIndex(item => slugFor(item) === slug);
}

function openLightbox(index, { updateHash = true } = {}) {
  prevFocus = document.activeElement;
  currentIdx = index;
  loadLightboxImage();
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lbClose.focus();
  if (updateHash) history.pushState(null, '', `#${slugFor(IMAGES[index])}`);
}

function closeLightbox({ updateHash = true } = {}) {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lbImg.src = '';
  if (prevFocus && openedViaKeyboard) prevFocus.focus();
  if (updateHash && location.hash) history.pushState(null, '', location.pathname + location.search);
}

function loadLightboxImage(delta = 0) {
  const item = IMAGES[currentIdx];

  lbImg.classList.remove('visible', 'slide-from-left', 'slide-from-right');
  if (delta > 0) lbImg.classList.add('slide-from-right');
  else if (delta < 0) lbImg.classList.add('slide-from-left');
  lbSpinner.classList.remove('hidden');

  const bgSrc = item.thumb || item.src;

  lbImg.onload = () => {
    lbSpinner.classList.add('hidden');
    // Batch image reveal and background swap into the same animation frame
    // so both GPU layers update together — prevents the "different layers
    // appearing at different times" flicker on WebKit/DDG.
    requestAnimationFrame(() => {
      lbImg.classList.add('visible');
      lbBg.style.backgroundImage = `url(${bgSrc})`;
    });
  };
  lbImg.onerror = () => {
    lbSpinner.classList.add('hidden');
    lbBg.style.backgroundImage = `url(${bgSrc})`;
  };

  lbImg.alt = item.alt;
  lbImg.style.maxWidth = `min(100%, ${item.width}px)`;
  lbImg.style.maxHeight = `min(100%, ${item.height}px)`;
  lbImg.src = item.src;

  new Image().src = bgSrc; // warm the cache so bg is ready when lbImg loads
  renderLightboxTitle(item);
  setText(lbDescription, pickDescription(item.description));
  lbCounter.textContent = `${currentIdx + 1} / ${IMAGES.length}`;
}

function pickDescription(desc) {
  if (!Array.isArray(desc)) return desc || '';
  const variants = desc.map(v => typeof v === 'string' ? { text: v, weight: 1 } : v);
  const total = variants.reduce((sum, v) => sum + (v.weight ?? 1), 0);
  let r = Math.random() * total;
  for (const v of variants) {
    r -= v.weight ?? 1;
    if (r < 0) return v.text;
  }
  return variants.length ? variants[variants.length - 1].text : '';
}

function renderLightboxTitle(item) {
  const text = item.title || item.shortTitle;
  const rotateWords = item.rotateWords || {};
  lbTitle.innerHTML = '';
  const words = text.split(' ');
  const rotatedSpans = [];
  words.forEach((word, i) => {
    if (rotateWords[word] !== undefined) {
      const span = document.createElement('span');
      appendText(span, word);
      span.style.display = 'inline-block';
      span.style.whiteSpace = 'nowrap';
      span.style.verticalAlign = 'middle';
      span.classList.add('lb-title-rotated-word');
      lbTitle.appendChild(span);
      rotatedSpans.push({ span, deg: rotateWords[word] });
    } else {
      appendText(lbTitle, word);
    }
    if (i < words.length - 1) lbTitle.appendChild(document.createTextNode(' '));
  });

  // swap width/height to the word's natural size *before* rotating, so the
  // line reserves the post-rotation footprint instead of the pre-rotation one
  rotatedSpans.forEach(({ span, deg }) => {
    const w = span.offsetWidth;
    const h = span.offsetHeight;
    span.style.width  = `${h}px`;
    span.style.height = `${w}px`;
    span.style.transform = `rotate(${deg}deg)`;
  });
}

function navigate(delta) {
  const next = currentIdx + delta;
  if (next >= 0 && next < IMAGES.length) {
    currentIdx = next;
    loadLightboxImage(delta);
    history.pushState(null, '', `#${slugFor(IMAGES[currentIdx])}`);
  }
}

// Lightbox event listeners
lbClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
  if (e.target.closest('.lb-close')) return;
  if (Date.now() < suppressClickUntil) return;
  const half = window.innerWidth / 2;
  navigate(e.clientX < half ? -1 : 1);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowLeft')  navigate(-1);
  if (e.key === 'ArrowRight') navigate(1);
});

// Touch swipe support
let touchX = 0;
let touchY = 0;
let isMultiTouch = false;
let suppressClickUntil = 0;
lightbox.addEventListener('touchstart', (e) => {
  isMultiTouch = e.touches.length > 1;
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
lightbox.addEventListener('touchmove', (e) => {
  if (e.touches.length > 1) isMultiTouch = true;
}, { passive: true });
lightbox.addEventListener('touchend', (e) => {
  // after a pinch/multi-touch gesture, the browser may fire a synthetic
  // "click" afterwards — ignore it instead of letting it navigate
  suppressClickUntil = Date.now() + 500;
  const wasMultiTouch = isMultiTouch;
  if (e.touches.length === 0) isMultiTouch = false; // all fingers lifted — reset for next gesture
  if (wasMultiTouch) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) navigate(dx < 0 ? 1 : -1);
}, { passive: true });

// ─────────────────────────────────────────────────────────────────────────────
// INIT
// ─────────────────────────────────────────────────────────────────────────────
const TITLE_COLORS_LIGHT = ['#FDC300', '#C73D1D', '#19519F', '#C75C7A', '#1C7436', '#14263E', '#C6B290', '#FA2500', '#556975'];
const TITLE_COLORS_DARK  = ['#FF0000', '#FF6600', '#FFFF00', '#00FF00', '#00FFFF', '#0088FF', '#FF00FF', '#FF0088', '#FFFFFF', '#FF3300', '#00FF88', '#FF44AA'];

function randomColor() {
  const palette = document.body.classList.contains('dark-mode') ? TITLE_COLORS_DARK : TITLE_COLORS_LIGHT;
  return palette[Math.floor(Math.random() * palette.length)];
}

function reshuffleColors() {
  document.querySelectorAll('.g-caption-inner span').forEach(span => {
    if (span.textContent.trim()) span.style.color = randomColor();
  });
}

let colorInterval = null;
function startColorInterval() {
  clearInterval(colorInterval);
  colorInterval = setInterval(reshuffleColors, document.body.classList.contains('dark-mode') ? 130 : 400);
}

renderGallery();
startColorInterval();
startBoil();
startLetterFlips();

// Rotated title words are measured, so re-measure once the real font has arrived.
document.fonts?.ready.then(() => {
  if (lightbox.classList.contains('open')) renderLightboxTitle(IMAGES[currentIdx]);
});

// ── Title outlines wobble constantly, at a stop-motion frame rate ──
function startBoil() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  setInterval(() => {
    if (document.hidden) return;
    frame = (frame + 1) % 3;
    document.documentElement.dataset.boil = frame;
  }, 167);
}

// ── Random wordmark letters briefly flip to a form with a random palette colour ──
function startLetterFlips() {
  const letters = [...document.querySelectorAll('.wm-letter')];
  const pickColor = letter => letter.style.setProperty('--flip', randomColor());
  letters.forEach(letter => letter.addEventListener('mouseenter', () => pickColor(letter)));

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const flip = () => {
    if (!document.hidden) {
      const idle = letters.filter(l => !l.classList.contains('is-flipped'));
      const count = Math.random() < 0.25 ? 2 : 1;
      for (let i = 0; i < count && idle.length; i++) {
        const [letter] = idle.splice(Math.floor(Math.random() * idle.length), 1);
        pickColor(letter);
        letter.classList.add('is-flipped');
        setTimeout(() => letter.classList.remove('is-flipped'), 120 + Math.random() * 130);
      }
    }
    setTimeout(flip, 8000 + Math.random() * 8000);
  };
  flip();
}

// ── Dark mode toggle ──
const darkModeBtn = document.getElementById('dark-mode-btn');

function setDarkMode(on) {
  document.body.classList.toggle('dark-mode', on);
  darkModeBtn.textContent = on ? 'Light Mode' : 'Dark Mode';
  try { localStorage.setItem('darkMode', on ? '1' : '0'); } catch {}
  startColorInterval();
}

// localStorage can throw when storage is blocked (e.g. some private modes)
let initDark = false;
try { initDark = localStorage.getItem('darkMode') === '1'; } catch {}
if (initDark) setDarkMode(true);
else darkModeBtn.textContent = 'Dark Mode';

darkModeBtn.addEventListener('click', () => setDarkMode(!document.body.classList.contains('dark-mode')));

// ─────────────────────────────────────────────────────────────────────────────
// DEEP LINKING (#picture_name opens that picture, like clicking its thumbnail)
// ─────────────────────────────────────────────────────────────────────────────
function applyHash() {
  const slug = decodeURIComponent(location.hash.slice(1));
  if (!slug) {
    if (lightbox.classList.contains('open')) closeLightbox({ updateHash: false });
    return;
  }
  const idx = indexForSlug(slug);
  if (idx === -1) return;
  if (lightbox.classList.contains('open') && idx === currentIdx) return;
  openedViaKeyboard = false;
  openLightbox(idx, { updateHash: false });
}

window.addEventListener('popstate', applyHash);
window.addEventListener('hashchange', applyHash);
applyHash();

// When the browser restores this page from the back-forward cache (bfcache),
// JS state is frozen in place — if the lightbox was mid-close, overflow:hidden
// can be stuck. Reset it on every page restore.
window.addEventListener('pageshow', (e) => {
  if (e.persisted && !lightbox.classList.contains('open')) {
    document.body.style.overflow = '';
  }
});

// Disable "Open/Save Image" right-click menu on the photos
document.addEventListener('contextmenu', (e) => {
  if (e.target.closest('#gallery img, #lb-img')) e.preventDefault();
});

// ─────────────────────────────────────────────────────────────────────────────
// BACKGROUND PREFETCH
// Quietly warms the browser cache with full-size images one at a time during
// idle moments, so by the time a picture is clicked it likely opens instantly.
// ─────────────────────────────────────────────────────────────────────────────
function prefetchFullImages() {
  const conn = navigator.connection;
  if (conn && (conn.saveData || /2g/.test(conn.effectiveType || ''))) return;

  let i = 0;
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));

  function next() {
    if (i >= IMAGES.length) return;
    const img = new Image();
    if ('fetchPriority' in img) img.fetchPriority = 'low';
    img.decoding = 'async';
    img.onload = img.onerror = () => idle(next);
    img.src = IMAGES[i++].src;
  }
  idle(next);
}

window.addEventListener('load', prefetchFullImages);

// ─────────────────────────────────────────────────────────────────────────────
// GRAIN OVERLAY
// Small canvas stretched to fill the viewport, redrawn at ~12fps via rAF.
// rAF pauses automatically when the tab is hidden, saving battery.
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  const GRAIN_SIZE = 256;
  const INTERVAL   = 1000 / 12; // ~12fps

  const canvas = document.createElement('canvas');
  canvas.width  = GRAIN_SIZE;
  canvas.height = GRAIN_SIZE;
  canvas.style.cssText = [
    'position:fixed', 'inset:0', 'width:100%', 'height:100%',
    'pointer-events:none', 'z-index:0', 'opacity:0.035',
  ].join(';');
  document.body.appendChild(canvas);

  const ctx  = canvas.getContext('2d');
  const data = ctx.createImageData(GRAIN_SIZE, GRAIN_SIZE);
  const buf  = data.data;

  let last = 0;
  function tick(ts) {
    if (ts - last >= INTERVAL) {
      last = ts;
      for (let i = 0; i < buf.length; i += 4) {
        const v = Math.random() * 255 | 0;
        buf[i] = buf[i + 1] = buf[i + 2] = v;
        buf[i + 3] = 255;
      }
      ctx.putImageData(data, 0, 0);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}());
