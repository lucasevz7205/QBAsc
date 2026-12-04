import React from 'react';
import { ConceptPanel } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 420, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Painel de conceito do mapa mental: caminho, domínio com texto e conexões.
export function Concept() {
  return (
    <Wrap>
      <ConceptPanel
        title="Espécies normativas"
        path={['Processo Legislativo', '3 · Espécies', 'Lei complementar']}
        mastery={{ state: 'progress', text: 'Em estudo · 18 acertos, 4 erros' }}
        summary="Lei complementar exige maioria absoluta nas duas Casas e trata das matérias reservadas pela Constituição."
        connections={[
          { id: 'c1', label: 'Lei ordinária', onNavigate: () => {} },
          { id: 'c2', label: 'Quórum de deliberação', onNavigate: () => {}, reviewCount: 2 },
        ]}
      />
    </Wrap>
  );
}
