import React from 'react';
import { Flashcard } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 560, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cartão de evocação: a pergunta vem antes da resposta. Não há leitura passiva.
export function Front() {
  return (
    <Wrap>
      <Flashcard
        deck="Processo Legislativo · Espécies normativas"
        front="Qual espécie normativa é aprovada por maioria absoluta em cada Casa?"
        back="Lei complementar (art. 69 da Constituição Federal)."
        flipped={false}
        demo
      />
    </Wrap>
  );
}

// Verso com a avaliação de quatro passos e os intervalos ilustrativos.
export function Back() {
  return (
    <Wrap>
      <Flashcard
        deck="Processo Legislativo · Espécies normativas"
        front="Qual espécie normativa é aprovada por maioria absoluta em cada Casa?"
        back="Lei complementar."
        flipped
        onRate={() => {}}
        intervals={{ errei: '10 min', dificil: '1 d', bom: '3 d', facil: '7 d' }}
        demo
      />
    </Wrap>
  );
}
