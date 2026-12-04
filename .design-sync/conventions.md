## Quebrando a Banca — convenções para construir com estes componentes

**Fundo e tema.** O DS é escuro por padrão. Coloque sempre o conteúdo sobre `background: var(--qb-navy-deep)` (canvas) ou `var(--surface)` (cartão elevado). Texto padrão: `var(--text-primary)`; secundário: `var(--text-secondary)`; apagado: `var(--text-muted)`. Nunca use texto ivory sobre fundo branco.

**Tokens (use estes nomes).** Cores: `--qb-gold`, `--qb-gold-bright`, `--qb-bronze`, `--qb-ivory`, `--qb-crimson`, `--qb-patina`, `--qb-ember`, `--qb-ash`. Superfícies: `--surface`, `--surface-hover`, `--surface-sunken`, `--surface-deep`, `--surface-glass`. Estados de aprendizado: `--state-correct`, `--state-incorrect`, `--state-progress`, `--state-no-evidence`. Fontes: `var(--font-heading)` (títulos de conteúdo), `var(--font-body)` (texto e interface), `var(--font-mono)` (códigos, cronômetros, referências legais), `var(--font-display)` (caixa-alta de marca).

**Classes utilitárias (exemplos verificados em `styles.css`).** `.qb-btn`, `.qb-btn--primary`, `.qb-btn--secondary`, `.qb-panel`, `.qb-panel--ornate`, `.qb-badge`, `.qb-chip`, `.qb-iconbtn`, `.qb-overline`, `.qb-linkbtn`, `.qb-heat`. Use os componentes em vez de montar essas classes à mão quando existir um componente equivalente.

**Regras de conteúdo.**
- Estado nunca é só cor: use ícone e texto juntos (os componentes já fazem isso).
- IA, SRS, voz e OCR são simulados: rotule como "Simulação" ou "Demonstração", como o `TutorPanel` e o `ArchitectStudio` já fazem.
- Português brasileiro; texto de estudo sóbrio, sem emoji.

**Onde está a verdade.** Leia `styles.css` (e os `@import`s dele) antes de estilizar; ele é o único arquivo de estilo que chega ao design. Para cada componente, leia o `.prompt.md` ao lado do `.d.ts`.

**Exemplo de composição (verificado no pacote).**
```tsx
import { Panel, Button, Badge } from 'quebrando-a-banca-ds';

<div style={{ background: 'var(--qb-navy-deep)', padding: 24 }}>
  <Panel variant="raised" padding={16}>
    <Badge tone="correct">Você acertou</Badge>
    <Button variant="primary" icon="arrow-right">Próxima questão</Button>
  </Panel>
</div>
```
