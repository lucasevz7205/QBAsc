import React from 'react';
import { FeynmanLab } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Laboratório Feynman: explique com suas palavras. O feedback é simulado e rotulado.
export function Lab() {
  return (
    <Wrap>
      <FeynmanLab topicLabel="PL · 3.2 Espécies normativas" />
    </Wrap>
  );
}
