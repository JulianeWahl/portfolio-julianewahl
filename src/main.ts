// Ponto de entrada: aplica o idioma, liga o seletor de idioma, o jogo do hero,
// as animações de rolagem e o ano do rodapé.
import { queryAll, requireElement } from './dom.js';
import { initGame } from './game.js';
import {
  IDIOMA_PADRAO,
  aplicarIdioma,
  idiomaInicial,
  lerIdiomaSalvo,
  salvarIdioma,
  t,
  type Idioma,
} from './i18n/index.js';
import { initLangMenu } from './lang-menu.js';
import { initReveal } from './reveal.js';
import type { Cleanup, Pasta } from './types.js';

/** Parâmetro da URL que escolhe o idioma: `?lang=en` ou `?lang=es`. */
const PARAM_IDIOMA = 'lang';

function readPastas(): Pasta[] {
  return queryAll('.bin', HTMLLIElement).map((el) => {
    const num = requireElement('.bin__num', HTMLElement, el);
    const name = requireElement('.bin__name', HTMLElement, el);
    return {
      el,
      bar: requireElement('.bin__bar', HTMLElement, el),
      fill: requireElement('.bin__fill', HTMLElement, el),
      pct: requireElement('.bin__pct', HTMLElement, el),
      // "01 Sobre": lido na hora do aviso, já no idioma atual
      nome: () => `${num.textContent.trim()} ${name.textContent.trim()}`,
    };
  });
}

/**
 * Informa ao CSS quantos caracteres o cargo tem, para o efeito de digitação
 * avançar exatamente uma letra por passo (o CSS tem 25 como padrão).
 * Roda de novo a cada troca de idioma, porque o cargo muda de tamanho.
 */
function syncTypingLength(): void {
  const role = document.querySelector<HTMLElement>('.intro__role');
  const text = role?.textContent.trim();
  if (role && text) role.style.setProperty('--role-chars', String(text.length));
}

/**
 * Se a URL já trazia `?lang=`, atualiza o valor sem recarregar, para que
 * recarregar a página (ou copiar o link) mantenha o idioma escolhido.
 */
function syncUrl(idioma: Idioma): void {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(PARAM_IDIOMA)) return;
  url.searchParams.set(PARAM_IDIOMA, idioma);
  history.replaceState(history.state, '', url);
}

/**
 * Inicializa a página inteira.
 *
 * @returns cleanup que desfaz tudo o que foi ligado
 */
export function init(): Cleanup {
  const idioma = idiomaInicial({
    url: new URLSearchParams(window.location.search).get(PARAM_IDIOMA),
    salvo: lerIdiomaSalvo(),
    navegador: navigator.languages.length > 0 ? navigator.languages : [navigator.language],
  });
  // o HTML já vem em português: só troca os textos se for outro idioma
  if (idioma !== IDIOMA_PADRAO) aplicarIdioma(idioma);

  requireElement('#year', HTMLElement).textContent = String(new Date().getFullYear());
  syncTypingLength();

  const langMenu = requireElement('.lang', HTMLElement);
  const seletor = initLangMenu(
    {
      root: langMenu,
      button: requireElement('.lang__button', HTMLButtonElement, langMenu),
      code: requireElement('.lang__code', HTMLElement, langMenu),
      menu: requireElement('.lang__menu', HTMLElement, langMenu),
    },
    {
      inicial: idioma,
      t,
      aoEscolher: (novo) => {
        aplicarIdioma(novo);
        syncTypingLength();
        salvarIdioma(novo);
        syncUrl(novo);
      },
    },
  );

  const cleanups: Cleanup[] = [
    seletor.cleanup,
    initGame(
      {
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
      },
      t,
    ),
    initReveal(),
  ];

  return () => {
    for (const cleanup of cleanups) cleanup();
  };
}

init();
