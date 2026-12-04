import React from 'react';
import { StudyTopicPicker } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 480, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Dados ilustrativos: a busca hierárquica lista matérias e assuntos e destaca recentes e revisões.
const subjects = [
  {
    id: 'pl', name: 'Processo Legislativo', short: 'PL', block: 'P1',
    topics: [
      { id: 'pl-3-2', num: '3.2', title: 'Espécies normativas', status: 'studying' as const, correct: 18, wrong: 4 },
      { id: 'pl-3-3', num: '3.3', title: 'Tramitação das proposições', status: 'not-started' as const, correct: 0, wrong: 0 },
    ],
  },
  {
    id: 'da', name: 'Direito Administrativo', short: 'DA', block: 'P1',
    topics: [
      { id: 'da-1-1', num: '1.1', title: 'Atos administrativos', status: 'mastered' as const, correct: 22, wrong: 2 },
    ],
  },
];

// Seletor com um assunto escolhido e contagem de itens por assunto.
export function Selected() {
  return (
    <Wrap>
      <StudyTopicPicker
        subjects={subjects}
        value="pl-3-2"
        onSelect={() => {}}
        counts={{ 'pl-3-2': 12, 'pl-3-3': 0, 'da-1-1': 30 }}
        recents={['da-1-1']}
        favorites={['pl-3-2']}
        pendingReviews={['pl-3-2']}
        label="Assunto"
        placeholder="Buscar assunto"
      />
    </Wrap>
  );
}
