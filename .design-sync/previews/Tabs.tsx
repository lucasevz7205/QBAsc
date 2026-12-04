import React from 'react';
import { Tabs } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Abas de seção, com contagem opcional.
export function Variants() {
  const items = [
    { id: 'hoje', label: 'Hoje', icon: 'calendar' as const, count: 4 },
    { id: 'semana', label: 'Semana' },
    { id: 'ciclos', label: 'Ciclos' },
  ];
  return (
    <Col>
      <Tabs label="Planejamento" items={items} value="hoje" onChange={() => {}} variant="pill" />
      <Tabs label="Desempenho" items={items} value="semana" onChange={() => {}} variant="underline" />
    </Col>
  );
}
