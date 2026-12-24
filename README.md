# Portfólio — Juliane Wahl

Portfólio com estética inspirada na série *Ruptura* (Severance).

- **Topo:** tela cheia com a grade da "Refinação de Macrodados" ao fundo e,
  no centro, foto, nome e área de atuação.
- **Na grade:** os números crescem perto do mouse (ou sob o dedo, no toque);
  clique nos que tremem para refiná-los e encher as pastas 01–05, que também
  levam às seções da página. O progresso fica salvo no navegador.
- **Pelo teclado:** o primeiro Tab depois do "pular para o conteúdo" abre o
  controle do jogo; as setas escolhem o grupo (a lupa mostra qual) e Enter
  refina. Os leitores de tela ouvem o progresso a cada grupo refinado.
- **Rolando para baixo:** Sobre, Projetos, Habilidades, Experiência e Contato.

## Stack

HTML + CSS + TypeScript (strict), compilado pelo `tsc` para ES Modules em `dist/`.
Sem framework e sem bundler. Lint com ESLint + typescript-eslint.

## Como rodar

Precisa do Node 20+.

```bash
npm install        # só na primeira vez
npm run build      # compila src/*.ts para dist/
```

O `index.html` carrega `dist/main.js` como módulo, e o navegador não executa
módulos abertos direto do disco (`file://`). Sirva a pasta por HTTP:

```bash
python -m http.server 8000     # e abra http://localhost:8000
```

Durante o desenvolvimento, `npm run watch` recompila a cada alteração.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run build` | Compila o TypeScript para `dist/` |
| `npm run watch` | Compila de novo a cada alteração |
| `npm run typecheck` | `tsc --noEmit` (só checa os tipos) |
| `npm run lint` | ESLint |
| `npm run check` | typecheck + lint |
| `npm run site` | Monta `_site/` só com o que vai ao ar (rode depois do build) |

## Onde editar

- **Textos, projetos e links:** `index.html`.
  Texto com `data-i18n` também precisa mudar nos três dicionários (veja "Idiomas").
- **Foto:** gerada a partir de `assets/foto.png` (comando abaixo).
- **Imagem de prévia (`assets/og.png`, 1200×630):** captura do hero em 1200×630,
  com movimento reduzido e sem o seletor de idioma, o contador e o botão
  "ver projetos". Refaça se mudar o nome, a foto ou o cargo.
- **Logo (tela de CRT com "JW"):** SVG inline no topo do `index.html` (`.emblem`),
  na cor `currentColor`. O desenho de referência está em `assets/source/` (não vai
  para o site). Ícones em `assets/icons/`: `favicon.svg` é uma versão simplificada,
  com letras maiores e traço de 1 px em 16 px; `favicon.ico` (32 px),
  `apple-touch-icon.png` (180 px) e `icon-192/512.png` são renderizados a partir
  do mesmo desenho, no fundo azul-marinho `#0a1a33`.
- **Nível das habilidades:** atributo `data-level` (0–100) de cada `.skill` no `index.html`
  e o mesmo número no texto escondido "nível X de 100".
- **Cores, tipografia, espaçamentos:** tokens na camada `tokens` do `style.css`.
- **Jogo e animações:** `src/` (`game.ts`, `reveal.ts`, `storage.ts`, tipos em `types.ts`).
- **Seletor de idioma:** `src/lang-menu.ts`; troca de textos em `src/i18n/index.ts`.
- **Novo módulo em `src/`:** acrescente o `<link rel="modulepreload">` dele no `<head>`
  do `index.html`, para o navegador baixar todos os módulos em paralelo.
- **Fontes:** `assets/fonts/` (woff2 só com o subconjunto latino, licença OFL ao lado).
  Ao trocar de fonte, refaça as faces `… Fallback` do `style.css` e o `preload` do `index.html`.

## Idiomas

