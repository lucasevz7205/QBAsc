import React from 'react';
import { CompositionTable } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Composição do simulado por bloco e matéria, com disponibilidade.
export function Composition() {
  return (
    <Wrap>
      <CompositionTable
        showAvailability
        blocks={[
          { block: 'P1', label: 'Bloco 1 · Conhecimentos gerais', subjects: [
            { name: 'Língua Portuguesa', planned: 10, available: 42, official: true },
            { name: 'Processo Legislativo', planned: 12, available: 18 },
          ] },
          { block: 'P2', label: 'Bloco 2 · Conhecimentos específicos', subjects: [
            { name: 'Direito Administrativo', planned: 8, available: 9 },
            { name: 'Linguística', planned: 6, available: 4 },
          ] },
        ]}
      />
    </Wrap>
  );
}
