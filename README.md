# Portfólio — Juliane Wahl

Portfólio com estética inspirada na série *Ruptura* (Severance): um monitor CRT
com a "Refinação de Macrodados" como tela inicial.

- Os números crescem perto do mouse.
- Grupos de números "estranhos" tremem; clique neles para refiná-los e encher as pastas.
- As pastas 01–05 abrem as seções: Sobre, Projetos, Habilidades, Experiência e Contato.
- O progresso fica salvo no navegador (localStorage).

## Como rodar

É HTML, CSS e JavaScript puros, sem build. Abra o `index.html` no navegador,
ou sirva a pasta com qualquer servidor estático, por exemplo:

```bash
npx serve .
```

## Onde editar

- **Conteúdo das seções:** blocos `<template>` no final do `index.html`.
- **Cores e visual:** variáveis no topo do `style.css`.
- **Comportamento da grade:** `script.js` (`RADIUS`, `ACTIVE_GROUPS`).
