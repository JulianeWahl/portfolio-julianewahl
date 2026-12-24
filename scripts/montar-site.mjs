// Monta a pasta _site/ com só o que o navegador precisa (usado pelo deploy).
// Rode depois de `npm run build`. Sem dependências: só a biblioteca do Node.
//
// Antes de montar, confere:
//   1. se cada módulo de dist/ tem o seu <link rel="modulepreload"> no
//      index.html, para a lista do <head> não ficar desatualizada;
//   2. se toda chave data-i18n do HTML existe no dicionário e se o texto em
//      português do HTML é igual ao de src/i18n/pt-BR.ts (o HTML é o que
//      aparece sem JavaScript e o que os buscadores leem primeiro).
//
// Depois de montar, acrescenta ?v=<hash> ao CSS e aos módulos JS em _site/
// (no index.html e nos imports entre módulos). O GitHub Pages deixa o
// navegador guardar esses arquivos por 10 minutos; com a versão no endereço,
// cada publicação baixa o CSS e o JS novos junto com o HTML novo.

import { createHash } from 'node:crypto';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const OUT = '_site';
/** Arquivos e pastas publicados. Fora daqui (src/, node_modules/…) nada vai ao ar. */
const PUBLICAR = ['index.html', 'style.css', 'site.webmanifest', 'robots.txt', 'sitemap.xml', 'dist', 'assets'];
/** Fontes de trabalho que ficam no repositório mas não são carregadas pela página. */
const IGNORAR = ['assets/foto.png', 'assets/source'];

const html = await readFile('index.html', 'utf8');
const erros = [];

// ---------- 1. modulepreload ----------
const modulos = (await readdir('dist', { recursive: true }))
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.js') && f !== 'main.js');
const semPreload = modulos.filter((f) => !html.includes(`<link rel="modulepreload" href="dist/${f}">`));
if (semPreload.length > 0) {
  erros.push(`Faltando <link rel="modulepreload"> no index.html para: ${semPreload.join(', ')}`);
}

// ---------- 2. textos do HTML × dicionário em português ----------
const { ptBR } = await import(pathToFileURL('dist/i18n/pt-BR.js').href);

/** Desfaz as entidades usadas no index.html. */
const decode = (s) =>
  s.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'").replaceAll('&amp;', '&');

/** `data-i18n-nome="X"` → { nome: "X" } (como o script faz no navegador). */
function variaveis(attrs) {
  const vars = {};
  for (const [, nome, valor] of attrs.matchAll(/\sdata-i18n-(?!attr)([\w-]+)="([^"]*)"/g)) {
    vars[nome.replace(/-(\w)/g, (_, c) => c.toUpperCase())] = decode(valor);
  }
  return vars;
}

const formatar = (texto, vars) => texto.replace(/\{(\w+)\}/g, (m, n) => vars[n] ?? m);

// elementos só com texto: <tag ... data-i18n="chave" ...>texto</tag>
for (const [, tag, attrs, texto] of html.matchAll(/<(\w+)(\s[^>]*\bdata-i18n="[^"]*"[^>]*)>([^<]*)<\/\1>/g)) {
  const chave = /\sdata-i18n="([^"]*)"/.exec(attrs)[1];
  if (!(chave in ptBR)) {
    erros.push(`Chave data-i18n desconhecida: ${chave}`);
    continue;
  }
  const esperado = formatar(ptBR[chave], variaveis(attrs));
  if (decode(texto) !== esperado) {
    erros.push(`Texto diferente em <${tag} data-i18n="${chave}">:\n    HTML:       ${decode(texto)}\n    dicionário: ${esperado}`);
  }
}

// data-i18n em elemento com filhos: textContent apagaria os filhos
for (const [, chave] of html.matchAll(/\sdata-i18n="([^"]*)"[^>]*>[^<]*<(?!\/)/g)) {
  erros.push(`data-i18n="${chave}" está num elemento com filhos (use num <span> só de texto)`);
}

// atributos: data-i18n-attr="attr:chave; ..."
for (const [tagInteira] of html.matchAll(/<\w+\s[^>]*data-i18n-attr="[^"]*"[^>]*>/g)) {
  const pares = /data-i18n-attr="([^"]*)"/.exec(tagInteira)[1];
  for (const par of pares.split(';')) {
    const [atributo, chave] = par.split(':').map((s) => s.trim());
    if (!(chave in ptBR)) {
      erros.push(`Chave data-i18n-attr desconhecida: ${chave}`);
      continue;
    }
    const atual = new RegExp(`\\s${atributo}="([^"]*)"`).exec(tagInteira)?.[1];
    const esperado = formatar(ptBR[chave], variaveis(tagInteira));
    if (atual === undefined || decode(atual) !== esperado) {
      erros.push(`Atributo ${atributo} diferente do dicionário (${chave}):\n    HTML:       ${atual}\n    dicionário: ${esperado}`);
    }
  }
}

if (erros.length > 0) {
  console.error(erros.join('\n'));
  process.exit(1);
}

// ---------- Montagem ----------
await rm(OUT, { recursive: true, force: true });
await mkdir(OUT);
for (const item of PUBLICAR) {
  await cp(item, `${OUT}/${item}`, {
    recursive: true,
    filter: (origem) => !IGNORAR.some((i) => origem.replaceAll('\\', '/').endsWith(i)),
  });
}

// ---------- Versão nos endereços (cache busting) ----------
const jsPublicados = (await readdir(`${OUT}/dist`, { recursive: true }))
  .map((f) => f.replaceAll('\\', '/'))
  .filter((f) => f.endsWith('.js'))
  .sort();
const hash = createHash('sha256');
hash.update(await readFile(`${OUT}/style.css`));
for (const f of jsPublicados) hash.update(await readFile(`${OUT}/dist/${f}`));
const versao = hash.digest('hex').slice(0, 10);

/** Imports relativos entre módulos: `from './x.js'`, `import '../y.js'`. */
const IMPORT_RELATIVO = /(\b(?:from|import)\s*)(['"])(\.{1,2}\/[^'"]+?\.js)\2/g;
for (const f of jsPublicados) {
  const caminho = `${OUT}/dist/${f}`;
  const js = await readFile(caminho, 'utf8');
  await writeFile(caminho, js.replace(IMPORT_RELATIVO, `$1$2$3?v=${versao}$2`));
}

const htmlPublicado = html
  .replace('href="style.css"', `href="style.css?v=${versao}"`)
  .replaceAll(/(<script type="module" src="|<link rel="modulepreload" href=")(dist\/[^"?]+\.js)"/g, `$1$2?v=${versao}"`);
const semVersao = [...htmlPublicado.matchAll(/(?:href|src)="((?:style\.css|dist\/[^"]+\.js))"/g)].map((m) => m[1]);
if (semVersao.length > 0) {
  console.error(`Sem ?v= no index.html publicado: ${semVersao.join(', ')}`);
  process.exit(1);
}
await writeFile(`${OUT}/index.html`, htmlPublicado);

console.log(`_site/ pronto: ${PUBLICAR.join(', ')} (versão ${versao})`);
