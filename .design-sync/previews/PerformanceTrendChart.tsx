import React from 'react';
import { PerformanceTrendChart } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 680, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Precisão ao longo do tempo: dias sem respostas não viram ponto nem são interpolados.
export function Trend() {
  return (
    <Wrap>
      <PerformanceTrendChart
        title="Precisão por dia"
        subtitle="Percentual = acertos ÷ respostas válidas"
        currentLabel="Período atual"
        previousLabel="Período anterior"
        minSample={5}
        data={[
          { key: '2026-11-15', label: '15/11', longLabel: 'domingo, 15/11/2026', correct: 6, wrong: 2 },
          { key: '2026-11-16', label: '16/11', longLabel: 'segunda, 16/11/2026', correct: 9, wrong: 3 },
          { key: '2026-11-17', label: '17/11', longLabel: 'terça, 17/11/2026', correct: 0, wrong: 0 },
          { key: '2026-11-18', label: '18/11', longLabel: 'quarta, 18/11/2026', correct: 3, wrong: 1 },
          { key: '2026-11-19', label: '19/11', longLabel: 'quinta, 19/11/2026', correct: 12, wrong: 4 },
          { key: '2026-11-20', label: '20/11', longLabel: 'sexta, 20/11/2026', correct: 8, wrong: 2 },
          { key: '2026-11-21', label: '21/11', longLabel: 'sábado, 21/11/2026', correct: 14, wrong: 3 },
        ]}
      />
    </Wrap>
  );
}
