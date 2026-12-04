import React from 'react';
import { StudySessionHeader } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 0, display: 'flex', flexDirection: 'column', gap: 16, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Cabeçalho compacto da sessão de questões: matéria, tópico, progresso e tempo.
export function InSession() {
  return (
    <Col>
      <StudySessionHeader subject="Processo Legislativo" topic="3.2 Espécies normativas" current={4} total={20} unit="questões" elapsed={754} />
      <StudySessionHeader subject="Direito Administrativo" topic="1.1 Atos administrativos" current={12} total={20} unit="questões" elapsed={1820} paused />
    </Col>
  );
}
