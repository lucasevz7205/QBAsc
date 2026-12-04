import React from 'react';
import { TaskCard } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 520, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Tarefas do plano: pendente, concluída e atrasada, com tipo e duração.
export function Status() {
  return (
    <Col>
      <TaskCard task={{ id: 't1', date: '2026-11-21', subject: 'Processo Legislativo', subjectId: 'pl', topicNum: '3.2', title: 'Espécies normativas', type: 'estudo', minutes: 45, status: 'pending' }} />
      <TaskCard task={{ id: 't2', date: '2026-11-21', subject: 'Direito Administrativo', title: 'Revisão de atos administrativos', type: 'revisao', minutes: 20, status: 'done', auto: true }} />
      <TaskCard task={{ id: 't3', date: '2026-11-20', subject: 'Linguística', title: 'Simulado de compreensão', type: 'simulado', minutes: 60, status: 'late' }} />
    </Col>
  );
}
