import React from 'react';
import { AnswerActionBar } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Barra de ação da questão em cada estado: sem escolha, pronta, respondida.
export function States() {
  return (
    <Col>
      <AnswerActionBar state="idle" />
      <AnswerActionBar state="ready" />
      <AnswerActionBar state="answered" showHints />
    </Col>
  );
}
