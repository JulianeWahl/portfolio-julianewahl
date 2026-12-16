/** Construtor de um tipo de elemento, ex.: `HTMLButtonElement`. */
type ElementConstructor<T extends Element> = abstract new () => T;

/**
 * Busca um elemento e confirma o tipo dele.
 *
 * @param selector - seletor CSS
 * @param type - classe esperada, ex.: `HTMLButtonElement`
 * @param root - onde procurar (padrão: o documento)
 * @returns o elemento já com o tipo certo
 * @throws Error se o elemento não existir ou for de outro tipo
 */
export function requireElement<T extends Element>(
  selector: string,
  type: ElementConstructor<T>,
  root: ParentNode = document,
): T {
  const el = root.querySelector(selector);
  if (!(el instanceof type)) {
    throw new Error(`Elemento obrigatório não encontrado: ${selector}`);
  }
  return el;
}

/**
 * Se o pai do elemento rolar na horizontal (faixa de pastas no celular),
 * rola o pai na hora para deixar o elemento visível, alinhado ao início.
 * Não mexe na rolagem da página.
 *
 * @param el - elemento que precisa aparecer
 */
export function revealInScroller(el: HTMLElement): void {
  const scroller = el.parentElement;
  if (!scroller || scroller.scrollWidth <= scroller.clientWidth) return;
  const box = scroller.getBoundingClientRect();
  const item = el.getBoundingClientRect();
  if (item.left >= box.left && item.right <= box.right) return;
  const padding = Number.parseFloat(getComputedStyle(scroller).scrollPaddingInlineStart) || 0;
  scroller.scrollLeft += item.left - box.left - padding;
}

/**
 * Busca todos os elementos de um seletor que sejam do tipo esperado.
 *
 * @param selector - seletor CSS
 * @param type - classe esperada, ex.: `HTMLAnchorElement`
 * @param root - onde procurar (padrão: o documento)
 */
export function queryAll<T extends Element>(
  selector: string,
  type: ElementConstructor<T>,
  root: ParentNode = document,
): T[] {
  return [...root.querySelectorAll(selector)].filter((el): el is T => el instanceof type);
}
