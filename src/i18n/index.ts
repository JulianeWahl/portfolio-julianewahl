// Tradução da página: escolhe o idioma, troca os textos marcados no HTML e
// entrega textos traduzidos para o script (avisos do jogo).
//
// Marcação no HTML:
//   data-i18n="chave"                  troca o textContent do elemento
//   data-i18n-attr="alt:chave; ..."    troca atributos (aria-label, alt, title, content)
//   data-i18n-nome="DevFlow"           preenche {nome} no texto da chave
// Os elementos com data-i18n só têm texto (nada de filhos): textContent
// substitui tudo o que há dentro.

import { en } from './en.js';
import { es } from './es.js';
import { ptBR, type ChaveI18n, type Dicionario } from './pt-BR.js';

export type { ChaveI18n, Dicionario } from './pt-BR.js';

/** Idiomas do site, como vão no atributo `lang`. */
export type Idioma = 'pt-BR' | 'en' | 'es';

/** Ordem do menu de idiomas. */
export const IDIOMAS: readonly Idioma[] = ['pt-BR', 'en', 'es'];

/** Idioma do HTML original (sem JavaScript, o site fica nele). */
export const IDIOMA_PADRAO: Idioma = 'pt-BR';

/** Código curto mostrado no botão do seletor. */
export const CODIGOS: Readonly<Record<Idioma, string>> = { 'pt-BR': 'PT', en: 'EN', es: 'ES' };

/** Chave do idioma escolhido no localStorage (separada da chave do jogo). */
export const IDIOMA_KEY = 'portfolio-idioma';

const DICIONARIOS: Readonly<Record<Idioma, Dicionario>> = { 'pt-BR': ptBR, en, es };

/** Valores que preenchem os `{marcadores}` de um texto. */
export type Variaveis = Readonly<Record<string, string | number>>;

/** Devolve o texto de uma chave no idioma atual, com as variáveis preenchidas. */
export type Tradutor = (chave: ChaveI18n, vars?: Variaveis) => string;

let atual: Idioma = IDIOMA_PADRAO;

/**
 * Confere se um valor é um dos idiomas do site.
 *
 * @param value - valor desconhecido (URL, armazenamento…)
 */
export function isIdioma(value: unknown): value is Idioma {
  return typeof value === 'string' && (IDIOMAS as readonly string[]).includes(value);
}

/**
 * Converte uma etiqueta de idioma qualquer para um idioma do site:
 * "en-US" → "en", "es-419" → "es", "pt" ou "pt-PT" → "pt-BR".
 *
 * @param tag - etiqueta BCP 47, ex.: `navigator.language`
 * @returns o idioma do site, ou `null` se não houver correspondente
 */
export function idiomaDaEtiqueta(tag: string | null | undefined): Idioma | null {
  const base = tag?.trim().toLowerCase().split(/[-_]/)[0];
  if (base === 'pt') return 'pt-BR';
  if (base === 'en' || base === 'es') return base;
  return null;
}

/** De onde vem o idioma inicial, em ordem de prioridade. */
export interface FontesDoIdioma {
  /** Parâmetro `?lang=` da URL (link direto para recrutadores). */
  readonly url: string | null;
  /** Idioma escolhido antes no seletor (localStorage). */
  readonly salvo: string | null;
  /** Idiomas do navegador, do preferido ao último. */
  readonly navegador: readonly string[];
}

/**
 * Decide o idioma inicial: `?lang=` da URL, depois o salvo, depois o primeiro
 * idioma do navegador que o site tenha; se nada servir, português.
 *
 * @param fontes - valores lidos da URL, do armazenamento e do navegador
 */
export function idiomaInicial(fontes: FontesDoIdioma): Idioma {
  const candidatos = [fontes.url, fontes.salvo, ...fontes.navegador];
  for (const tag of candidatos) {
    const idioma = idiomaDaEtiqueta(tag);
    if (idioma) return idioma;
  }
  return IDIOMA_PADRAO;
}

