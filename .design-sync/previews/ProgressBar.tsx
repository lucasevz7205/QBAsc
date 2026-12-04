import React from 'react';
import { ProgressBar } from 'quebrando-a-banca-ds';

// Fundo navy do DS: o card renderiza sobre o canvas escuro, como no produto.
const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ background: 'var(--canvas)', padding: 24, display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 480, font: '400 16px/1.6 var(--font-body)' }}>{children}</div>
);

// Progresso do plano e da cobertura do edital, com valor em texto.
export function Tones() {
  return (
    <Col>
      <ProgressBar label="Plano de hoje" value={62} valueText="62% concluído" tone="progress" showValue />
      <ProgressBar label="Tópicos dominados" value={35} valueText="35%" tone="gold" showValue />
      <ProgressBar label="Acerto recente" value={85} valueText="85%" tone="correct" showValue />
    </Col>
  );
}
