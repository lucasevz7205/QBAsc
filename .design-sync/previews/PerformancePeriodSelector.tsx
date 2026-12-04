import React from 'react';
import { PerformancePeriodSelector } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

const presets = [
  { id: '7d', label: '7 dias', from: '2026-11-15', to: '2026-11-21' },
  { id: '30d', label: '30 dias', from: '2026-10-23', to: '2026-11-21' },
];

// Escolha de um dia ou de um intervalo, com atalhos de período.
export function Modes() {
  return (
    <Wrap>
      <PerformancePeriodSelector mode="day" value={{ date: '2026-11-21' }} today="2026-11-21" min="2026-01-01" max="2026-11-21" onChange={() => {}} />
      <PerformancePeriodSelector mode="range" value={{ from: '2026-11-15', to: '2026-11-21' }} today="2026-11-21" min="2026-01-01" max="2026-11-21" presets={presets} onChange={() => {}} />
    </Wrap>
  );
}