/** Lê o idioma salvo; armazenamento bloqueado conta como "nada salvo". */
export function lerIdiomaSalvo(): string | null {
  try {
    return localStorage.getItem(IDIOMA_KEY);
  } catch {
    return null;
  }
}

/**
 * Salva o idioma escolhido. Com o armazenamento bloqueado, vale só nesta visita.
 *
 * @param idioma - idioma escolhido no seletor
 */
export function salvarIdioma(idioma: Idioma): void {
  try {
    localStorage.setItem(IDIOMA_KEY, idioma);
  } catch {
    // modo privado ou armazenamento cheio: nada a fazer
  }
}

/**
 * Preenche os `{marcadores}` de um texto. Marcador sem valor fica como está,
 * o que deixa o erro visível em vez de sumir com o trecho.
 *
 * @param texto - texto do dicionário
 * @param vars - valores dos marcadores
 */
export function formatar(texto: string, vars: Variaveis = {}): string {
  return texto.replace(/\{(\w+)\}/g, (marca, nome: string) => {
    const valor = vars[nome];
    return valor === undefined ? marca : String(valor);
  });
}

/**
 * Confere se um texto qualquer (ex.: lido do HTML) é uma chave do dicionário.
 *
 * @param chave - texto a conferir
 */
export function isChave(chave: string): chave is ChaveI18n {
  return Object.hasOwn(ptBR, chave);
}

/** Idioma em uso agora. */
export function idiomaAtual(): Idioma {
  return atual;
}

/** Texto de uma chave no idioma atual. */
export const t: Tradutor = (chave, vars) => formatar(DICIONARIOS[atual][chave], vars);

/** Variáveis do elemento: `data-i18n-nome="X"` vira `{ nome: "X" }`. */
function variaveisDo(el: HTMLElement): Variaveis {
  const vars: Record<string, string> = {};
  for (const [key, value] of Object.entries(el.dataset)) {
    if (value === undefined || !key.startsWith('i18n') || key === 'i18n' || key === 'i18nAttr') continue;
    const nome = key.slice('i18n'.length);
    vars[nome.charAt(0).toLowerCase() + nome.slice(1)] = value;
  }
  return vars;
}

/**
 * Lê `data-i18n-attr="alt:hero.fotoAlt; title:outra.chave"`.
 * Pares mal escritos ou com chave desconhecida são ignorados.
 *
 * @param valor - conteúdo do atributo
 */
export function lerAtributos(valor: string): [atributo: string, chave: ChaveI18n][] {
  return valor.split(';').flatMap((par) => {
    const [atributo = '', chave = ''] = par.split(':').map((s) => s.trim());
    return atributo !== '' && isChave(chave) ? [[atributo, chave] as [string, ChaveI18n]] : [];
  });
}

/**
 * Troca o idioma da página: textos, atributos e `<html lang>`. Não toca no
 * resto do estado (o progresso do jogo, por exemplo, fica como está).
 *
 * @param idioma - idioma novo
 * @param root - onde procurar os textos marcados (padrão: o documento)
 */
export function aplicarIdioma(idioma: Idioma, root: Document = document): void {
  atual = idioma;
  const dic = DICIONARIOS[idioma];

  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n]')) {
    const chave = el.dataset.i18n ?? '';
    if (!isChave(chave)) continue;
    const texto = formatar(dic[chave], variaveisDo(el));
    // só escreve se mudou: evita recriar o nó de texto à toa
    if (el.textContent !== texto) el.textContent = texto;
  }

  for (const el of root.querySelectorAll<HTMLElement>('[data-i18n-attr]')) {
    for (const [atributo, chave] of lerAtributos(el.dataset.i18nAttr ?? '')) {
      el.setAttribute(atributo, formatar(dic[chave], variaveisDo(el)));
    }
  }

  root.documentElement.lang = idioma;
}
