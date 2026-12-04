import React from 'react';
import { TopicRow } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 720, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Linha de assunto: número, título, estado, precisão com contagens e ações.
export function Rows() {
  return (
    <Col>
      <TopicRow topic={{ id: 't1', num: '3.2', title: 'Espécies normativas', status: 'studying', correct: 18, wrong: 4, blank: 1 }} highlight evokeFirst={false} onAction={() => {}} />
      <TopicRow topic={{ id: 't2', num: '3.3', title: 'Tramitação das proposições', status: 'not-started', correct: 0, wrong: 0 }} onAction={() => {}} />
      <TopicRow topic={{ id: 't3', num: '4.1', status: 'reviewing', correct: 9, wrong: 1, known: false }} onAction={() => {}} />
    </Col>
  );
}
