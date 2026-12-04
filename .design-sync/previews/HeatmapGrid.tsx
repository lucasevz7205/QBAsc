import React from 'react';
import { HeatmapGrid } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Dados ilustrativos: as faixas mostram precisão apenas onde há respostas válidas.
const subjects = [
  {
    id: 'pl', name: 'Processo Legislativo', short: 'PL', block: 'P1',
    topics: [
      { id: 'pl-1', num: '1', status: 'mastered' as const, correct: 26, wrong: 2 },
      { id: 'pl-2', num: '2', status: 'studying' as const, correct: 14, wrong: 9 },
      { id: 'pl-3', num: '3', status: 'reviewing' as const, correct: 17, wrong: 4 },
      { id: 'pl-4', num: '4', status: 'not-started' as const, correct: 0, wrong: 0 },
    ],
  },
  {
    id: 'da', name: 'Direito Administrativo', short: 'DA', block: 'P1',
    topics: [
      { id: 'da-1', num: '1', status: 'studying' as const, correct: 8, wrong: 3 },
      { id: 'da-2', num: '2', status: 'mastered' as const, correct: 19, wrong: 1 },
      { id: 'da-3', num: '3', status: 'not-started' as const, correct: 0, wrong: 0 },
      { id: 'da-4', num: '4', status: 'reviewing' as const, correct: 6, wrong: 7, blank: 2 },
    ],
  },
];

// Mapa de calor por assunto: cada célula tem percentual, contagem e texto da faixa.
export function Accuracy() {
  return (
    <Wrap>
      <HeatmapGrid subjects={subjects} selectedTopicId="pl-2" onSelect={() => {}} />
    </Wrap>
  );
}
