import React from 'react';
import { BrandHeader } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 0, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const items = [
  { id: 'menu', label: 'Menu', icon: 'house' as const },
  { id: 'edital', label: 'Edital', icon: 'list-checks' as const },
  { id: 'treinar', label: 'Treinar', icon: 'target' as const },
  { id: 'desempenho', label: 'Desempenho', icon: 'chart-column' as const },
];

// Cabeçalho completo da entrada do produto, com a marca e a navegação.
export function Full() {
  return (
    <Wrap>
      <BrandHeader items={items} activeId="edital" user={{ name: 'Estudante', initials: 'E' }} notifications={2} onNavigate={() => {}} />
    </Wrap>
  );
}

// Barra compacta do modo estudo, com um contexto no centro.
export function Compact() {
  return (
    <Wrap>
      <BrandHeader variant="compact" user={{ name: 'Estudante', initials: 'E' }}>
        <span style={{ font: '500 13px/1 var(--font-body)', color: 'var(--text-muted)' }}>Processo Legislativo · 3.2</span>
      </BrandHeader>
    </Wrap>
  );
}
