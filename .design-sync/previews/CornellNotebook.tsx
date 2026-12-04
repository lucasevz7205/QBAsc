import React from 'react';
import { CornellNotebook } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 760, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Caderno Cornell: pistas à esquerda, anotações à direita e resumo embaixo.
export function Notebook() {
  return (
    <Wrap>
      <CornellNotebook topicLabel="PL · 3.2 Espécies normativas" />
    </Wrap>
  );
}
