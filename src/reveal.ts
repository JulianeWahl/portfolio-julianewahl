import type { Cleanup } from './types.js';

/**
 * Mostra os elementos `.reveal` quando entram na tela e enche as barras de
 * habilidade até o `data-level` (0–100) de cada uma.
 *
 * @param root - onde procurar os elementos (padrão: o documento)
 * @returns função de cleanup que desliga o observer
 */
export function initReveal(root: ParentNode = document): Cleanup {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const target = entry.target;
        target.classList.add('visible');
        const bar = target.querySelector<HTMLElement>('.skill__bar span');
        const level = target instanceof HTMLElement ? Number(target.dataset.level) : Number.NaN;
        if (bar && Number.isFinite(level)) bar.style.setProperty('--fill', String(level / 100));
        observer.unobserve(target);
      }
    },
    { threshold: 0.15 },
  );

  for (const el of root.querySelectorAll('.reveal')) observer.observe(el);
  return () => {
    observer.disconnect();
  };
}
