import React from 'react';
import { RescheduleActions } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Wrap = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, maxWidth: 560, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Remarcação em três passos: pré-visualizar, aplicar ou cancelar. Sempre com desfazer depois.
export function Preview() {
  return (
    <Wrap>
      <RescheduleActions
        dayLabel="sábado, 21/11"
        quantity={3}
        onQuantity={() => {}}
        counts={{ late: 2, day: 4, week: 9 }}
        preview={{
          action: 'late',
          description: 'Trazer 2 tarefas atrasadas para hoje, sábado 21/11.',
          changes: [
            { id: 'r1', title: 'Coesão textual', from: 'qui 19/11', to: 'sáb 21/11' },
            { id: 'r2', title: 'Tramitação', from: 'sex 20/11', to: 'sáb 21/11' },
          ],
          skipped: 1,
        }}
        onPreview={() => {}}
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    </Wrap>
  );
}

// Depois de aplicar, a ação de desfazer fica disponível.
export function Applied() {
  return (
    <Wrap>
      <RescheduleActions dayLabel="sábado, 21/11" quantity={3} onQuantity={() => {}} counts={{ late: 2, day: 4, week: 9 }} lastApplied="3 tarefas movidas para domingo." onUndo={() => {}} onPreview={() => {}} />
    </Wrap>
  );
}
