import React from 'react';
import { ArchitectStudio } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Estúdio em modo embutido, com o tutor socrático. Respostas são simuladas e rotuladas como tal.
export function Studio() {
  return (
    <Wrap>
      <ArchitectStudio
        mode="inline"
        tool="socratico"
        subjects={[
          { id: 'pl', name: 'Processo Legislativo', short: 'PL', topics: [{ id: 'pl-3-2', num: '3.2', title: 'Espécies normativas' }] },
        ]}
        context={{ subjectId: 'pl', topicId: 'pl-3-2', origin: 'Mapa mental' }}
        deck={[{ front: 'Qual espécie é aprovada por maioria absoluta?', back: 'Lei complementar' }]}
        onClose={() => {}}
        onContextChange={() => {}}
        onToolChange={() => {}}
      />
    </Wrap>
  );
}
