// nf-loadingscreen by NOTFOUND STUDIOS - https://notfoundstudio.dev - see LICENSE
// Settings are in config.js.

const $ = (id) => document.getElementById(id);
const video = $('bg');
const btn = $('sound');
const T = CONFIG.text;

// The music comes from the video itself, or from a separate file (CONFIG.music) when the
// video has no audio track. `out` is whichever element makes the sound.
const out = CONFIG.music ? new Audio(CONFIG.music) : video;
if (CONFIG.music) { out.loop = true; video.muted = true; }

$('name').textContent = CONFIG.name;
$('soundKey').textContent = T.key;
$('status').textContent = T.loading;
if (CONFIG.logo) {
  const logo = document.createElement('img');
  logo.className = 'logo';
  logo.alt = '';
  logo.src = CONFIG.logo;
  $('name').before(logo);
}

/* ---------- video + sound ---------- */
let soundOn = true; // always starts on; Space toggles

function renderSound() {
  out.muted = !soundOn;
  btn.classList.toggle('off', !soundOn);
  btn.setAttribute('aria-pressed', String(soundOn));
  $('soundLabel').textContent = soundOn ? T.soundOn : T.soundOff;
}

function setSound(on) {
  soundOn = on;
  renderSound();
  if (on && out.paused) out.play().catch(() => {});
}

out.volume = CONFIG.volume;
video.src = CONFIG.video;
video.addEventListener('canplay', () => video.classList.add('on'), { once: true });
video.addEventListener('error', () => video.classList.remove('on'));
renderSound();

out.play().catch(() => {
  // autoplay with audio blocked: fall back to muted playback, user can unmute
  soundOn = false;
  renderSound();
  out.play().catch(() => {});
});
if (out !== video) video.play().catch(() => {});

btn.addEventListener('click', () => { setSound(!soundOn); btn.blur(); });
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat) {
    e.preventDefault();
    setSound(!soundOn);
  }
});

/* ---------- progress ---------- */
let target = 0;   // real value (0-1)
let shown = 0;    // eased value

function setTarget(v) { target = Math.max(target, Math.min(1, v)); }

function frame() {
  shown += (target - shown) * 0.08;
  if (target - shown < 0.0005) shown = target;
  const p = shown * 100;
  $('pct').textContent = Math.round(p);
  $('fill').style.width = p + '%';
  $('head').style.left = p + '%';
  if (shown >= 1 && !document.body.classList.contains('ready')) {
    document.body.classList.add('ready');
    $('status').textContent = T.ready;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// FiveM sends loadProgress with loadFraction 0..1
window.addEventListener('message', (e) => {
  if (!e.data) return;
  if (e.data.eventName === 'loadProgress') setTarget(e.data.loadFraction);
  if (e.data.eventName === 'fadeOut') fadeOut();
});

// sent by client.lua right before the screen is closed
function fadeOut() {
  document.body.classList.add('out');
  const t = setInterval(() => {
    out.volume = Math.max(0, out.volume - CONFIG.volume / 8);
    if (out.volume === 0) clearInterval(t);
  }, 100);
}

/* ---------- credit ----------
   The NOTFOUND STUDIOS credit is part of the license terms (see LICENSE).
   It is rebuilt if it is removed or hidden. This is a deterrent, not DRM. */
function ensureCredit() {
  let el = $('nf-credit');
  if (el && el.isConnected && el.offsetWidth > 0 && el.offsetHeight > 0 &&
      el.textContent.trim() === 'notfoundstudio.dev' && +getComputedStyle(el).opacity >= 0.5) return;
  if (el) el.remove();
  el = document.createElement('a');
  el.id = 'nf-credit';
  el.className = 'credit';
  el.setAttribute('aria-label', 'NOTFOUND STUDIOS');
  el.innerHTML = '<img src="img/404.png" alt="404"><span>notfoundstudio.dev</span>';
  el.style.cssText = 'display:flex!important;visibility:visible!important;opacity:.8!important;';
  (document.querySelector('.meter-row') || document.body).appendChild(el);
}
ensureCredit();
new MutationObserver(ensureCredit).observe(document.documentElement, {
  childList: true, subtree: true, attributes: true
});
setInterval(ensureCredit, 2000);

// Browser preview only: index.html?demo
if (new URLSearchParams(location.search).has('demo')) {
  let f = 0;
  const t = setInterval(() => {
    f += 0.01;
    setTarget(f);
    if (f >= 1) clearInterval(t);
  }, 90);
}
