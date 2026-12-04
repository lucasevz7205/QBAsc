import React from 'react';
import { HeatmapCell } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap', font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Uma célula por faixa de precisão; sem respostas tem contorno tracejado.
export function Bands() {
  return (
    <Wrap>
      <HeatmapCell topic={{ id: 'a', num: '1', status: 'studying', correct: 4, wrong: 9 }} subjectName="Processo Legislativo" />
      <HeatmapCell topic={{ id: 'b', num: '2', status: 'studying', correct: 13, wrong: 5 }} subjectName="Processo Legislativo" />
      <HeatmapCell topic={{ id: 'c', num: '3', status: 'reviewing', correct: 17, wrong: 4 }} subjectName="Processo Legislativo" />
      <HeatmapCell topic={{ id: 'd', num: '4', status: 'mastered', correct: 26, wrong: 2 }} subjectName="Processo Legislativo" selected />
      <HeatmapCell topic={{ id: 'e', num: '5', status: 'not-started', correct: 0, wrong: 0 }} subjectName="Processo Legislativo" />
    </Wrap>
  );
}
