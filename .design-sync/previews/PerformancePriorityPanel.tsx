import React from 'react';
import { PerformancePriorityPanel } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 620, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Prioridades com o motivo e os números que as dispararam; a ação é decidida pelo app.
export function Priorities() {
  return (
    <Wrap>
      <PerformancePriorityPanel
        onAction={() => {}}
        items={[
          { id: 'p1', kind: 'Erros recorrentes', tone: 'incorrect', title: 'Espécies normativas (3.2)', reason: '4 erros em 9 respostas válidas nos últimos 7 dias.', action: { label: 'Revisar erros' } },
          { id: 'p2', kind: 'Pendências vencidas', tone: 'attention', title: '13 revisões', reason: '3 vencem há mais de 7 dias.', action: { label: 'Abrir revisão' } },
          { id: 'p3', kind: 'Baixa precisão', tone: 'neutral', title: 'Atos administrativos (1.1)', reason: '5 acertos em 12 respostas válidas.', action: { label: 'Treinar' } },
        ]}
      />
    </Wrap>
  );
}
