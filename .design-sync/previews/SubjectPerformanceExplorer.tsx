import React from 'react';
import { SubjectPerformanceExplorer } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 680, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Dados ilustrativos: matéria → assunto → tópico, com ações só quando há destino real.
export function Explorer() {
  return (
    <Wrap>
      <SubjectPerformanceExplorer
        onAction={() => {}}
        nodes={[
          {
            id: 'pl', level: 'subject', name: 'Processo Legislativo', code: 'PL', subjectId: 'pl', correct: 26, wrong: 9, blank: 2,
            children: [
              {
                id: 'pl-3', level: 'group', name: 'Espécies normativas', code: '3', subjectId: 'pl', correct: 18, wrong: 4,
                children: [
                  { id: 'pl-3-2', level: 'topic', name: 'Espécies normativas', code: '3.2', subjectId: 'pl', topicId: 'pl-3-2', correct: 18, wrong: 4, blank: 1, actions: ['train', 'mindmap', 'review'] },
                ],
              },
              { id: 'pl-3-3', level: 'topic', name: 'Tramitação das proposições', code: '3.3', subjectId: 'pl', topicId: 'pl-3-3', correct: 8, wrong: 5, actions: ['train'] },
            ],
          },
        ]}
      />
    </Wrap>
  );
}
