import React from 'react';
import { EmptyState } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Estados vazios explicam o motivo e oferecem o próximo passo.
export function States() {
  return (
    <Col>
      <EmptyState tone="empty" icon="notebook-pen" title="Nenhuma anotação ainda" description="Crie a primeira anotação a partir de uma questão errada." action={<span>Abrir questões</span>} />
      <EmptyState tone="small-sample" icon="target" title="Amostra pequena" description="Faltam respostas para calcular a precisão deste assunto." compact />
      <EmptyState tone="error" icon="circle-x" title="Não foi possível carregar" description="Tente novamente em instantes." />
    </Col>
  );
}
