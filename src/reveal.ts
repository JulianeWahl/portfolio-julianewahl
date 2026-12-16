import type { Cleanup } from './types.js';

/** Segmentos de cada medidor de habilidade (cada um vale 10 pontos). */
export const SEGMENTOS_DO_MEDIDOR = 10;

/**
 * Quantos segmentos inteiros um nível (0–100) acende: arredonda para o
 * segmento mais próximo e nunca mostra meio segmento (75 → 8, 65 → 7).
 *
 * @param level - nível de 0 a 100
 */
export function segmentosAcesos(level: number): number {
  const n = Math.round((level / 100) * SEGMENTOS_DO_MEDIDOR);
  return Math.min(SEGMENTOS_DO_MEDIDOR, Math.max(0, n));
}

/**
 * Monta os 10 segmentos de cada `.skill__bar` a partir do `data-level` do item.
 * Os acesos recebem `.is-on` e acendem (em sequência, via `--i`) quando o item
 * ganha `.visible`.
 */
function buildMeters(root: ParentNode): void {
  for (const item of root.querySelectorAll<HTMLElement>('.skill[data-level]')) {
    const bar = item.querySelector<HTMLElement>('.skill__bar');
    const level = Number(item.dataset.level);
    if (!bar || !Number.isFinite(level)) continue;
    const on = segmentosAcesos(level);
    const segments = Array.from({ length: SEGMENTOS_DO_MEDIDOR }, (_, i) => {
      const seg = document.createElement('span');
      seg.className = i < on ? 'skill__seg is-on' : 'skill__seg';
      seg.style.setProperty('--i', String(i));
      return seg;
    });
    bar.replaceChildren(...segments);
  }
}

/**
 * Mostra os elementos `.reveal` quando entram na tela e monta os medidores de
 * habilidade (acesos junto com o item).
 *
 * @param root - onde procurar os elementos (padrão: o documento)
 * @returns função de cleanup que desliga o observer
 */
export function initReveal(root: ParentNode = document): Cleanup {
  buildMeters(root);

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );

  for (const el of root.querySelectorAll('.reveal')) observer.observe(el);
  return () => {
    observer.disconnect();
  };
}
