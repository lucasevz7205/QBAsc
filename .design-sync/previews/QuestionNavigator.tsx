import React from 'react';
import { QuestionNavigator } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const items = Array.from({ length: 12 }, (_, i) => ({
  answer: i < 5 ? ('C' as const) : i === 5 ? ('E' as const) : null,
  flagged: i === 7,
}));

// Navegador de questões: respondidas, pendentes e marcadas para revisão.
export function Progress() {
  return (
    <Col>
      <QuestionNavigator items={items} current={6} filter="all" />
    </Col>
  );
}
