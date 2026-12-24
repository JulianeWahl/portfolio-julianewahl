/**
 * Textos em português (idioma de origem do site).
 *
 * Este dicionário define o tipo {@link Dicionario}: en.ts e es.ts são
 * declarados com esse tipo, então o `tsc` acusa chave faltando ou sobrando.
 * Ele também precisa bater com o texto do index.html (que é a versão em
 * português sem JavaScript): `npm run site` confere as duas coisas.
 *
 * `{nome}` marca um trecho variável. No HTML ele vem de `data-i18n-nome`;
 * no jogo, das variáveis passadas para `t()`.
 */
export const ptBR = {
  // ---------- <head> ----------
  'meta.descricao':
    'Portfólio de Juliane Wahl, desenvolvedora full stack: sistemas web em React, TypeScript, Node.js e PostgreSQL, automações e infraestrutura com Docker e Kubernetes.',
  'meta.locale': 'pt_BR',
  'meta.ogTitulo': 'Juliane Wahl — Desenvolvedora Full Stack',
  'meta.ogDescricao': 'Projetos, habilidades e contato de Juliane Wahl, desenvolvedora full stack.',
  'meta.ogImagemAlt': 'Juliane Wahl, desenvolvedora full stack, sobre a grade de números do portfólio.',

  // ---------- Geral ----------
  'geral.pularConteudo': 'Pular para o conteúdo',
  'geral.voltarTopo': 'voltar ao topo',
  'geral.inicio': 'Juliane Wahl, início',
  'idioma.mudar': 'Mudar idioma',

  // ---------- Hero ----------
  'hero.concluido': 'concluído',
  'hero.refinar': 'Refinar um grupo',
  'hero.refinarDica': '← → escolhe · Enter refina',
  'hero.refinarAjuda':
    'Jogo opcional. As setas escolhem um grupo de números na grade; Enter ou Espaço refina o grupo, que enche uma das pastas de seção.',
  'hero.fotoAlt': 'Retrato em preto e branco de Juliane Wahl, de cabelos longos, olhando para a câmera.',
  'hero.cargo': 'desenvolvedora full stack',
  'hero.verProjetos': 'ver projetos',
  'hero.fimKicker': 'arquivo concluído · 100%',
  'hero.fimTitulo': 'Obrigada por refinar.',
  'hero.deNovo': 'de novo',
  'hero.secoes': 'Seções',

  // ---------- Seções (pastas do hero e títulos) ----------
  'secao.sobre': 'Sobre',
  'secao.projetos': 'Projetos',
  'secao.habilidades': 'Habilidades',
  'secao.experiencia': 'Experiência',
  'secao.contato': 'Contato',
  'pasta.sobre': 'Sobre: refinado',
  'pasta.projetos': 'Projetos: refinado',
  'pasta.habilidades': 'Habilidades: refinado',
  'pasta.experiencia': 'Experiência: refinado',
  'pasta.contato': 'Contato: refinado',

  // ---------- 01 Sobre ----------
  'sobre.ola': 'Olá, meu nome é',
  'sobre.nome': 'Nome',
  'sobre.funcao': 'Função',
  'sobre.funcaoValor': 'Desenvolvedora full stack',
  'sobre.formacao': 'Formação',
  'sobre.formacaoValor': 'Engenharia de Software (reta final)',
  'sobre.busca': 'Busca',
  'sobre.buscaValor': 'Vaga júnior · freelas',
  'sobre.p1':
    'Sou desenvolvedora full stack e estou na reta final de Engenharia de Software. Comecei com lógica em C e fui parar na web, onde descobri que gosto das duas pontas: a parte que ninguém vê e a que todo mundo vê.',
  'sobre.p2':
    'Aprendo muito por conta própria. Além da faculdade, busquei cursos e certificações na Alura, no Santander e na USP.',
  'sobre.p3':
    'Agora procuro uma oportunidade como desenvolvedora júnior para crescer junto com um time, e também estou aberta a freelas de sites e sistemas para pequenas empresas.',

  // ---------- 02 Projetos ----------
  'projetos.arquivo': 'Arquivo {n}',
  'projetos.tecnologias': 'Tecnologias',
  'projetos.codigo': 'código',
  'projetos.codigoDe': ' do {nome} no GitHub (abre em nova aba)',
  'projetos.verOnline': 'ver online',
  'projetos.verOnlineDe': ': {nome} (abre em nova aba)',
  'projetos.parque':
    'Sistema web de gestão para um parque aquático de Canoinhas/SC: PDV de entrada e de lanchonete, painel da cozinha, controle de estoque, funcionários e relatórios.',
  'projetos.devflow':
    'Landing page de produto para desenvolvedores, com seções de recursos, planos e depoimentos, e exemplos de código animados.',
  'projetos.anjos':
    'Site para uma ONG de proteção animal: galeria de animais para adoção e painel administrativo com login, upload de fotos e cadastro de animais. Em desenvolvimento, em dupla.',
  'projetos.radar':
    'Sistema que reúne vagas júnior de desenvolvimento, calcula a compatibilidade de cada uma, prepara as respostas da candidatura e guarda o histórico. Nada é enviado sem autorização.',
  'projetos.cofrinho':
    'Controle de finanças pessoais em real e euro: lançamentos por um bot do Telegram, importação de extratos (OFX e Open Finance) e painel web com cartões, parcelamentos e assinaturas.',
  'projetos.zapi':
    'Automação que lê contatos cadastrados no Supabase e envia mensagens personalizadas pelo WhatsApp usando a Z-API.',

  // ---------- 03 Habilidades ----------
  'habilidades.nivel': ': nível {n} de 100',

  // ---------- 04 Experiência ----------
  'exp.out': 'out {ano}',
  'exp.dez': 'dez {ano}',
  'exp.bonistar.cargo': 'Desenvolvedora Full Stack',
  'exp.bonistar.onde': 'Bonistar, agência de turismo',
  'exp.bonistar.1': 'Desenvolvimento de novas funcionalidades e manutenção do StarCore, o ERP da empresa',
  'exp.bonistar.2': 'Criação do Star Live, painel de vendas em tempo real exibido na TV da equipe',
  'exp.bonistar.3': 'React, TypeScript e Vite no front-end, com PostgreSQL no Supabase',
  'exp.bonistar.4': 'Testes automatizados com Vitest',
  'exp.bonistar.5': 'Versionamento de código com Git e GitHub',
  'exp.jan': 'jan {ano}',
  'exp.jul': 'jul {ano}',
  'exp.parque.cargo': 'Desenvolvedora Full Stack (projeto independente)',
  'exp.parque.1':
    'Criação do sistema de gestão do parque, que substituiu o controle em papel e segue em uso',
  'exp.parque.2': 'Bilheteria, lanchonete, estoque e painel da cozinha integrados em um só sistema',
  'exp.parque.3': 'React, TypeScript e Tailwind no front-end, com Node.js, Express e Prisma no back-end',
  'exp.parque.4': 'Banco de dados PostgreSQL, com login JWT e acesso separado por setor',
  'exp.parque.5': 'Impressão de pedidos em impressora térmica Bluetooth direto do navegador',
  'exp.aulas.cargo': 'Professora de Informática e Robótica (temporário)',
  'exp.aulas.onde': 'Prefeitura de Bela Vista do Toldo',
  'exp.aulas.texto':
    'Dei aulas de informática e robótica, ensinando lógica, uso do computador e montagem e programação de robôs de um jeito prático.',
  'exp.ugv.curso': 'Engenharia de Software',
  'exp.ugv.texto': 'Curso concluído, aguardando a colação de grau.',

  // ---------- 05 Contato ----------
  'contato.barra': '05 · CONTATO',
  'contato.seguro': 'conexão segura',
  'contato.titulo': 'Vamos conversar?',
  'contato.linha': '> abrindo canais de comunicação…',
  'contato.perfilDe': ' de Juliane Wahl (abre em nova aba)',
  'contato.email': 'E-mail',

  // ---------- Jogo (avisos para leitores de tela) ----------
  'jogo.pastaCheia': 'pasta {pasta} cheia',
  'jogo.pastaEm': 'pasta {pasta} em {valor}%',
  'jogo.refinado': 'Grupo refinado: {pasta}. Arquivo {total}% concluído.',
  'jogo.concluido': 'Arquivo concluído: 100%. Obrigada por refinar.',
  'jogo.zerado': 'Progresso zerado. As pastas estão vazias de novo.',
  'jogo.semGrupo': 'Nenhum grupo disponível agora. Aguarde um novo grupo aparecer.',
};

/** Formato de todo dicionário: as mesmas chaves do português, todas com texto. */
export type Dicionario = Readonly<Record<keyof typeof ptBR, string>>;

/** Chave de um texto traduzível. */
export type ChaveI18n = keyof Dicionario;
