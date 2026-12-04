import React from 'react';
import { PerformanceMetricCard } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'grid', gridTemplateColumns: 'repeat(2, minmax(220px, 1fr))', gap: 16, maxWidth: 620, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Indicadores com fórmula e detalhamento, para que cada número possa ser conferido.
export function Metrics() {
  return (
    <Wrap>
      <PerformanceMetricCard label="Precisão" icon="target" value="71" unit="%" tone="correct" formula="acertos ÷ (acertos + erros)" breakdown={[{ label: 'Acertos', value: 66, tone: 'correct' }, { label: 'Erros', value: 28, tone: 'incorrect' }]} comparison={{ delta: 3, label: 'vs. período anterior' }} />
      <PerformanceMetricCard label="Cobertura" icon="map" value="60" unit="%" tone="gold" formula="tópicos iniciados ÷ total do edital" detail="3 de 5 tópicos" />
    </Wrap>
  );
}
