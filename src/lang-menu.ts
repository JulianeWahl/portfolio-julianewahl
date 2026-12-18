// Seletor de idioma do HUD: botão que abre um menu com as três opções.
//
// Teclado (padrão "menu button" da ARIA):
//   no botão   Enter, Espaço ou ↓ abrem no idioma ativo; ↑ abre no último
//   no menu    ↑ ↓ andam (dão a volta), Home e End vão às pontas,
//              Enter ou Espaço escolhem, Esc fecha e devolve o foco ao botão,
//              Tab fecha e segue a ordem normal
// Clicar fora também fecha.

import { CODIGOS, isIdioma, type Idioma, type Tradutor } from './i18n/index.js';
import type { Cleanup } from './types.js';

/** Elementos do seletor de idioma. */
export interface ElementosDoSeletor {
  /** Caixa que envolve botão e menu (clique fora dela fecha o menu). */
  readonly root: HTMLElement;
  /** Botão com `aria-haspopup` e `aria-expanded`. */
  readonly button: HTMLButtonElement;
  /** Código do idioma atual ao lado do ícone ("PT", "EN", "ES"). */
  readonly code: HTMLElement;
  /** Lista `role="menu"`. */
  readonly menu: HTMLElement;
}

/** Opções do seletor. */
export interface OpcoesDoSeletor {
  /** Idioma já aplicado na página. */
  readonly inicial: Idioma;
  /** Tradutor, para o nome acessível do botão. */
  readonly t: Tradutor;
  /** Chamado quando a pessoa escolhe um idioma diferente do atual. */
  readonly aoEscolher: (idioma: Idioma) => void;
}

/** O que o seletor expõe para quem o criou. */
export interface SeletorDeIdioma {
  /** Mostra outro idioma como ativo (botão e opção marcada). */
  readonly marcar: (idioma: Idioma) => void;
  readonly cleanup: Cleanup;
}

/**
 * Liga o seletor de idioma.
 *
 * @param els - elementos do seletor
 * @param opcoes - idioma inicial, tradutor e o que fazer na escolha
 */
export function initLangMenu(els: ElementosDoSeletor, opcoes: OpcoesDoSeletor): SeletorDeIdioma {
  const { root, button, code, menu } = els;
  const { t, aoEscolher } = opcoes;
  const controller = new AbortController();
  const { signal } = controller;
  const items = [...menu.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')];
  let atual = opcoes.inicial;

  const isOpen = (): boolean => button.getAttribute('aria-expanded') === 'true';

  function marcar(idioma: Idioma): void {
    atual = idioma;
    code.textContent = CODIGOS[idioma];
    // o código visível entra no nome acessível (quem usa comando de voz diz o que vê)
    button.setAttribute('aria-label', `${t('idioma.mudar')}: ${CODIGOS[idioma]}`);
    for (const item of items) {
      item.setAttribute('aria-checked', String(item.dataset.idioma === idioma));
    }
  }

  function focusItem(index: number): void {
    const n = items.length;
    items[((index % n) + n) % n]?.focus();
  }

  function open(foco: 'ativo' | 'ultimo'): void {
    menu.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    const ativo = items.findIndex((item) => item.dataset.idioma === atual);
    focusItem(foco === 'ultimo' ? items.length - 1 : Math.max(0, ativo));
  }

  function close(devolverFoco: boolean): void {
    if (!isOpen()) return;
    menu.hidden = true;
    button.setAttribute('aria-expanded', 'false');
    if (devolverFoco) button.focus();
  }

  button.addEventListener(
    'click',
    () => {
      if (isOpen()) close(true);
      else open('ativo');
    },
    { signal },
  );

  button.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        open(e.key === 'ArrowUp' ? 'ultimo' : 'ativo');
      }
    },
    { signal },
  );

  menu.addEventListener(
    'keydown',
    (e) => {
      const at = items.findIndex((item) => item === document.activeElement);
      switch (e.key) {
        case 'ArrowDown':
          focusItem(at + 1);
          break;
        case 'ArrowUp':
          focusItem(at - 1);
          break;
        case 'Home':
          focusItem(0);
          break;
        case 'End':
          focusItem(items.length - 1);
          break;
        case 'Escape':
          close(true);
          break;
        case 'Tab':
          // fecha sem prender o foco: o Tab segue para o próximo elemento
          close(false);
          return;
        default:
          return;
      }
      e.preventDefault();
    },
    { signal },
  );

  // Enter e Espaço chegam como click (comportamento nativo do <button>)
  menu.addEventListener(
    'click',
    (e) => {
      if (!(e.target instanceof Element)) return;
      const escolhido = e.target.closest<HTMLElement>('[role="menuitemradio"]')?.dataset.idioma;
      if (!isIdioma(escolhido)) return;
      close(true);
      if (escolhido === atual) return;
      // primeiro troca a página, depois o botão (o nome dele usa o idioma novo)
      aoEscolher(escolhido);
      marcar(escolhido);
    },
    { signal },
  );

  // clique ou toque fora fecha (sem roubar o foco de onde a pessoa clicou)
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (isOpen() && e.target instanceof Node && !root.contains(e.target)) close(false);
    },
    { signal, passive: true },
  );

  // foco foi para outro elemento da página por outro caminho: fecha.
  // Sem relatedTarget (janela perdeu o foco, ou o Safari, que não foca botões
  // no clique) não fecha: o clique fora já é tratado acima.
  root.addEventListener(
    'focusout',
    (e) => {
      if (e.relatedTarget instanceof Node && !root.contains(e.relatedTarget)) close(false);
    },
    { signal },
  );

  marcar(atual);

  return {
    marcar,
    cleanup: () => {
      controller.abort();
    },
  };
}