O site existe em português (o HTML), inglês e espanhol. Os textos ficam em
`src/i18n/pt-BR.ts`, `en.ts` e `es.ts`; o tipo dos dicionários vem do
português, então o `tsc` acusa chave faltando ou sobrando em outro idioma.

- **No HTML:** `data-i18n="chave"` troca o texto do elemento (que não pode ter
  filhos: o texto vai num `<span>` próprio); `data-i18n-attr="alt:chave"` troca
  atributos (`aria-label`, `alt`, `title`, `content` das metas); `data-i18n-nome="X"`
  preenche `{nome}` no texto.
- **Idioma inicial:** `?lang=en` ou `?lang=es` na URL; senão o que a pessoa
  escolheu antes (`localStorage`, chave `portfolio-idioma`); senão o idioma do
  navegador; senão português.
- **Link para recrutadores:** `https://julianewahl.github.io/portfolio-julianewahl/?lang=en`.
- **Ao mudar um texto em português:** mude no `index.html` e no `pt-BR.ts`
  (o `npm run site` confere se os dois batem) e atualize `en.ts` e `es.ts`.

O texto em português do HTML é o que aparece sem JavaScript e o que as prévias
de link (LinkedIn, WhatsApp) leem: elas não rodam script, então a prévia de um
link `?lang=en` continua em português.

## Publicação

O GitHub Pages é publicado pelo workflow `.github/workflows/deploy.yml`:

1. Em todo push e pull request, ele roda `npm ci`, `npm run check`, `npm run build`
   e `npm run site`. Um erro de tipo, de lint, um `modulepreload` faltando ou
   um texto do HTML diferente do dicionário em português reprova o PR.
2. Num push na `main`, ou rodando à mão em Actions, ele publica o `_site/`.

Configuração, uma vez só: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.

O `_site/` leva só `index.html`, `style.css`, `dist/`, `assets/` (sem a
`foto.png` original e sem `assets/source/`), `site.webmanifest`, `robots.txt` e
`sitemap.xml`.

**Versão nos endereços:** o GitHub Pages deixa o navegador guardar CSS e JS por
10 minutos. Para ninguém ver HTML novo com CSS antigo depois de uma publicação,
o `npm run site` acrescenta `?v=<hash>` ao `style.css` e aos módulos de `dist/`
no `_site/` (no `index.html` e nos imports entre módulos). Os arquivos do
repositório ficam sem versão; o hash muda sozinho quando o CSS ou o JS mudam.

## Desempenho

Lighthouse 12 no celular simulado, servido com gzip como no GitHub Pages:
100 em Performance, Acessibilidade, Boas práticas e SEO (LCP 1,7 s, CLS 0, TBT 0 ms).

```bash
npx -y lighthouse@12 http://localhost:8000/ --view
```

O `python -m http.server` não comprime os arquivos, então a nota medida nele
fica um pouco abaixo (98). O GitHub Pages comprime e guarda em cache por 10
minutos. Esse tempo de cache não dá para configurar, e por isso o Lighthouse
continua apontando "cache curto".

## Gerar a foto

Recorta o quadrado de baixo da foto original (o mesmo enquadramento exibido no
topo) e gera AVIF, WebP e JPEG em 400px e 800px:

```bash
for w in 400 800; do
  npx -y sharp-cli@5 -i assets/foto.png -o assets/foto-$w.avif -f avif -q 50 --effort 6 extract 598 0 1002 1002 -- resize $w $w
  npx -y sharp-cli@5 -i assets/foto.png -o assets/foto-$w.webp -f webp -q 72 --effort 6 extract 598 0 1002 1002 -- resize $w $w
  npx -y sharp-cli@5 -i assets/foto.png -o assets/foto-$w.jpg  -f jpeg -q 72 --mozjpeg extract 598 0 1002 1002 -- resize $w $w
done
```

`extract` recebe `topo esquerda largura altura`. Para outra foto, ajuste esses valores.
