import React from 'react';
import { ScannerFlashcards } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 640, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Scanner de flashcards: a leitura do texto é uma demonstração, nenhum arquivo é lido.
export function Scanner() {
  return (
    <Wrap>
      <ScannerFlashcards topicLabel="PL · 3.2 Espécies normativas" deck={[{ front: 'Qual espécie exige maioria absoluta?', back: 'Lei complementar' }]} />
    </Wrap>
  );
}
