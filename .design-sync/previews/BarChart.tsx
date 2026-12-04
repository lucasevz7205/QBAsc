import React from 'react';
import { BarChart } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Respostas por matéria. Valor nulo aparece como ausência, não como zero.
export function Volume() {
  return (
    <Wrap>
      <BarChart
        label="Questões respondidas por matéria"
        max={120}
        format={(v) => `${v}`}
        data={[
          { label: 'Processo Leg.', value: 96 },
          { label: 'Dir. Adm.', value: 74 },
          { label: 'Linguística', value: 41 },
          { label: 'TI', value: null },
          { label: 'Inglês', value: 18, muted: true },
        ]}
      />
    </Wrap>
  );
}
