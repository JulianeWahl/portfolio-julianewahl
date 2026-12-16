// Ponto de entrada: liga o jogo do hero, as animações de rolagem e o ano do rodapé.
import { queryAll, requireElement } from './dom.js';
import { initGame } from './game.js';
import { initReveal } from './reveal.js';
import type { Cleanup, Pasta } from './types.js';

function readPastas(): Pasta[] {
  return queryAll('.bin', HTMLLIElement).map((el) => ({
    el,
    bar: requireElement('.bin__bar', HTMLElement, el),
    fill: requireElement('.bin__fill', HTMLElement, el),
    pct: requireElement('.bin__pct', HTMLElement, el),
    // "01 Sobre": número e nome da pasta, como aparecem no cartão
    nome: [
      requireElement('.bin__num', HTMLElement, el).textContent.trim(),
      requireElement('.bin__name', HTMLElement, el).textContent.trim(),
    ].join(' '),
  }));
}

/**
 * Informa ao CSS quantos caracteres o cargo tem, para o efeito de digitação
 * avançar exatamente uma letra por passo (o CSS tem 25 como padrão).
 */
function syncTypingLength(): void {
  const role = document.querySelector<HTMLElement>('.intro__role');
  const text = role?.textContent.trim();
  if (role && text) role.style.setProperty('--role-chars', String(text.length));
}

/**
 * Inicializa a página inteira.
 *
 * @returns cleanup que desfaz tudo o que foi ligado
 */
export function init(): Cleanup {
  requireElement('#year', HTMLElement).textContent = String(new Date().getFullYear());
  syncTypingLength();

  const cleanups: Cleanup[] = [
    initGame({
      hero: requireElement('.hero', HTMLElement),
      grid: requireElement('#grid', HTMLElement),
      total: requireElement('#total', HTMLElement),
      status: requireElement('.hud__status', HTMLElement),
      intro: requireElement('#intro', HTMLElement),
      done: requireElement('#done', HTMLElement),
      again: requireElement('#again', HTMLButtonElement),
      refineKey: requireElement('#refinar', HTMLButtonElement),
      live: requireElement('#jogo-aviso', HTMLElement),
      pastas: readPastas(),
    }),
    initReveal(),
  ];

  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}

init();
