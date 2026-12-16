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

- **Textos, projetos e links:** `index.html` (os trechos entre `[colchetes]` e os `TODO` são para preencher).
- **Foto:** gerada a partir de `assets/foto.png` (comando abaixo).
- **Nível das habilidades:** atributo `data-level` (0–100) de cada `.skill` no `index.html`
  e o mesmo número no texto escondido "nível X de 100".
- **Cores, tipografia, espaçamentos:** tokens na camada `tokens` do `style.css`.
- **Jogo e animações:** `src/` (`game.ts`, `reveal.ts`, `storage.ts`, tipos em `types.ts`).
- **Novo módulo em `src/`:** acrescente o `<link rel="modulepreload">` dele no `<head>`
  do `index.html`, para o navegador baixar todos os módulos em paralelo.
- **Fontes:** `assets/fonts/` (woff2 só com o subconjunto latino, licença OFL ao lado).
  Ao trocar de fonte, refaça as faces `… Fallback` do `style.css` e o `preload` do `index.html`.

## Publicação

O GitHub Pages é publicado pelo workflow `.github/workflows/deploy.yml`:

1. Em todo push e pull request, ele roda `npm ci`, `npm run check`, `npm run build`
   e `npm run site`. Um erro de tipo, de lint ou um `modulepreload` faltando
   reprova o PR.
2. Num push na `main`, ou rodando à mão em Actions, ele publica o `_site/`.

Configuração, uma vez só: **Settings → Pages → Build and deployment → Source:
GitHub Actions**.

O `_site/` leva só `index.html`, `style.css`, `dist/`, `assets/` (sem a
`foto.png` original), `site.webmanifest`, `robots.txt` e `sitemap.xml`.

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
