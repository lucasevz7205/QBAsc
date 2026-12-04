import React from 'react';
import { ExamTimer } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cronômetro de prova: normal, perto do fim (em tom de alerta com texto) e pausado.
export function States() {
  return (
    <Row>
      <ExamTimer remaining={9000} total={14400} label="Tempo restante" />
      <ExamTimer remaining={1200} total={14400} label="Tempo restante" />
      <ExamTimer remaining={3600} total={14400} label="Tempo restante" paused />
    </Row>
  );
}
