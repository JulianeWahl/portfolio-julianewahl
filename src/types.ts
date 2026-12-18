/**
 * Tipos compartilhados do portfólio.
 *
 * Os projetos, as habilidades e a experiência ficam no HTML (melhor para SEO e
 * para o primeiro carregamento); aqui só entram os dados que o script manipula.
 */

/** Quantidade de pastas (seções) no rodapé do hero. */
export const TOTAL_PASTAS = 5;

/** Progresso de cada pasta, de 0 a 100, na ordem 01–05. */
export type Progresso = [number, number, number, number, number];

/** Ponto em pixels, relativo ao canto superior esquerdo da grade. */
export interface Ponto {
  x: number;
  y: number;
}

/** Retângulo em pixels, relativo à grade. */
export interface Caixa {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

/** Um dígito da grade de números. */
export interface Celula {
  /** Elemento `<span class="n">` do dígito. */
  readonly el: HTMLSpanElement;
  /** Linha na grade (0 = topo). */
  readonly row: number;
  /** Coluna na grade (0 = esquerda). */
  readonly col: number;
  /** Grupo "estranho" ao qual pertence; -1 quando está livre. */
  group: number;
  /** `true` enquanto voa para uma pasta (fica fora da lupa e dos cliques). */
  busy: boolean;
  /** Escala atual aplicada pela lupa (1 = tamanho normal). */
  scale: number;
  /** Centro do dígito, relativo à grade. */
  x: number;
  y: number;
}

/** Estado visual de uma pasta, exposto em `data-state` para o CSS. */
export type EstadoDaPasta = 'vazia' | 'parcial' | 'cheia';

/** Uma pasta do rodapé do hero, que recebe os números refinados. */
export interface Pasta {
  /** Cartão `<li class="bin">`: alvo do voo e dono das classes de estado. */
  readonly el: HTMLElement;
  /** Barra com `role="progressbar"` (recebe aria-valuenow). */
  readonly bar: HTMLElement;
  /** Preenchimento da barra (recebe `--fill`, de 0 a 1 = progresso). */
  readonly fill: HTMLElement;
  /** Texto com a porcentagem. */
  readonly pct: HTMLElement;
  /**
   * Nome lido em voz alta nos avisos do jogo, ex.: "02 Projetos". É uma
   * função porque o nome muda com o idioma: lê o texto da pasta na hora.
   */
  readonly nome: () => string;
}

/**
 * Fase do jogo. Só a fase `jogando` aceita refinamentos; a troca para
 * `comemorando` acontece uma única vez, o que impede a comemoração dupla.
 */
export type FaseDoJogo = 'jogando' | 'comemorando' | 'concluido';

/** Estado completo do jogo de refinação. */
export interface EstadoDoJogo {
  cells: Celula[];
  cols: number;
  rows: number;
  /** Próximo id livre para um grupo novo. */
  nextGroupId: number;
  /** Raio da lupa em pixels. */
  radius: number;
  /** Centro da lupa relativo à grade: ponteiro, dedo ou grupo do teclado (-9999 = fora). */
  readonly mouse: Ponto;
  /** Progresso das pastas, salvo no navegador. */
  readonly progress: Progresso;
  fase: FaseDoJogo;
  /** Grupos voando agora (contam como ativos ao refazer a grade). */
  emVoo: number;
  /** Voos a caminho de cada pasta: a pasta já conta esse progresso ao ser sorteada. */
  readonly reservas: Progresso;
  /** Grupo escolhido pelo teclado; -1 quando nenhum. */
  selecionado: number;
}

/** Elementos da página de que o jogo precisa. */
export interface ElementosDoJogo {
  /** O `<header class="hero">`: área onde o toque mostra a lupa. */
  readonly hero: HTMLElement;
  readonly grid: HTMLElement;
  readonly total: HTMLElement;
  /** Caixa do contador "% concluído" (recebe `--total` para o medidor). */
  readonly status: HTMLElement;
  readonly intro: HTMLElement;
  readonly done: HTMLElement;
  readonly again: HTMLButtonElement;
  /** Controle de teclado do jogo (setas escolhem o grupo, Enter refina). */
  readonly refineKey: HTMLButtonElement;
  /** Região `aria-live` que anuncia o progresso. */
  readonly live: HTMLElement;
  readonly pastas: readonly Pasta[];
}

/** Função que desfaz uma inicialização (remove listeners, observers e timers). */
export type Cleanup = () => void;
