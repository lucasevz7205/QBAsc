import React from 'react';
import { SocraticChat } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Tutor socrático: faz perguntas em vez de dar a resposta. Respostas são simuladas.
export function Chat() {
  return (
    <Wrap>
      <SocraticChat
        subjects={[
          { id: 'pl', name: 'Processo Legislativo', topics: [{ id: 'pl-3-2', num: '3.2', title: 'Espécies normativas' }, { id: 'pl-3-3', num: '3.3', title: 'Tramitação' }] },
        ]}
        subjectId="pl"
        topicId="pl-3-2"
        origin="Caderno Cornell"
        onContextChange={() => {}}
      />
    </Wrap>
  );
}
