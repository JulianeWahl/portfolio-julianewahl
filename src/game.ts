// ===== Refinação de Portfólio =====
// Grade de números no monitor: os números crescem perto do ponteiro, grupos
// "estranhos" tremem e, ao serem refinados, voam para uma das pastas,
// enchendo a barra de progresso (salva no navegador).
//
// Como jogar:
//   mouse    a lupa segue o ponteiro; clique num grupo que treme
//   toque    a lupa aparece sob o dedo; toque num grupo que treme
//   teclado  Tab até "Refinar um grupo"; setas escolhem o grupo (a lupa vira
//            o cursor), Enter ou Espaço refina
//
// O tempo do jogo segue as animações do CSS (fim do voo e da varredura), não
// relógios paralelos. A lupa só desenha quando algo muda, e tudo pausa com o
// hero fora da tela.

import { revealInScroller } from './dom.js';
import type { Tradutor } from './i18n/index.js';
import { saveProgress, loadProgress } from './storage.js';
import type { Caixa, Celula, Cleanup, ElementosDoJogo, EstadoDaPasta, EstadoDoJogo, Pasta } from './types.js';

/** Grupos "estranhos" ativos ao mesmo tempo (na grade ou voando). */
const ACTIVE_GROUPS = 3;
/** Quanto cada refinamento enche uma pasta: 3 refinamentos completam cada uma. */
const STEP = 34;
/**
 * Ritmo do jogo: pausa antes de um grupo novo nascer depois de um refinamento.
 * É uma regra do jogo, não sincronia com animação, por isso fica num timer.
 */
const RESPAWN_MS = 400;
/** Folga em volta do bloco central onde grupos não nascem (px). */
const INTRO_MARGIN = 30;
/** Posição usada quando a lupa está desligada. */
const FAR_AWAY = -9999;
/** Espaço não separável: muda o texto do aviso sem mudar o que é lido. */
const NBSP = String.fromCodePoint(0xa0);

const digit = (): string => String(Math.floor(Math.random() * 10));

const estadoDaPasta = (value: number): EstadoDaPasta =>
  value >= 100 ? 'cheia' : value > 0 ? 'parcial' : 'vazia';

/** Espera as animações terminarem; cancelada também conta como terminada. */
function settled(animations: readonly Animation[]): Promise<unknown> {
  return Promise.allSettled(animations.map((a) => a.finished));
}

/** Centro de um grupo ativo, para a navegação por teclado. */
interface GrupoAtivo {
  readonly id: number;
  readonly x: number;
  readonly y: number;
}

/**
 * Liga o jogo da grade de números.
 *
 * @param els - elementos do hero usados pelo jogo
 * @param t - textos dos avisos no idioma atual (consultado a cada aviso, então
 *   trocar o idioma no meio da partida não mexe no progresso)
 * @returns função de cleanup que remove listeners, observers, timers e o quadro pendente
 */
