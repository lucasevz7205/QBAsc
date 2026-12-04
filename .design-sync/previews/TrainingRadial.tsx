import React from 'react';
import { TrainingRadial } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Dados ilustrativos: matérias, assuntos e pendências, sem histórico real.
const subjects = [
  {
    id: 'pl', name: 'Processo Legislativo', short: 'PL', block: 'P1',
    topics: [
      { id: 'pl-3-2', num: '3.2', title: 'Espécies normativas', status: 'studying' as const, correct: 18, wrong: 4 },
      { id: 'pl-3-3', num: '3.3', title: 'Tramitação', status: 'not-started' as const, correct: 0, wrong: 0 },
    ],
  },
  {
    id: 'da', name: 'Direito Administrativo', short: 'DA', block: 'P1',
    topics: [
      { id: 'da-1-1', num: '1.1', title: 'Atos administrativos', status: 'mastered' as const, correct: 22, wrong: 2 },
    ],
  },
];

// Nível de matérias, sem seleção ainda.
export function Subjects() {
  return (
    <Wrap>
      <TrainingRadial subjects={subjects} value={{ subjectId: null, topicId: null }} pending={{ pl: 12, da: 4 }} onChange={() => {}} onAction={() => {}} size={520} />
    </Wrap>
  );
}

// Nível de ações, com um assunto selecionado.
export function Actions() {
  return (
    <Wrap>
      <TrainingRadial subjects={subjects} value={{ subjectId: 'pl', topicId: 'pl-3-2' }} pending={{ pl: 12 }} onChange={() => {}} onAction={() => {}} size={520} />
    </Wrap>
  );
}
