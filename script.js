// ===== Refinação de Portfólio =====
// Grade de números no estilo "Macrodata Refinement": os números crescem perto
// do mouse, alguns grupos "estranhos" tremem e, ao serem clicados, voam para
// uma das pastas, enchendo a barra de progresso (salva no navegador).

const STORE = 'refinacao-progresso-v1';
const RADIUS = 130; // raio (px) da "lupa" do mouse
const ACTIVE_GROUPS = 3; // quantos grupos estranhos ficam na tela ao mesmo tempo
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const gridEl = document.getElementById('grid');
const totalEl = document.getElementById('total');
const hexEl = document.getElementById('hex');
const bins = [...document.querySelectorAll('.bin')];

let cells = [];
let cols = 0;
let rows = 0;
let nextGroupId = 0;
const mouse = { x: -9999, y: -9999 };

const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
const progress = Array.isArray(saved) && saved.length === 5 ? saved : [0, 0, 0, 0, 0];
const returning = saved !== null;

const digit = () => String(Math.floor(Math.random() * 10));

// ---------- Grade ----------
function build() {
  const w = gridEl.clientWidth;
  const h = gridEl.clientHeight;
  const size = w < 600 ? 34 : 50;
  cols = Math.max(6, Math.floor(w / size));
  rows = Math.max(4, Math.floor(h / size));
  gridEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  gridEl.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  const frag = document.createDocumentFragment();
  cells = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const el = document.createElement('span');
      el.className = 'n';
      el.textContent = digit();
      el.dataset.i = cells.length;
      el.style.setProperty('--d', `${(-Math.random() * 1.4).toFixed(2)}s`);
      frag.appendChild(el);
      cells.push({ el, r, c, group: -1, busy: false, s: 1, cx: 0, cy: 0 });
    }
  }
  gridEl.replaceChildren(frag);
  measure();
  for (let i = 0; i < ACTIVE_GROUPS; i++) makeGroup();
}

function measure() {
  for (const k of cells) {
    const b = k.el.getBoundingClientRect();
    k.cx = b.left + b.width / 2;
    k.cy = b.top + b.height / 2;
  }
}

function makeGroup() {
  const id = nextGroupId++;
  const r0 = 1 + Math.floor(Math.random() * Math.max(1, rows - 2));
  const c0 = 1 + Math.floor(Math.random() * Math.max(1, cols - 2));
  let count = 0;
  for (const k of cells) {
    const near = Math.abs(k.r - r0) <= 1 && Math.abs(k.c - c0) <= 1;
    if (near && k.group === -1 && !k.busy && (Math.random() < 0.7 || (k.r === r0 && k.c === c0))) {
      k.group = id;
      k.el.classList.add('bad');
      count++;
    }
  }
  if (count === 0) setTimeout(makeGroup, 300);
}

// ---------- Refinar ----------
function refine(groupId) {
  const members = cells.filter((k) => k.group === groupId);
  if (!members.length) return;

  const b = Math.floor(Math.random() * bins.length);
  const target = bins[b].getBoundingClientRect();
  const tx = target.left + target.width / 2;
  const ty = target.top + 10;

  bins[b].classList.add('open');
  for (const k of members) {
    k.busy = true;
    k.el.classList.remove('bad');
    k.el.classList.add('flying');
    k.el.style.translate = `${tx - k.cx}px ${ty - k.cy}px`;
  }

  setTimeout(() => {
    for (const k of members) {
      k.el.classList.remove('flying');
      k.el.style.translate = '';
      k.el.textContent = digit();
      k.group = -1;
      k.busy = false;
    }
    bins[b].classList.remove('open');
    progress[b] = Math.min(100, progress[b] + 5 + Math.floor(Math.random() * 8));
    localStorage.setItem(STORE, JSON.stringify(progress));
    renderProgress();
    setTimeout(makeGroup, 600);
  }, reduceMotion ? 50 : 750);
}

function renderProgress() {
  bins.forEach((bin, i) => {
    bin.querySelector('.bin__fill').style.width = `${progress[i]}%`;
    bin.querySelector('.bin__pct').textContent = `${progress[i]}%`;
  });
  totalEl.textContent = Math.round(progress.reduce((a, b) => a + b, 0) / progress.length);
}

// ---------- Lupa do mouse ----------
function frame() {
  for (const k of cells) {
    if (k.busy) continue;
    const d = Math.hypot(k.cx - mouse.x, k.cy - mouse.y);
    const s = 1 + Math.max(0, 1 - d / RADIUS) * 1.6;
    if (Math.abs(s - k.s) > 0.01) {
      k.s = s;
      k.el.style.setProperty('--s', s.toFixed(3));
    }
  }
  requestAnimationFrame(frame);
}

const hex = (n) => '0x' + Math.max(0, Math.round(n)).toString(16).toUpperCase().padStart(6, '0');

addEventListener('pointermove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  hexEl.textContent = `${hex(e.clientX * 977)} : ${hex(e.clientY * 613)}`;
});
document.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });

gridEl.addEventListener('click', (e) => {
  const el = e.target.closest('.n');
  if (!el) return;
  const k = cells[el.dataset.i];
  if (k && k.group !== -1 && !k.busy) refine(k.group);
});

let resizeTimer;
addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(build, 200);
});

// ---------- Pastas / janela de arquivo ----------
const fileDlg = document.getElementById('file');
const fileTitle = document.getElementById('file-title');
const fileBody = document.getElementById('file-body');

bins.forEach((bin) => {
  bin.addEventListener('click', () => {
    const id = bin.dataset.section;
    fileTitle.textContent = bin.querySelector('.bin__label').textContent;
    fileBody.replaceChildren(document.getElementById(`tpl-${id}`).content.cloneNode(true));
    fileDlg.showModal();
  });
});
document.getElementById('file-close').addEventListener('click', () => fileDlg.close());
fileDlg.addEventListener('click', (e) => { if (e.target === fileDlg) fileDlg.close(); });

// ---------- Boot ----------
const boot = document.getElementById('boot');
const bootMsg = document.getElementById('boot-msg');
const message = returning
  ? 'Que bom que você voltou. Seu progresso de refinamento foi preservado.'
  : 'Bem-vindo(a). Seu trabalho aqui é misterioso e importante.';

function typeMessage(i = 0) {
  bootMsg.textContent = message.slice(0, i);
  if (i < message.length) setTimeout(() => typeMessage(i + 1), reduceMotion ? 0 : 35);
}

function start() {
  if (boot.classList.contains('hidden')) return;
  boot.classList.add('hidden');
  document.removeEventListener('keydown', onBootKey);
  measure();
}
function onBootKey(e) { if (e.key === 'Enter') start(); }

document.getElementById('boot-start').addEventListener('click', start);
document.addEventListener('keydown', onBootKey);

// ---------- Início ----------
build();
renderProgress();
typeMessage();
requestAnimationFrame(frame);
