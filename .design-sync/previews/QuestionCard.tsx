import React from 'react';
import { QuestionCard } from 'quebrando-a-banca-ds';

// Item Certo/Errado no formato Cebraspe, antes da resposta.
// O enunciado é ilustrativo e não é item de prova.
export function Unanswered() {
  return (
    <div style={{ background: 'var(--canvas)', padding: 24 }}>
      <div style={{ maxWidth: 680 }}>
        <QuestionCard
          code="Q 0412"
          board="Cebraspe"
          year={2026}
          exam="Câmara dos Deputados · Analista Legislativo ARR"
          tags={['Processo legislativo', 'Constituição Federal']}
          statement={<>Exemplo ilustrativo, sem valor de prova: conforme a Constituição Federal, a proposta de emenda deve ser discutida e votada em dois turnos em cada Casa do Congresso Nacional.</>}
          answer={null}
          showConfidence
          confidence={null}
        />
      </div>
    </div>
  );
}
