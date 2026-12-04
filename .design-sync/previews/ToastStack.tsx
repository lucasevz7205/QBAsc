import React from 'react';
import { ToastStack } from 'quebrando-a-banca-ds';

// Notificações empilhadas. O card usa modo de sobreposição (config: overrides.ToastStack).
export function Stack() {
  return (
    <div style={{ background: 'var(--canvas)', position: 'relative', height: 300, font: '400 16px/1.6 var(--font-body)' }}>
      <ToastStack
        position="bottom-right"
        onDismiss={() => {}}
        toasts={[
          { id: 1, tone: 'success', title: 'Sessão salva', message: 'Suas respostas foram registradas.', sticky: true },
          { id: 2, tone: 'warning', title: 'Revisões vencidas', message: '3 revisões passaram do prazo.', action: { label: 'Abrir', onClick: () => {} }, sticky: true },
        ]}
      />
    </div>
  );
}
