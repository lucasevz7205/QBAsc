import React from 'react';
import { CycleConfigurator } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 620, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Ciclo de estudo: horas disponíveis por dia e minutos por matéria no ciclo.
export function Cycle() {
  return (
    <Wrap>
      <CycleConfigurator
        hours={[2, 2, 2, 1, 2, 3, 0]}
        onHoursChange={() => {}}
        cycle={[
          { subjectId: 'pl', name: 'Processo Legislativo', minutes: 90 },
          { subjectId: 'da', name: 'Direito Administrativo', minutes: 60 },
          { subjectId: 'li', name: 'Língua Inglesa', minutes: 30 },
        ]}
        onCycleChange={() => {}}
        available={[
          { id: 'pl', name: 'Processo Legislativo' },
          { id: 'da', name: 'Direito Administrativo' },
          { id: 'li', name: 'Língua Inglesa' },
          { id: 'ti', name: 'TI e Dados' },
        ]}
      />
    </Wrap>
  );
}