export function initGame(els: ElementosDoJogo, t: Tradutor): Cleanup {
  const { hero, grid, total, status, intro, done, again, refineKey, live, pastas } = els;
  const controller = new AbortController();
  const { signal } = controller;
  const respawns = new Set<number>();
  let rafId = 0;
  let heroVisible = true;
  /** pointerId do dedo que controla a lupa no toque. */
  let touchId: number | null = null;
  let lastNotice = '';

  const state: EstadoDoJogo = {
    cells: [],
    cols: 0,
    rows: 0,
    nextGroupId: 0,
    radius: 90,
    mouse: { x: FAR_AWAY, y: FAR_AWAY },
    progress: loadProgress(),
    fase: 'jogando',
    emVoo: 0,
    reservas: [0, 0, 0, 0, 0],
    selecionado: -1,
  };

  // ---------- Timers de ritmo (só o nascimento de grupos) ----------
  function scheduleRespawn(): void {
    const id = window.setTimeout(() => {
      respawns.delete(id);
      makeGroup();
    }, RESPAWN_MS);
    respawns.add(id);
  }

  function cancelRespawns(): void {
    for (const id of respawns) window.clearTimeout(id);
    respawns.clear();
  }

  // ---------- Grade ----------
  /**
   * Chamado pelo ResizeObserver. Só refaz a grade quando o número de linhas
   * ou colunas muda; senão apenas mede de novo (os grupos continuam).
   */
  function layout(): void {
    const w = grid.clientWidth;
    const h = grid.clientHeight;
    if (w === 0 || h === 0) return;
    const size = w < 600 ? 40 : 58;
    const cols = Math.max(6, Math.floor(w / size));
    const rows = Math.max(4, Math.floor(h / size));
    state.radius = w < 600 ? 90 : 160;
    if (cols === state.cols && rows === state.rows && state.cells.length > 0) {
      measure();
      return;
    }
    build(cols, rows);
  }

  function build(cols: number, rows: number): void {
    state.cols = cols;
    state.rows = rows;
    grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

    const frag = document.createDocumentFragment();
    state.cells = [];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const el = document.createElement('span');
        el.className = 'n';
        el.textContent = digit();
        el.dataset.i = String(state.cells.length);
        el.style.setProperty('--c', String(col + row));
        el.style.setProperty('--f', `${(-Math.random() * 4).toFixed(2)}s`);
        el.style.setProperty('--d', `${(-Math.random() * 1.8).toFixed(2)}s`);
        frag.appendChild(el);
        state.cells.push({ el, row, col, group: -1, busy: false, scale: 1, x: 0, y: 0 });
      }
    }
    // Os números em voo saem junto com a grade antiga: a transição deles é
    // cancelada e o pouso acontece na hora (o progresso não se perde).
    grid.replaceChildren(frag);
    measure();

    // grupos ativos = na grade + voando + esperando para nascer; a grade nova
    // repõe só o que falta, então nunca passa de ACTIVE_GROUPS
    cancelRespawns();
    state.selecionado = -1;
    for (let i = state.emVoo; i < ACTIVE_GROUPS; i++) makeGroup();
    if (document.activeElement === refineKey) selectGroup(activeGroups()[0]?.id ?? -1);
  }

  /** Guarda o centro de cada número relativo à grade (não muda com a rolagem). */
  function measure(): void {
    const g = grid.getBoundingClientRect();
    for (const k of state.cells) {
      const b = k.el.getBoundingClientRect();
      k.x = b.left - g.left + b.width / 2;
      k.y = b.top - g.top + b.height / 2;
    }
    requestFrame();
  }

  /** Área do texto central, relativa à grade (os grupos não nascem atrás dele). */
  function introBox(): Caixa {
    const g = grid.getBoundingClientRect();
    const b = intro.getBoundingClientRect();
    return {
      left: b.left - g.left - INTRO_MARGIN,
      right: b.right - g.left + INTRO_MARGIN,
      top: b.top - g.top - INTRO_MARGIN,
      bottom: b.bottom - g.top + INTRO_MARGIN,
    };
  }

  const isFree = (k: Celula): boolean => k.group === -1 && !k.busy;

  /**
   * Cria um grupo em volta de um centro livre, fora da borda e longe do texto
   * central. O centro sempre entra; cada vizinho livre entra com 70% de chance.
   */
  function makeGroup(): void {
    if (state.fase !== 'jogando') return;
    const box = introBox();
    const inner = state.cells.filter(
      (k) => isFree(k) && k.row > 0 && k.row < state.rows - 1 && k.col > 0 && k.col < state.cols - 1,
    );
    const outside = inner.filter(
      (k) => !(k.x > box.left && k.x < box.right && k.y > box.top && k.y < box.bottom),
    );
    const pool = outside.length > 0 ? outside : inner;
    const center = pool[Math.floor(Math.random() * pool.length)];
    if (!center) return;

    const id = state.nextGroupId++;
    for (const k of state.cells) {
      const near = Math.abs(k.row - center.row) <= 1 && Math.abs(k.col - center.col) <= 1;
      if (near && isFree(k) && (k === center || Math.random() < 0.7)) {
        k.group = id;
        k.el.classList.add('bad');
      }
    }
    if (document.activeElement === refineKey && state.selecionado === -1) selectGroup(id);
  }

  // ---------- Refinar ----------
  /** Pastas que ainda cabem mais um refinamento, contando os voos a caminho. */
  function openPastas(): number[] {
    return state.progress.flatMap((p, i) => (p + (state.reservas[i] ?? 0) * STEP < 100 ? [i] : []));
  }

  // o grupo inteiro voa para UMA pasta sorteada (entre as que não vão encher)
  function refine(groupId: number): void {
    if (state.fase !== 'jogando') return;
    const members = state.cells.filter((k) => k.group === groupId && !k.busy);
    if (members.length === 0) return;

    const open = openPastas();
    const b = open[Math.floor(Math.random() * open.length)];
    if (b === undefined) return;
    const pasta = pastas[b];
    if (!pasta) return;

    state.reservas[b] = (state.reservas[b] ?? 0) + 1;
    state.emVoo++;

    // no celular a faixa de pastas rola: traz a pasta sorteada para a tela
    revealInScroller(pasta.el);
    const g = grid.getBoundingClientRect();
    const t = pasta.el.getBoundingClientRect();
    const tx = t.left - g.left + t.width / 2;
    const ty = t.top - g.top + 6;

    pasta.el.classList.add('open');
    for (const k of members) {
      k.busy = true;
      k.el.classList.remove('bad');
      k.el.classList.add('flying');
    }
    // O tremor (animação em translate) precisa parar ANTES do destino ser
    // aplicado: o navegador não cria transição numa propriedade que uma
    // animação está controlando. getAnimations() aplica o estilo pendente e
    // fecha esse passo.
    members[0]?.el.getAnimations();
    for (const k of members) k.el.style.translate = `${tx - k.x}px ${ty - k.y}px`;

    // o pouso acontece quando a transição de translate (.n.flying) termina
    const flights = members
      .flatMap((k) => k.el.getAnimations())
      .filter((a) => a instanceof CSSTransition && a.transitionProperty === 'translate');
    void settled(flights).then(() => {
      if (!signal.aborted) land(members, b, pasta);
    });

    if (state.selecionado === groupId) selectGroup(activeGroups()[0]?.id ?? -1);
  }

  function land(members: readonly Celula[], b: number, pasta: Pasta): void {
    for (const k of members) {
      k.el.classList.remove('flying');
      k.el.style.translate = '';
      k.el.textContent = digit();
      k.group = -1;
      k.busy = false;
    }
    state.emVoo--;
    state.reservas[b] = Math.max(0, (state.reservas[b] ?? 0) - 1);
    // outra leva pode estar a caminho da mesma pasta
    if (state.reservas[b] === 0) pasta.el.classList.remove('open');

    const value = Math.min(100, (state.progress[b] ?? 0) + STEP);
    state.progress[b] = value;
    saveProgress(state.progress);
    const pct = renderProgress();
    requestFrame();

    if (isComplete()) {
      complete();
      return;
    }
    const nome = pasta.nome();
    const pastaTxt = value >= 100 ? t('jogo.pastaCheia', { pasta: nome }) : t('jogo.pastaEm', { pasta: nome, valor: value });
    announce(t('jogo.refinado', { pasta: pastaTxt, total: pct }));
    scheduleRespawn();
  }

  /** Atualiza barras, textos e atributos ARIA; devolve o total (0–100). */
  function renderProgress(): number {
    pastas.forEach((pasta, i) => {
      const value = state.progress[i] ?? 0;
      pasta.fill.style.setProperty('--fill', String(value / 100));
      pasta.pct.textContent = `${value}%`;
      // hooks de estado para o CSS e para tecnologias assistivas
      pasta.bar.setAttribute('aria-valuenow', String(value));
      pasta.bar.setAttribute('aria-valuetext', `${value}%`);
      pasta.el.dataset.state = estadoDaPasta(value);
    });
    const sum = state.progress.reduce((a, b) => a + b, 0);
    const pct = Math.floor(sum / state.progress.length);
    total.textContent = String(pct);
    status.style.setProperty('--total', String(pct));
    return pct;
  }

  // ---------- Arquivo concluído ----------
  function isComplete(): boolean {
    return state.progress.every((p) => p >= 100);
  }

  /** Só roda uma vez por partida: a fase sai de `jogando` aqui. */
  function complete(): void {
    if (state.fase !== 'jogando') return;
    state.fase = 'comemorando';
    cancelRespawns();
    clearGroups();
    refineKey.setAttribute('aria-disabled', 'true');
    announce(t('jogo.concluido'));

    // a mensagem final aparece quando a varredura termina (com movimento
    // reduzido não há varredura e ela aparece na hora)
    grid.classList.add('celebrate');
    const sweep = grid
      .getAnimations({ subtree: true })
      .filter((a) => a instanceof CSSAnimation && a.animationName === 'sweep');
    void settled(sweep).then(() => {
      if (!signal.aborted && state.fase === 'comemorando') showDone();
    });
  }

  function clearGroups(): void {
    for (const k of state.cells) {
      k.group = -1;
      k.el.classList.remove('bad');
    }
    state.selecionado = -1;
  }

  function showDone(): void {
    state.fase = 'concluido';
    const hadFocus = document.activeElement === refineKey;
    done.hidden = false;
    intro.classList.add('is-done');
    refineKey.hidden = true;
    // o controle de teclado some: o foco segue para "de novo"
    if (hadFocus) again.focus();
  }

  function restart(): void {
    if (state.fase !== 'concluido') return;
    const keyboard = again.matches(':focus-visible');
    state.progress.fill(0);
    saveProgress(state.progress);
    renderProgress();
    state.fase = 'jogando';
    done.hidden = true;
    intro.classList.remove('is-done');
    grid.classList.remove('celebrate');
    refineKey.hidden = false;
    refineKey.removeAttribute('aria-disabled');
    for (let i = state.emVoo; i < ACTIVE_GROUPS; i++) makeGroup();
    announce(t('jogo.zerado'));
    // quem jogava pelo teclado volta para o controle do jogo
    if (keyboard) refineKey.focus();
  }

  // ---------- Avisos para leitores de tela ----------
  function announce(message: string): void {
    // o mesmo texto duas vezes não seria lido de novo: alterna um espaço no fim
    const text = message === lastNotice ? `${message}${NBSP}` : message;
    live.textContent = text;
    lastNotice = text;
  }

  // ---------- Lupa (desenha só quando algo muda) ----------
  function requestFrame(): void {
    if (rafId === 0) rafId = requestAnimationFrame(frame);
  }

  function frame(): void {
    rafId = 0;
    for (const k of state.cells) {
      if (k.busy) continue;
      const d = Math.hypot(k.x - state.mouse.x, k.y - state.mouse.y);
      const s = 1 + Math.max(0, 1 - d / state.radius) * 1.6;
      if (Math.abs(s - k.scale) > 0.01) {
        k.scale = s;
        k.el.style.setProperty('--s', s.toFixed(3));
      }
    }
  }

  function setLens(x: number, y: number): void {
    state.mouse.x = x;
    state.mouse.y = y;
    requestFrame();
  }

  function hideLens(): void {
    setLens(FAR_AWAY, FAR_AWAY);
  }

  function lensAtPointer(e: PointerEvent): void {
    const g = grid.getBoundingClientRect();
    setLens(e.clientX - g.left, e.clientY - g.top);
  }

  // ---------- Teclado ----------
  /** Grupos na grade (fora os que voam), da esquerda para a direita. */
  function activeGroups(): GrupoAtivo[] {
    const sums = new Map<number, { x: number; y: number; n: number }>();
    for (const k of state.cells) {
      if (k.group === -1 || k.busy) continue;
      const acc = sums.get(k.group) ?? { x: 0, y: 0, n: 0 };
      acc.x += k.x;
      acc.y += k.y;
      acc.n += 1;
      sums.set(k.group, acc);
    }
    return [...sums]
      .map(([id, { x, y, n }]) => ({ id, x: x / n, y: y / n }))
      .sort((a, b) => a.x - b.x || a.y - b.y);
  }

  /** Escolhe um grupo e põe a lupa sobre ele (-1 desliga). */
  function selectGroup(id: number): void {
    state.selecionado = id;
    const group = activeGroups().find((gr) => gr.id === id);
    if (group) setLens(group.x, group.y);
    else hideLens();
  }

  function moveSelection(step: 1 | -1): void {
    const groups = activeGroups();
    if (groups.length === 0) return;
    const at = groups.findIndex((gr) => gr.id === state.selecionado);
    const next = groups[(at + step + groups.length) % groups.length];
    if (next) selectGroup(next.id);
  }

  const ARROWS: Readonly<Record<string, 1 | -1>> = {
    ArrowRight: 1,
    ArrowDown: 1,
    ArrowLeft: -1,
    ArrowUp: -1,
  };

  // ---------- Listeners (todos removidos pelo AbortController) ----------
  again.addEventListener('click', restart, { signal });

  refineKey.addEventListener(
    'focus',
    () => {
      const current = activeGroups().find((gr) => gr.id === state.selecionado);
      selectGroup(current?.id ?? activeGroups()[0]?.id ?? -1);
    },
    { signal },
  );

  refineKey.addEventListener(
    'blur',
    () => {
      state.selecionado = -1;
      hideLens();
    },
    { signal },
  );

  refineKey.addEventListener(
    'keydown',
    (e) => {
      const step = ARROWS[e.key];
      if (step === undefined) return;
      e.preventDefault(); // as setas não rolam a página enquanto escolhem o grupo
      moveSelection(step);
    },
    { signal },
  );

  // Enter e Espaço chegam como click (comportamento nativo do <button>)
  refineKey.addEventListener(
    'click',
    () => {
      if (refineKey.getAttribute('aria-disabled') === 'true') return;
      if (state.selecionado === -1) {
        announce(t('jogo.semGrupo'));
        return;
      }
      refine(state.selecionado);
    },
    { signal },
  );

  grid.addEventListener(
    'click',
    (e) => {
      if (!(e.target instanceof Element)) return;
      const el = e.target.closest<HTMLElement>('.n');
      if (!el) return;
      const k = state.cells[Number(el.dataset.i)];
      if (k && k.group !== -1 && !k.busy) refine(k.group);
    },
    { signal },
  );

  window.addEventListener(
    'pointermove',
    (e) => {
      if (!heroVisible) return;
      if (e.pointerType === 'touch' && e.pointerId !== touchId) return;
      lensAtPointer(e);
    },
    { signal, passive: true },
  );

  // o ponteiro saiu da janela (pointerleave no document nunca dispara)
  document.addEventListener(
    'pointerout',
    (e) => {
      if (e.relatedTarget === null && e.pointerType !== 'touch') hideLens();
    },
    { signal, passive: true },
  );

  // toque: a lupa aparece sob o dedo e acompanha enquanto ele estiver na tela
  hero.addEventListener(
    'pointerdown',
    (e) => {
      if (e.pointerType !== 'touch' || touchId !== null) return;
      touchId = e.pointerId;
      lensAtPointer(e);
    },
    { signal, passive: true },
  );

  const endTouch = (e: PointerEvent): void => {
    if (e.pointerId !== touchId) return;
    touchId = null;
    hideLens();
  };
  window.addEventListener('pointerup', endTouch, { signal, passive: true });
  window.addEventListener('pointercancel', endTouch, { signal, passive: true });

  // ---------- Observers ----------
  const resizeObserver = new ResizeObserver(() => {
    layout();
  });
  resizeObserver.observe(grid);

  // hero fora da tela: animações da grade pausadas e lupa desligada
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    heroVisible = entry?.isIntersecting ?? true;
    grid.classList.toggle('is-paused', !heroVisible);
    if (!heroVisible) hideLens();
  });
  visibilityObserver.observe(grid);

  // ---------- Início ----------
  renderProgress();
  if (isComplete()) {
    state.fase = 'concluido';
    refineKey.setAttribute('aria-disabled', 'true');
    showDone();
  }
  // a grade nasce no primeiro aviso do ResizeObserver (já com o layout pronto);
  // as fontes mudam o tamanho dos números: mede de novo quando carregarem
  void document.fonts.ready.then(() => {
    if (!signal.aborted && state.cells.length > 0) measure();
  });

  return () => {
    controller.abort();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
    cancelAnimationFrame(rafId);
    cancelRespawns();
  };
}
