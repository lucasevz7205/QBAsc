import React from 'react';
import { LineChart } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Evolução da precisão por semana. Semanas com amostra pequena não são ligadas à linha.
export function Accuracy() {
  return (
    <Wrap>
      <LineChart
        label="Precisão por semana (%)"
        yMax={100}
        yTicks={[0, 50, 100]}
        minSample={5}
        format={(v) => `${v}%`}
        data={[
          { x: 'Sem 1', y: 58, n: 22 },
          { x: 'Sem 2', y: 64, n: 30 },
          { x: 'Sem 3', y: 71, n: 4 },
          { x: 'Sem 4', y: 75, n: 27 },
          { x: 'Sem 5', y: 81, n: 33 },
          { x: 'Sem 6', y: 86, n: 29 },
        ]}
      />
    </Wrap>
  );
}
