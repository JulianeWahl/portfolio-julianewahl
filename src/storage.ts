import { TOTAL_PASTAS, type Progresso } from './types.js';

/** Chave do progresso no localStorage. Não mudar: apagaria o progresso salvo. */
export const STORAGE_KEY = 'refinacao-progresso-v2';

/**
 * Confere se um valor lido do armazenamento é um progresso válido:
 * 5 números finitos entre 0 e 100.
 *
 * @param value - valor desconhecido (vindo de JSON.parse)
 */
export function isProgresso(value: unknown): value is Progresso {
  return (
    Array.isArray(value) &&
    value.length === TOTAL_PASTAS &&
    value.every((p: unknown) => typeof p === 'number' && Number.isFinite(p) && p >= 0 && p <= 100)
  );
}

/** Progresso inicial: todas as pastas vazias. */
export function emptyProgress(): Progresso {
  return [0, 0, 0, 0, 0];
}

/**
 * Lê o progresso salvo. Dado ausente, corrompido ou armazenamento bloqueado
 * (ex.: modo privado) resultam em progresso zerado, sem quebrar a página.
 */
export function loadProgress(): Progresso {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw === null ? null : JSON.parse(raw);
    return isProgresso(parsed) ? parsed : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

/**
 * Salva o progresso. Se o armazenamento estiver indisponível, o jogo segue
 * funcionando só nesta visita.
 *
 * @param progress - progresso atual das pastas
 */
export function saveProgress(progress: Progresso): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // armazenamento cheio ou bloqueado: nada a fazer
  }
}
