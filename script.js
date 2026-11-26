// ===== Refinação de Portfólio =====
// Grade de números no monitor: os números crescem perto do mouse, grupos
// "estranhos" tremem e, ao serem clicados, voam para uma das pastas,
// enchendo a barra de progresso (salva no navegador).

const STORE = 'refinacao-progresso-v2';
const ACTIVE_GROUPS = 3;

const gridEl = document.getElementById('grid');
const totalEl = document.getElementById('total');
const introEl = document.getElementById('intro');
const bins = [...document.querySelectorAll('.bin')];
const doneEl = document.getElementById('done');

let cells = [];
let cols = 0;
let rows = 0;
let nextGroupId = 0;
let radius = 90;
// posição do mouse relativa à grade
const mouse = { x: -9999, y: -9999 };

const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
const progress = Array.isArray(saved) && saved.length === 5 ? saved : [0, 0, 0, 0, 0];

const digit = () => String(Math.floor(Math.random() * 10));

// ---------- Grade ----------
function build() {
  const w = gridEl.clientWidth;
  const h = gridEl.clientHeight;
  const size = w < 600 ? 40 : 58;
  cols = Math.max(6, Math.floor(w / size));
  rows = Math.max(4, Math.floor(h / size));
  radius = w < 600 ? 90 : 160;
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
      el.style.setProperty('--c', c + r);
      el.style.setProperty('--f', `${(-Math.random() * 4).toFixed(2)}s`);
      el.style.setProperty('--d', `${(-Math.random() * 1.8).toFixed(2)}s`);
      frag.appendChild(el);
      cells.push({ el, r, c, group: -1, busy: false, s: 1, x: 0, y: 0 });
    }
  }
  gridEl.replaceChildren(frag);
  measure();
  if (!isComplete()) spawnGroups();
}

function spawnGroups() {
  for (let i = 0; i < ACTIVE_GROUPS; i++) makeGroup();
}

// guarda o centro de cada número relativo à grade (não muda com a rolagem)
function measure() {
  const g = gridEl.getBoundingClientRect();
  for (const k of cells) {
    const b = k.el.getBoundingClientRect();
    k.x = b.left - g.left + b.width / 2;
    k.y = b.top - g.top + b.height / 2;
  }
}

// área do texto central, relativa à grade (os grupos não nascem atrás dele)
function introBox() {
  const g = gridEl.getBoundingClientRect();
  const b = introEl.getBoundingClientRect();
  return { l: b.left - g.left - 30, r: b.right - g.left + 30, t: b.top - g.top - 30, b: b.bottom - g.top + 30 };
}

function makeGroup() {
  const id = nextGroupId++;
  const box = introBox();
  let r0;
  let c0;
  for (let tries = 0; tries < 40; tries++) {
    r0 = 1 + Math.floor(Math.random() * Math.max(1, rows - 2));
    c0 = 1 + Math.floor(Math.random() * Math.max(1, cols - 2));
    const center = cells[r0 * cols + c0];
    const inside = center.x > box.l && center.x < box.r && center.y > box.t && center.y < box.b;
    if (!inside) break;
  }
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
// o grupo inteiro voa para UMA pasta sorteada (entre as que não estão cheias)
// e enche um terço dela: 3 cliques completam cada pasta
const STEP = 34;

function refine(groupId) {
  const members = cells.filter((k) => k.group === groupId);
  if (!members.length) return;

  const open = progress.map((p, i) => i).filter((i) => progress[i] < 100);
  if (!open.length) return;
  const b = open[Math.floor(Math.random() * open.length)];

  const g = gridEl.getBoundingClientRect();
  const t = bins[b].getBoundingClientRect();
  const tx = t.left - g.left + t.width / 2;
  const ty = t.top - g.top + 6;

  bins[b].classList.add('open');
  for (const k of members) {
    k.busy = true;
    k.el.classList.remove('bad');
    k.el.classList.add('flying');
    k.el.style.translate = `${tx - k.x}px ${ty - k.y}px`;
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
    progress[b] = Math.min(100, progress[b] + STEP);
    localStorage.setItem(STORE, JSON.stringify(progress));
    renderProgress();
    if (isComplete()) complete();
    else setTimeout(makeGroup, 400);
  }, 750);
}

function renderProgress() {
  bins.forEach((bin, i) => {
    bin.querySelector('.bin__fill').style.width = `${progress[i]}%`;
    bin.querySelector('.bin__pct').textContent = `${progress[i]}%`;
  });
  totalEl.textContent = Math.floor(progress.reduce((a, b) => a + b, 0) / progress.length);
}

// ---------- Arquivo concluído ----------
const isComplete = () => progress.every((p) => p >= 100);

function complete(instant = false) {
  for (const k of cells) {
    k.group = -1;
    k.el.classList.remove('bad');
  }
  if (instant) {
    showDone();
    return;
  }
  gridEl.classList.add('celebrate');
  setTimeout(showDone, 1200);
}

function showDone() {
  doneEl.hidden = false;
  introEl.classList.add('is-done');
}

document.getElementById('again').addEventListener('click', () => {
  progress.fill(0);
  localStorage.setItem(STORE, JSON.stringify(progress));
  renderProgress();
  doneEl.hidden = true;
  introEl.classList.remove('is-done');
  gridEl.classList.remove('celebrate');
  spawnGroups();
});

// ---------- Lupa do mouse ----------
function frame() {
  for (const k of cells) {
    if (k.busy) continue;
    const d = Math.hypot(k.x - mouse.x, k.y - mouse.y);
    const s = 1 + Math.max(0, 1 - d / radius) * 1.6;
    if (Math.abs(s - k.s) > 0.01) {
      k.s = s;
      k.el.style.setProperty('--s', s.toFixed(3));
    }
  }
  requestAnimationFrame(frame);
}

addEventListener('pointermove', (e) => {
  const g = gridEl.getBoundingClientRect();
  mouse.x = e.clientX - g.left;
  mouse.y = e.clientY - g.top;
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

// ---------- Aparecer ao rolar ----------
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.add('visible');
    const bar = entry.target.querySelector('.skill__bar span');
    if (bar) bar.style.width = `${entry.target.dataset.level}%`;
    observer.unobserve(entry.target);
  }
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// ---------- Início ----------
document.getElementById('year').textContent = new Date().getFullYear();
build();
renderProgress();
if (isComplete()) complete(true);
requestAnimationFrame(frame);
// as fontes mudam o tamanho dos números: mede de novo quando carregarem
document.fonts?.ready.then(measure);
