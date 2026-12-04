import React from 'react';
import { TutorPanel } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 520, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Conversa de demonstração: não há serviço de IA chamado; o painel diz isso.
export function Conversation() {
  return (
    <Wrap>
      <TutorPanel
        demo
        title="O Arquiteto"
        contextLabel="Espécies normativas · 3.2"
        messages={[
          { role: 'tutor', text: 'Qual a diferença entre lei complementar e lei ordinária quanto ao quórum?', refs: [{ id: 'q-0412', label: 'Q 0412', kind: 'question' }] },
          { role: 'user', text: 'A complementar exige maioria absoluta, a ordinária maioria simples.' },
          { role: 'tutor', text: 'Isso mesmo. Compare com o conceito no mapa antes de seguir.', refs: [{ id: 'pl-3-2', label: 'Espécies normativas', kind: 'concept' }] },
        ]}
        suggestions={['Explique de novo', 'Dê um exemplo']}
        onSend={() => {}}
      />
    </Wrap>
  );
}
