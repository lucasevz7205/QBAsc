import React from 'react';
import { FeedbackDrawer } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 480, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Correção em modo embutido: gabarito, fundamento, pegadinha e conceito no mapa.
export function Incorrect() {
  return (
    <Wrap>
      <FeedbackDrawer
        mode="inline"
        result="incorrect"
        answerKey="E"
        explanation="A lei complementar exige maioria absoluta; a emenda não é lei complementar, por isso o item está errado."
        legalBasis="CF/88, art. 69"
        trap={{ name: 'Troca de conceito', description: 'O item trocou a espécie normativa pela de quórum vizinho.' }}
        concept={{ path: ['Processo Legislativo', '3 · Espécies', 'Lei complementar'] }}
        onOpenConcept={() => {}}
        onFlashcards={() => {}}
      />
    </Wrap>
  );
}

// Acerto: o fundamento aparece sem a pegadinha, porque não houve erro.
export function Correct() {
  return (
    <Wrap>
      <FeedbackDrawer mode="inline" result="correct" answerKey="C" explanation="Lei complementar é aprovada por maioria absoluta nas duas Casas." legalBasis="CF/88, art. 69" />
    </Wrap>
  );
}
