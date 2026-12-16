// Monta a pasta _site/ com só o que o navegador precisa (usado pelo deploy).
// Rode depois de `npm run build`. Sem dependências: só a biblioteca do Node.
//
// Também confere se cada módulo de dist/ tem o seu <link rel="modulepreload">
// no index.html, para a lista do <head> não ficar desatualizada.

import { cp, mkdir, readdir, readFile, rm } from 'node:fs/promises';

const OUT = '_site';
/** Arquivos e pastas publicados. Fora daqui (src/, node_modules/…) nada vai ao ar. */
const PUBLICAR = ['index.html', 'style.css', 'site.webmanifest', 'robots.txt', 'sitemap.xml', 'dist', 'assets'];
/** Fontes de trabalho que ficam no repositório mas não são carregadas pela página. */
const IGNORAR = ['assets/foto.png'];

const html = await readFile('index.html', 'utf8');
const modulos = (await readdir('dist')).filter((f) => f.endsWith('.js') && f !== 'main.js');
const semPreload = modulos.filter((f) => !html.includes(`<link rel="modulepreload" href="dist/${f}">`));
if (semPreload.length > 0) {
  console.error(`Faltando <link rel="modulepreload"> no index.html para: ${semPreload.join(', ')}`);
  process.exit(1);
}

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT);
for (const item of PUBLICAR) {
  await cp(item, `${OUT}/${item}`, {
    recursive: true,
    filter: (origem) => !IGNORAR.some((i) => origem.replaceAll('\\', '/').endsWith(i)),
  });
}
console.log(`_site/ pronto: ${PUBLICAR.join(', ')}`);
