import React from 'react';
import { EditalTree } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Os dados são ilustrativos e não representam o desempenho de nenhum estudante.
const subjects = [
  {
    id: 'pl', name: 'Processo Legislativo', short: 'PL', block: 'P1', blockLabel: 'Bloco 1',
    topics: [
      { id: 'pl-3-2', num: '3.2', title: 'Espécies normativas', status: 'studying' as const, correct: 18, wrong: 4, blank: 1 },
      { id: 'pl-3-3', num: '3.3', title: 'Tramitação das proposições', status: 'not-started' as const, correct: 0, wrong: 0 },
      { id: 'pl-3-4', num: '3.4', title: 'Quórum de deliberação', status: 'reviewing' as const, correct: 9, wrong: 1 },
    ],
  },
  {
    id: 'da', name: 'Direito Administrativo', short: 'DA', block: 'P1', blockLabel: 'Bloco 1',
    topics: [
      { id: 'da-1-1', num: '1.1', title: 'Atos administrativos', status: 'mastered' as const, correct: 22, wrong: 2 },
      { id: 'da-1-2', num: '1.2', status: 'studying' as const, correct: 5, wrong: 6, known: false },
    ],
  },
];

// Árvore do edital com status por assunto, precisão e ações de estudo.
export function Tree() {
  return (
    <Wrap>
      <EditalTree subjects={subjects} expanded={['pl']} onToggle={() => {}} highlightId="pl-3-2" onAction={() => {}} />
    </Wrap>
  );
}
