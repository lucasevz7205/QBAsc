# Notas do repositório

Este repositório é a fonte de código do design system **Quebrando a Banca**.

- `tokens/*.css` — tokens fonte (cores, tipografia, espaçamento, efeitos, data-viz).
- `tokens.json` — mesma informação no formato do artefato Design System (gerado a partir dos CSS).
- `components/` — componentes JSX, tipos `.d.ts`, guias `.prompt.md` e cards HTML.
- `components/components.css`, `components/modules.css` — estados de hover, foco e ativo.
- `dist/_ds_bundle.js` — bundle compilado dos componentes (saída do build original).
- `ui_kits/app/` — protótipo navegável do app.
- `guidelines/`, `docs/`, `assets/`, `fonts/` — documentação visual, notas de versão e arquivos de marca.

## Temas

- Escuro é o padrão (`:root`). Claro entra com `data-qb-theme="light"` no elemento raiz; alto contraste, com `data-qb-theme="contrast"`. A escolha é do estudante e deve ser guardada pelo app (o UI kit guarda em `localStorage` e aplica no `<html>`).
- Componente novo usa só tokens semânticos. Cor crua (`--qb-*`, hex, `rgba()`) em componente quebra o tema claro.
- `.qb-ink` devolve os tokens escuros a um trecho dentro do tema claro (arte da marca).
- Token novo que dependa de cor precisa de valor nos dois lugares: no bloco escuro (`colors.css`, `effects.css` ou `data-viz.css`) e em `theme-light.css`.

O `package.json` e o script de build original não estavam no zip. O build abaixo substitui o script ausente.

## Build do bundle

`dist/_ds_bundle.js` é gerado a partir de `components/index.js` com esbuild (0.24.2). `build/react-global.js` faz o React vir do global `React` (carregado pelos cards via UMD). Comando, a partir da raiz do repositório:

```
npx esbuild@0.24.2 components/index.js --bundle --format=iife --global-name=QuebrandoABancaDesignSystem_3e4054 --loader:.jsx=jsx --alias:react=./build/react-global.js --outfile=dist/_ds_bundle.js
```

O comando gera só o código. O cabeçalho `/* @ds-bundle: … */` (primeira linha do bundle antigo, preservada em `dist/_ds_bundle.js`) não é gerado; se a ferramenta de design-sync depender dele, acrescente-o no topo. Regenere sempre que mudar uma fonte: a versão anterior do bundle estava desalinhada dos componentes.
