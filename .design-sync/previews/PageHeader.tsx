import React from 'react';
import { PageHeader, Button } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cabeçalho de página com sobrelinha, título, descrição e ação.
export function WithActions() {
  return (
    <Wrap>
      <PageHeader
        overline="Edital"
        title="Mapa de calor"
        description="Precisão por assunto, calculada só com respostas válidas."
        actions={<Button variant="secondary" size="sm" icon="refresh-cw">Atualizar</Button>}
      />
    </Wrap>
  );
}

// Cabeçalho mínimo, só com título.
export function TitleOnly() {
  return (
    <Wrap>
      <PageHeader title="Planejamento" />
    </Wrap>
  );
}
