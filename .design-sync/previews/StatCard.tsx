import React from 'react';
import { StatCard } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Canvas = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Indicadores de desempenho com valor, unidade, tendência e aviso, como no painel de Desempenho.
export function Metrics() {
  return (
    <Canvas>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(200px, 1fr))', gap: 16, maxWidth: 560 }}>
        <StatCard label="Acertos" value="78" unit="%" detail="sobre 240 respostas válidas" icon="target" tone="correct" trend={{ delta: 4, label: 'vs. semana passada' }} />
        <StatCard label="Erros" value="52" detail="22% do total" icon="circle-x" tone="incorrect" />
        <StatCard label="Cobertura" value="41" unit="%" detail="tópicos iniciados" icon="map" tone="gold" />
        <StatCard label="Revisões" value="13" icon="calendar-clock" note="vencem hoje" warning="3 com mais de 7 dias" />
      </div>
    </Canvas>
  );
}

export function Compact() {
  return (
    <Canvas>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <StatCard compact label="Sequência" value="7" unit="dias" icon="flame" tone="gold" />
        <StatCard compact label="Pendentes" value="50" icon="list-checks" />
      </div>
    </Canvas>
  );
}
