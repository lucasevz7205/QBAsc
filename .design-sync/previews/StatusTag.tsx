import React from 'react';
import { StatusTag } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Estado de estudo do assunto: sempre com ícone e texto, nunca só cor.
export function Statuses() {
  return (
    <Wrap>
      <StatusTag status="not-started" />
      <StatusTag status="studying" />
      <StatusTag status="reviewing" />
      <StatusTag status="mastered" />
    </Wrap>
  );
}
