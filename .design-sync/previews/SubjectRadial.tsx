import React from 'react';
import { SubjectRadial } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Dados ilustrativos: o anel mostra a precisão apenas quando há respostas válidas.
const subjects = [
  {
    id: 'pl', name: 'Processo Legislativo', short: 'PL', block: 'P1',
    topics: [
      { id: 'pl-1', num: '1', status: 'mastered' as const, correct: 26, wrong: 2 },
      { id: 'pl-2', num: '2', status: 'studying' as const, correct: 14, wrong: 9 },
      { id: 'pl-3', num: '3', status: 'not-started' as const, correct: 0, wrong: 0 },
    ],
  },
  {
    id: 'da', name: 'Direito Administrativo', short: 'DA', block: 'P1',
    topics: [
      { id: 'da-1', num: '1', status: 'reviewing' as const, correct: 8, wrong: 3 },
      { id: 'da-2', num: '2', status: 'studying' as const, correct: 4, wrong: 4 },
    ],
  },
];

// Resumo radial por matéria, com acertos, erros e cobertura.
export function Summary() {
  return (
    <Wrap>
      <SubjectRadial
        subjects={subjects}
        size={520}
        summary={{ accuracy: 71, correct: 66, wrong: 28, valid: 94, answered: 101, coverage: 60, studied: 3, total: 5 }}
        onSelectTopic={() => {}}
        onOpenList={() => {}}
      />
    </Wrap>
  );
}
