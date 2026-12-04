import React from 'react';
import { ConfirmDialog } from 'quebrando-a-banca-ds';

// Diálogo modal. O card usa modo de sobreposição (config: overrides.ConfirmDialog),
// então o diálogo aparece dentro do próprio card.
export function Danger() {
  return (
    <div style={{ background: 'var(--canvas)', position: 'relative', height: 360, font: '400 16px/1.6 var(--font-body)' }}>
      <ConfirmDialog
        open
        tone="danger"
        title="Apagar caderno?"
        description="Esta ação remove as anotações deste tópico. Não há desfazer."
        confirmLabel="Apagar"
        cancelLabel="Manter"
        onConfirm={() => {}}
        onCancel={() => {}}
      />
    </div>
  );
}
