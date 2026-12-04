# Notas do sync — Quebrando a Banca DS v4

Projeto de destino: `50ce44b9-95d8-447e-beb5-c05bf5cf2c2c` (Quebrando a Banca DS v4).
Config: `config.json` (shape `package`, `pkg` quebrando-a-banca-ds, `globalName` QuebrandoABancaDesignSystem_3e4054).

## Como o pacote é montado
1. `node build/sync-prepare.js` — gera `.ds-sync/entry/` (manifesto, barrel de tipos `index.d.ts`, cópias de `styles.css`, `tokens/`, `fonts/`, `assets/`, `components/*.css`, e `ds.css` achatado).
2. `esbuild components/index.js --bundle --format=esm --external:react --external:react-dom --loader:.jsx=jsx --outfile=.ds-sync/entry/index.es.js`.
3. `node .ds-sync/package-build.mjs --config .design-sync/config.json --node-modules <scratch>/node_modules --entry ./.ds-sync/entry/index.es.js --out ./ds-bundle`.
4. **Copiar assets à mão:** `cp -r .ds-sync/entry/assets ds-bundle/assets`. O conversor não copia imagens referenciadas em CSS, então sem este passo emblemas, espada e cenas aparecem vazios.
5. `node .ds-sync/package-validate.mjs ./ds-bundle` e a captura por componente.

## Pendências e riscos de re-sync
- **Assets (manual):** o passo 4 precisa ser lembrado a cada build. O plano de upload inclui `assets/**`.
- **Avisos conhecidos do conversor:** `_ds_bundle.css fonts: 9 dead @font-face block(s) dropped`. É falso positivo: a regex de `rewriteBundleFontFaces` (lib/css.mjs) trata `url('./fonts/…')` com aspas como não-relativo, por causa do quantificador opcional de aspas. As fontes chegam por `fonts/fonts.css`, que `styles.css` importa. Não é preciso agir até o conversor ser corrigido.
- **Fontes são substitutas:** Cinzel e Cormorant Garamond aproximam a caligrafia de referência; não são as fontes originais. O aceite do usuário precisa ser registrado antes de qualquer envio.
- **Overrides de card:** `ConfirmDialog`, `ToastStack`, `ArchitectLauncher` e `ArchitectStudio` são de sobreposição, então têm `cardMode`/`viewport` em `config.json`. `RescheduleActions` e `StatCard` usam `cardMode: column` por causa de GRID_OVERFLOW.
- **Previews do ArchitectLauncher:** o componente é `position: fixed`; a prévia o põe no fluxo passando `style` (ver `previews/ArchitectLauncher.tsx`).
- **Lista de componentes:** `build/sync-prepare.js` gera o barrel a partir de `export function` nos `.jsx`. Componente novo ou renomeado precisa rodar o passo 1 de novo.

## Known render warns (triadas como aceitas)
- `[RENDER_THIN]` e `[RENDER_BLANK]` não se aplicam mais: as 60 prévias foram reescritas com dados ilustrativos.
- `[GRID_OVERFLOW]` em `RescheduleActions` e `StatCard` foi resolvido com `cardMode: column`.

## Decisões de conteúdo
- Todos os enunciados e dados de exemplo são **ilustrativos**, marcados como tal nos comentários e nas prévias (ex.: "Exemplo ilustrativo, sem valor de prova"). Nenhum item de prova real aparece.
- IA, SRS, voz e OCR aparecem rotulados como simulação/demonstração, como o próprio DS exige.

## Veredito de avaliação
- 60 componentes; 60 prévias autorais em `.design-sync/previews/`; vereditos em `.design-sync/.cache/review/` (gitignored, verificados no upload).
- Última rodada do driver: `ok: true`, `upload.any: true`, 60 componentes no upload, `learningsUnmerged: []`.

## Histórico de correções relevantes
- Fundo navy em todas as prévias (sem ele, texto ivory some sobre branco).
- ExamTimer: rótulo "Pausado · pausado" duplicado — corrigido.
- Flashcard: verso sem avaliação em quatro passos — faltava `onRate`.
- RadialNavigation e SubjectRadial: tamanho 520 (sobreposição de texto); valores de precisão em percentual inteiro (a API não aceita fração).
- BrandHeader: veredito anterior não viu a espada (imagem ausente) — regravado após o asset copy.
